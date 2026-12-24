"""Optional step. Put the first 20 results of two searches through a reranker, for 1,000 of the questions.

    python rerank.py --work WORK
"""

import argparse
import json
import os
import random
import time
from pathlib import Path

os.environ.setdefault("TOKENIZERS_PARALLELISM", "false")
import numpy as np
import torch
from transformers import AutoModelForSequenceClassification, AutoTokenizer

REPO, REVISION = "Alibaba-NLP/gte-multilingual-reranker-base", "9ba3cad4568fc0c9299265c963d1eb11df23840d"
DEPTH, QUESTIONS, BATCH = 20, 1000, 64
FIRST = {"bm25-stem": ("bm25", "stem/original"), "bge-m3": ("bge-m3", "dense/original/none")}


@torch.inference_mode()
def main() -> None:
    p = argparse.ArgumentParser()
    p.add_argument("--work", type=Path, required=True)
    a = p.parse_args()
    q = json.loads((a.work / "questions.json").read_text(encoding="utf-8"))
    docs = [json.loads(x) for x in open(a.work / "passages.jsonl", encoding="utf-8")]
    rows = sorted(random.Random(q["seed"]).sample(range(len(q["ids"])), QUESTIONS))
    tok = AutoTokenizer.from_pretrained(REPO, revision=REVISION)
    model = AutoModelForSequenceClassification.from_pretrained(REPO, revision=REVISION, dtype=torch.float16, use_safetensors=True).to("mps").eval()

    def score(pairs):
        order = sorted(range(len(pairs)), key=lambda i: -len(pairs[i][1]))
        out = np.zeros(len(pairs), dtype=np.float32)
        for at in range(0, len(order), BATCH):
            ids = order[at : at + BATCH]
            x = tok([pairs[i][0] for i in ids], [pairs[i][1] for i in ids], padding=True, truncation="only_second", max_length=512, return_tensors="pt").to("mps")
            out[ids] = model(**x).logits.view(-1).float().cpu().numpy()
        return out

    card = score([("中国的首都在哪儿", "北京"), ("what is the capital of China?", "北京"), ("how to implement quick sort in python?", "Introduction of quick sort")])
    result, seconds, n = {}, 0.0, 0
    for name, (run, key) in FIRST.items():
        top = np.load(a.work / "runs" / f"{run}.npz")[key][rows, :DEPTH]
        pairs = [(q["text"]["original"][q["ids"][r]], f"{docs[d]['title']}\n{docs[d]['text']}") for r, ds in zip(rows, top) for d in ds]
        t = time.time()
        s = score(pairs).reshape(top.shape)
        seconds, n = seconds + time.time() - t, n + len(pairs)
        if not np.isfinite(s).all():
            raise SystemExit("broken scores")
        result[name] = np.take_along_axis(top, np.argsort(-s, axis=1, kind="stable"), 1)
    np.savez_compressed(a.work / "runs" / "rerank.npz", rows=np.array(rows), **result)
    info = {"repo": REPO, "revision": REVISION, "licence": "Apache-2.0", "depth": DEPTH, "pairsPerSecond": round(n / seconds, 1), "cardScores": {"card": [1.2315, 0.5923, 0.3041], "here": [round(float(x), 4) for x in card]}}
    (a.work / "runs" / "rerank.json").write_text(json.dumps(info))
    print(info)


if __name__ == "__main__":
    main()
