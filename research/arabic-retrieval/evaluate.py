"""Step 5. From the saved rankings to results/results.json.

    python evaluate.py --work WORK

Every score is a mean over questions. The 95 % intervals come from drawing the questions again 10,000 times; a loss is
computed question by question (typed minus original), so its interval is that of the difference.
"""

import argparse
import json
import math
import platform
from importlib.metadata import version
from pathlib import Path

import numpy as np

HERE = Path(__file__).parent
RESAMPLES, SEED = 10_000, 20261224
METRICS = ("ndcg10", "recall5", "mrr10", "hit5")
SETUPS = ("none", "clean", "question", "both")
RRF_K = 60  # reciprocal rank fusion, the usual constant; not tuned here
LIGHT = 0.3  # a smaller vote for keyword search: the ratio BGE-M3's authors use for its word weights; not tuned here
KEYWORD = {"raw": "bm25-raw", "clean": "bm25-clean", "fold": "bm25-fold", "stem": "bm25-stem", "pieces": "bm25-pieces"}


def measure(ranking, relevant: set) -> tuple[float, float, float, float]:
    """nDCG@10, Recall@5, MRR@10, and whether a right passage is among the first five, for one question."""
    hits = [d in relevant for d in ranking[:10]]
    dcg = sum(1 / math.log2(i + 2) for i, h in enumerate(hits) if h)
    ideal = sum(1 / math.log2(i + 2) for i in range(min(10, len(relevant))))
    first = next((i for i, h in enumerate(hits) if h), None)
    return dcg / ideal, sum(hits[:5]) / len(relevant), 0.0 if first is None else 1 / (first + 1), float(any(hits[:5]))


def fuse(*rankings: np.ndarray, weights: tuple[float, ...] = (1, 1)) -> np.ndarray:
    """Reciprocal rank fusion of rankings of the same questions, each with its weight."""
    out = []
    for row in zip(*rankings):
        score: dict[int, float] = {}
        for r, w in zip(row, weights):
            for i, d in enumerate(r.tolist()):
                score[d] = score.get(d, 0) + w / (RRF_K + i + 1)
        out.append(sorted(score, key=lambda d: (-score[d], d))[:10])
    return np.array(out)


_draws: dict[int, np.ndarray] = {}


def interval(values: np.ndarray) -> list[float]:
    """Mean and 95 % interval of the values (percentile bootstrap; the same draws for every system)."""
    n = len(values)
    if n not in _draws:
        rng = np.random.default_rng(SEED)
        _draws[n] = np.stack([np.bincount(rng.integers(0, n, n), minlength=n) for _ in range(RESAMPLES)]).astype(np.uint8)
    means = np.concatenate([_draws[n][i : i + 1000].astype(np.float32) @ values.astype(np.float32) for i in range(0, RESAMPLES, 1000)]) / n
    return [round(float(x), 4) for x in (values.mean(), *np.percentile(means, [2.5, 97.5]))]


def main() -> None:
    p = argparse.ArgumentParser()
    p.add_argument("--work", type=Path, required=True)
    p.add_argument("--date", default="2026-12-24")
    a = p.parse_args()
    q = json.loads((a.work / "questions.json").read_text(encoding="utf-8"))
    ids, text = q["ids"], q["text"]
    at = {json.loads(x)["id"]: i for i, x in enumerate(open(a.work / "passages.jsonl", encoding="utf-8"))}
    relevant = [{at[d] for d in q["relevant"][i]} for i in ids]
    habits = [v for v in text if v != "original"]
    changed = {v: np.array([text[v][i] != text["original"][i] for i in ids]) for v in habits}
    score = lambda ranking, rel=relevant: np.array([measure(r, s) for r, s in zip(ranking, rel)])

    # Every ranking, as (system, habit, setup).
    specs = json.loads((HERE / "systems.json").read_text())["models"]
    done = [s for s in specs if (a.work / "runs" / f"{s['id']}.npz").exists()]
    if missing := [s["id"] for s in specs if s not in done]:
        print("NOT RUN:", missing)
    runs: dict[tuple[str, str, str], np.ndarray] = {}
    bm = np.load(a.work / "runs" / "bm25.npz")
    systems = []
    for an, sid in KEYWORD.items():
        systems.append({"id": sid, "kind": "keyword"})
        for v in text:
            runs[sid, v, "none"] = bm[f"{an}/{v}"]
    for s in done:
        z = np.load(a.work / "runs" / f"{s['id']}.npz")
        info = json.loads((a.work / "runs" / f"{s['id']}.json").read_text())
        keep = ("dimensions", "bytes", "parameters", "maxTokens", "halfVsFullPrecision", "cardScores")
        systems.append({"id": s["id"], "kind": "embedding", **{k: s[k] for k in ("name", "repo", "revision", "licence", "dtype")}, "arabicOnly": s.get("arabicOnly", False), **{k: info[k] for k in keep if k in info}, **({"textParameters": s["textParameters"]} if "textParameters" in s else {})})
        for v in text:
            for setup in (u for u in SETUPS if f"dense/{v}/{u}" in z.files):
                dense = z[f"dense/{v}/{setup}"]
                runs[s["id"], v, setup] = dense
                runs[f"{s['id']}+bm25", v, setup] = fuse(dense, bm[f"stem/{v}"])
                runs[f"{s['id']}+pieces", v, setup] = fuse(dense, bm[f"pieces/{v}"])
                runs[f"{s['id']}+pieces-light", v, setup] = fuse(dense, bm[f"pieces/{v}"], weights=(1, LIGHT))
                if s.get("sparse"):
                    runs[f"{s['id']}-words", v, setup] = z[f"words/{v}/{setup}"]
                    runs[f"{s['id']}+words", v, setup] = fuse(dense, z[f"words/{v}/{setup}"])
        if s.get("sparse"):
            systems += [{"id": f"{s['id']}-words", "kind": "keyword"}, {"id": f"{s['id']}+words", "kind": "hybrid"}]
        systems += [{"id": f"{s['id']}+{x}", "kind": "hybrid"} for x in ("bm25", "pieces", "pieces-light")]
    scores = {k: score(r) for k, r in runs.items()}

    clean, typing = {}, {v: {"questions": int(changed[v].sum()), "systems": {}} for v in habits}
    row = lambda s: {m: interval(s[:, j]) for j, m in enumerate(METRICS)}
    for s in (x["id"] for x in systems):
        setups = [u for u in SETUPS if (s, "original", u) in scores]
        clean[s] = {u: row(scores[s, "original", u]) for u in setups}
        for v in habits:
            c, base = changed[v], scores[s, "original", "none"][:, 0]
            e = {"original": round(float(base[c].mean()), 4), "originalHit5": round(float(scores[s, "original", "none"][c, 3].mean()), 4)}
            for u in setups:
                typed = scores[s, v, u][:, 0]
                e[u] = {"ndcg10": round(float(typed[c].mean()), 4), "change": interval((typed - base)[c]), "hit5": round(float(scores[s, v, u][c, 3].mean()), 4)}
            typing[v]["systems"][s] = e
    # How far each model is behind the best one, question by question: overlapping intervals of two means don't settle it.
    top = max(done, key=lambda s: clean[s["id"]]["none"]["ndcg10"][0])["id"]
    behind = {"best": top, **{v: {s["id"]: interval((scores[s["id"], v, "none"] - scores[top, v, "none"])[:, 0]) for s in done if s["id"] != top} for v in ("original", "phone")}}

    # What keyword search adds to a model, question by question: fused minus the model alone.
    added = {}
    for s in done:
        for x in ("bm25", "pieces", "pieces-light"):
            h = f"{s['id']}+{x}"
            added[h] = {v: interval((scores[h, v, "none"] - scores[s["id"], v, "none"])[:, 0]) for v in ("original", "typo", "phone", "mixed")}
    kinds = np.array([q["mixedKind"][i] or "" for i in ids])
    for v, group in (("mixed", "name"), ("mixed", "word")):
        c = changed[v] & (kinds == group)
        typing[f"{v}-{group}"] = {"questions": int(c.sum()), "systems": {s["id"]: {"original": round(float(scores[s["id"], "original", "none"][c, 0].mean()), 4), "none": {"ndcg10": round(float(scores[s["id"], v, "none"][c, 0].mean()), 4), "change": interval((scores[s["id"], v, "none"] - scores[s["id"], "original", "none"])[c, 0])}} for s in systems}}

    # Checks: chance, the published BM25 score on the full collection, and what the smaller collection adds.
    rng = np.random.default_rng(SEED)
    checks = {"random": row(score(rng.integers(0, len(at), (len(ids), 10))))}
    if (f := a.work / "bm25-full.json").exists():
        full = json.loads(f.read_text())
        names = [set(q["relevant"][i]) for i in ids]
        fs = {k: score(r, names) for k, r in full["rankings"].items()}
        whole = {an: sid for an, sid in KEYWORD.items() if f"{an}/original" in fs}
        checks["fullCollection"] = {"passages": full["passages"], "published": {"ndcg10": 0.4809, "source": "https://github.com/castorini/pyserini/blob/master/pyserini/2cr/miracl.yaml"}, **{sid: row(fs[f"{an}/original"]) for an, sid in whole.items()}}
        checks["fullCollectionTyping"] = {v: {sid: interval((fs[f"{an}/{v}"] - fs[f"{an}/original"])[changed[v], 0]) for an, sid in whole.items()} for v in habits}
    rerank = None
    if (f := a.work / "runs" / "rerank.npz").exists():
        z = np.load(f)
        rel = [relevant[i] for i in z["rows"]]
        rerank = json.loads((a.work / "runs" / "rerank.json").read_text()) | {"questions": len(rel), "systems": {}}
        rerank.pop("pairsPerSecond")
        for s in (k for k in z.files if k != "rows"):
            before, after = scores[s, "original", "none"][z["rows"]], score(z[s], rel)
            rerank["systems"][s] = {"before": row(before), "after": row(after), "change": interval(after[:, 0] - before[:, 0])}

    # Speeds are published only relative to one model measured in the same run (speed.py).
    speed = json.loads(f.read_text()) if (f := a.work / "speed.json").exists() else None

    # How often the questions as MIRACL collected them already carry these habits.
    words = [w for i in ids for w in text["original"][i].replace("؟", " ").split()]
    natural = {k: [words.count(x), words.count(y)] for k, (x, y) in {"ayn": ("اين", "أين"), "mata": ("متي", "متى"), "mahuwa": ("ماهو", "ما")}.items()}
    out = {
        "about": {
            "name": "Arabic retrieval with everyday typing",
            "ran": a.date,
            "machine": "Apple M5 Pro, 24 GB, shared with other work; models on the GPU through PyTorch MPS",
            "seed": q["seed"],
            "data": {"name": "MIRACL v1.0, Arabic, development set", "questions": len(ids), "passages": q["passages"], "judged": q["judged"], "drawn": q["passages"] - q["judged"], "collection": 2_061_414},
            "interval": f"95 %, percentile bootstrap over questions, {RESAMPLES:,} draws",
            "versions": {"python": platform.python_version(), **{k: version(k) for k in ("torch", "transformers", "sentence-transformers", "numpy", "scipy", "mishkal")}},
            "licence": "CC BY 4.0",
        },
        "systems": systems,
        "clean": clean,
        "typing": typing,
        "behind": behind,
        "added": added,
        "rerank": rerank,
        "speed": speed and {k: speed[k] for k in ("reference", "relative")} | {"referenceDrift": round(max(speed["referenceRuns"]) / min(speed["referenceRuns"]), 2)},
        "natural": natural,
        "checks": checks,
    }
    (HERE / "results").mkdir(exist_ok=True)
    (HERE / "results" / "results.json").write_text(json.dumps(out, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    for s in systems:
        c = clean[s["id"]]
        print(f"{s['id']:24s}", *(f"{u}: " + " ".join(f"{c[u][m][0]:.3f}" for m in METRICS) for u in c), "| phone", *(f"{typing['phone']['systems'][s['id']][u]['change'][0]:+.3f}" for u in c))
    print("random", checks["random"]["ndcg10"], "| full BM25", {k: v["ndcg10"] for k, v in checks.get("fullCollection", {}).items() if k.startswith("bm25")})


if __name__ == "__main__":
    main()
