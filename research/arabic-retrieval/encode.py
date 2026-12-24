"""Step 3. Encode the passages and every question with one model, and save its rankings.

    python encode.py --work WORK --model bge-m3

One model per process, so its memory is returned before the next one loads. Passages are encoded twice, as they are and
folded (arabic.fold), because folding only the questions is a different choice from folding both sides.
"""

import argparse
import json
import os
import statistics
import time
from pathlib import Path

os.environ.setdefault("TOKENIZERS_PARALLELISM", "false")
import numpy as np
import torch
from sentence_transformers import SentenceTransformer

from arabic import clean, fold

HERE = Path(__file__).parent
MAX_TOKENS = 512
TOP = 100
# What happens to the question before it is encoded, and whether the passages are folded too.
SETUPS = {"none": (str, False), "clean": (clean, False), "question": (fold, False), "both": (fold, True)}


class Encoder:
    def __init__(self, spec: dict, device: str, dtype: torch.dtype):
        self.spec, self.device = spec, device
        self.model = SentenceTransformer(
            spec["repo"], revision=spec["revision"], device=device, trust_remote_code=False,
            model_kwargs={"dtype": dtype, "use_safetensors": True},
        )  # fmt: skip
        self.model.max_seq_length = min(MAX_TOKENS, self.model.max_seq_length or MAX_TOKENS)
        self.sparse = None
        if spec.get("sparse"):
            from huggingface_hub import hf_hub_download

            # BGE-M3's word-weight layer exists only as a .pt file; weights_only refuses anything but tensors.
            state = torch.load(hf_hub_download(spec["repo"], "sparse_linear.pt", revision=spec["revision"]), weights_only=True)
            self.sparse = torch.nn.Linear(state["weight"].shape[1], 1)
            self.sparse.load_state_dict(state)
            self.sparse.to(device=device, dtype=dtype)

    def passage(self, p: dict) -> str:
        if "{text}" in self.spec["passage"]:
            return self.spec["passage"].format(title=p["title"] or "none", text=p["text"])
        return f"{self.spec['passage']}{p['title']}\n{p['text']}"

    def question(self, q: str) -> str:
        return self.spec["query"] + q

    @torch.inference_mode()
    def encode(self, texts: list[str], words: bool = False):
        """Unit vectors; with `words`, also BGE-M3's weight for each token as (row, token, weight)."""
        order = sorted(range(len(texts)), key=lambda i: -len(texts[i]))
        out, triples = None, []
        for at in range(0, len(order), self.spec["batch"]):
            rows = order[at : at + self.spec["batch"]]
            x = self.model.preprocess([texts[i] for i in rows])
            x = {k: v.to(self.device) if torch.is_tensor(v) else v for k, v in x.items()}
            y = self.model(x)
            v = torch.nn.functional.normalize(y["sentence_embedding"].float(), dim=1).cpu().numpy()
            if out is None:
                out = np.zeros((len(texts), v.shape[1]), dtype=np.float32)
            out[rows] = v
            if words:
                w = torch.relu(self.sparse(y["token_embeddings"].to(self.sparse.weight.dtype))).squeeze(-1).float().cpu().numpy()
                ids, mask = x["input_ids"].cpu().numpy(), x["attention_mask"].cpu().numpy()
                special = np.isin(ids, self.model.tokenizer.all_special_ids)
                for r, row in enumerate(rows):
                    best: dict[int, float] = {}
                    for t, s in zip(ids[r][(mask[r] > 0) & ~special[r]], w[r][(mask[r] > 0) & ~special[r]]):
                        if s > best.get(t, 0):
                            best[t] = float(s)
                    triples += [(row, int(t), s) for t, s in best.items()]
            if at // self.spec["batch"] % 100 == 0 and self.device == "mps":
                torch.mps.empty_cache()
        if not np.isfinite(out).all() or (np.linalg.norm(out, axis=1) < 0.99).any():
            raise SystemExit(f"{self.spec['id']}: broken vectors")
        return (out, triples) if words else out


def ranked(score, n: int) -> np.ndarray:
    """The best passages of each question, by position; `score(rows)` returns the scores of some of the questions."""
    out = []
    for at in range(0, n, 256):
        s = score(slice(at, min(n, at + 256)))
        top = np.argpartition(-s, TOP, axis=1)[:, :TOP]
        by = np.argsort(-np.take_along_axis(s, top, 1), axis=1, kind="stable")
        out.append(np.take_along_axis(top, by, 1).astype(np.int32))
    return np.concatenate(out)


def word_matrix(triples, n: int, size: int = 300_000):
    from scipy.sparse import csr_matrix

    r, t, s = zip(*triples)
    return csr_matrix((np.array(s, dtype=np.float32), (r, t)), shape=(n, size))


def disk_size(spec: dict) -> int:
    from huggingface_hub import hf_hub_download

    return Path(hf_hub_download(spec["repo"], "model.safetensors", revision=spec["revision"])).stat().st_size


def main() -> None:
    p = argparse.ArgumentParser()
    p.add_argument("--work", type=Path, required=True)
    p.add_argument("--model", required=True)
    p.add_argument("--limit", type=int, help="first passages only, to try the harness")
    a = p.parse_args()
    spec = next(m for m in json.loads((HERE / "systems.json").read_text())["models"] if m["id"] == a.model)
    questions = json.loads((a.work / "questions.json").read_text(encoding="utf-8"))
    passages = [json.loads(x) for x in open(a.work / "passages.jsonl", encoding="utf-8")][: a.limit]
    ids = questions["ids"]
    words = bool(spec.get("sparse"))
    started = time.time()
    enc = Encoder(spec, "mps", getattr(torch, spec["dtype"]))
    info = {"id": spec["id"], "loadSeconds": round(time.time() - started, 1), "bytes": disk_size(spec), "maxTokens": enc.model.max_seq_length}
    info["parameters"] = sum(x.numel() for x in enc.model.parameters())

    # Check 1: the example of the model card gives the card's scores.
    if ex := spec.get("cardExample"):
        got = enc.encode([enc.question(q) for q in ex["queries"]]) @ enc.encode(ex["passages"]).T
        info["cardScores"] = {"card": ex["scores"], "here": np.round(got, 4).tolist()}
    # Speed: the same 512 passages three times, after a warm-up; the middle one counts.
    sample = [enc.passage(x) for x in passages[:: max(1, len(passages) // 512)][:512]]
    enc.encode(sample[:64])
    speeds = []
    for _ in range(3):
        t = time.time()
        enc.encode(sample)
        speeds.append(len(sample) / (time.time() - t))
    info["passagesPerSecond"] = round(statistics.median(speeds), 1)
    info["speedRuns"] = [round(s, 1) for s in speeds]
    half = enc.encode(sample[:32])
    print(json.dumps(info), flush=True)

    # Folding the passages means encoding all of them again; three models skip it (systems.json) to save time.
    setups = {k: v for k, v in SETUPS.items() if spec.get("foldPassages", True) or not v[1]}
    vectors, weights = {}, {}
    t = time.time()
    for folded in sorted({v[1] for v in setups.values()}):
        texts = [enc.passage({k: fold(v) if folded else v for k, v in x.items()}) for x in passages]
        vectors[folded] = enc.encode(texts, words)
        if words:
            vectors[folded], weights[folded] = vectors[folded]
        print(f"passages folded={folded} {time.time() - t:.0f}s", flush=True)
    info["dimensions"] = int(vectors[False].shape[1])
    info["encodeSeconds"] = round(time.time() - t, 1)

    asked = questions["text"]
    unique = sorted({f(q) for v in asked.values() for q in v.values() for f in (str, clean, fold)})
    where = {q: i for i, q in enumerate(unique)}
    qv = enc.encode([enc.question(q) for q in unique], words)
    if words:
        qv, qw = qv[0], word_matrix(qv[1], len(unique))
        weights = {k: word_matrix(v, len(passages)).T.tocsr() for k, v in weights.items()}
    save = {}
    for variant, texts in asked.items():
        for setup, (treat, fold_d) in setups.items():
            rows = np.array([where[treat(texts[i])] for i in ids])
            save[f"dense/{variant}/{setup}"] = ranked(lambda x: qv[rows[x]] @ vectors[fold_d].T, len(ids))
            if words:
                save[f"words/{variant}/{setup}"] = ranked(lambda x: (qw[rows[x]] @ weights[fold_d]).toarray(), len(ids))
    out = a.work / "runs"
    out.mkdir(exist_ok=True)

    # Check 2: half precision on the GPU agrees with full precision on the processor. Speed of one question there, 4 threads.
    del enc
    torch.mps.empty_cache()
    torch.set_num_threads(4)
    cpu = Encoder(spec, "cpu", torch.float32)
    info["halfVsFullPrecision"] = round(float((half * cpu.encode(sample[:32])).sum(axis=1).min()), 4)
    times = []
    for i in ids[:60]:
        t = time.time()
        cpu.encode([cpu.question(asked["original"][i])])
        times.append((time.time() - t) * 1000)
    info["questionMsOnCpu"] = round(statistics.median(times[10:]), 1)
    info["seconds"] = round(time.time() - started, 1)
    np.savez_compressed(out / f"{spec['id']}.npz", **save)
    (out / f"{spec['id']}.json").write_text(json.dumps(info, indent=1))
    print(json.dumps(info), flush=True)


if __name__ == "__main__":
    main()
