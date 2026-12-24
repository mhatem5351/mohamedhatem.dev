"""BM25 as Lucene computes it (k1 = 0.9, b = 0.4, the values of the MIRACL baselines), in plain Python and NumPy.

It keeps postings only for the words of the questions, so the full 2.06 million passages fit in a small memory.
"""

import argparse
import json
import math
from collections import Counter, defaultdict
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

import numpy as np

from arabic import ANALYSERS

K1, B = 0.9, 0.4
FULL = ("raw", "fold", "stem")  # three-letter pieces would need far more memory on the full collection


def passage_text(doc: dict) -> str:
    return f"{doc['title']}\n{doc['text']}"


def index(docs, analyser: str, vocabulary: set[str]):
    """Document lengths and, for each word of the vocabulary, its (document, count) pairs."""
    cut = ANALYSERS[analyser]
    ids, lengths, postings = [], [], defaultdict(list)
    for i, doc in enumerate(docs):
        words = cut(passage_text(doc))
        ids.append(doc.get("id") or doc["docid"])
        lengths.append(len(words))
        for w, n in Counter(w for w in words if w in vocabulary).items():
            postings[w].append((i, n))
    return ids, np.array(lengths, dtype=np.float32), {w: np.array(p, dtype=np.int64) for w, p in postings.items()}


def merge(parts):
    ids, lengths, postings, at = [], [], defaultdict(list), 0
    for i, ln, p in parts:
        ids += i
        lengths.append(ln)
        for w, a in p.items():
            postings[w].append(a + np.array([at, 0]))
        at += len(i)
    return ids, np.concatenate(lengths), {w: np.concatenate(a) for w, a in postings.items()}


def search(built, analyser: str, questions: list[str], k: int = 100):
    """The k best documents of each question: positions and scores."""
    _, lengths, postings = built
    n, norm = len(lengths), K1 * (1 - B + B * lengths / lengths.mean())
    out = []
    for q in questions:
        scores = np.zeros(n, dtype=np.float32)
        for w, times in Counter(ANALYSERS[analyser](q)).items():
            if (p := postings.get(w)) is None:
                continue
            docs, tf = p[:, 0], p[:, 1].astype(np.float32)
            idf = math.log(1 + (n - len(docs) + 0.5) / (len(docs) + 0.5))
            scores[docs] += times * idf * tf / (tf + norm[docs])
        top = np.argpartition(-scores, k)[:k]
        top = top[np.lexsort((top, -scores[top]))]
        out.append((top, scores[top]))
    return out


def vocabulary(analyser: str, questions) -> set[str]:
    return {w for q in questions for w in ANALYSERS[analyser](q)}


def _part(args):
    from prepare import read_corpus

    data, part, vocab = args
    docs = list(read_corpus(data, part))
    return {a: index(docs, a, v) for a, v in vocab.items()}


def main() -> None:
    """Step 2. Without --full: the passages of the benchmark. With it: the same questions over the full collection, to
    check this code against MIRACL's published BM25 score and to see how much easier the smaller collection is."""
    p = argparse.ArgumentParser()
    p.add_argument("--work", type=Path, required=True)
    p.add_argument("--full", action="store_true")
    p.add_argument("--jobs", type=int, default=3)
    a = p.parse_args()
    q = json.loads((a.work / "questions.json").read_text(encoding="utf-8"))
    vocab = {an: vocabulary(an, (s for t in q["text"].values() for s in t.values())) for an in (FULL if a.full else ANALYSERS)}
    asked = lambda v: [q["text"][v][i] for i in q["ids"]]
    if a.full:
        with ProcessPoolExecutor(a.jobs) as pool:
            parts = list(pool.map(_part, [(a.work / "data", i, vocab) for i in range(5)]))
        built = {an: merge([x[an] for x in parts]) for an in FULL}
        out = {f"{an}/{v}": [[b[0][d] for d in top] for top, _ in search(b, an, asked(v), k=10)] for an, b in built.items() for v in q["text"]}
        (a.work / "bm25-full.json").write_text(json.dumps({"passages": len(built["raw"][0]), "rankings": out}))
    else:
        docs = [json.loads(x) for x in open(a.work / "passages.jsonl", encoding="utf-8")]
        built = {an: index(docs, an, v) for an, v in vocab.items()}
        out = {f"{an}/{v}": np.array([top for top, _ in search(b, an, asked(v))], dtype=np.int32) for an, b in built.items() for v in q["text"]}
        (a.work / "runs").mkdir(exist_ok=True)
        np.savez_compressed(a.work / "runs" / "bm25.npz", **out)


if __name__ == "__main__":
    main()
