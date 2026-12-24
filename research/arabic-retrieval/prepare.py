"""Step 1. Download MIRACL Arabic, draw the passages, and write every typing variant of its 2,896 development questions.

    python prepare.py --work WORK

The passages are every passage a MIRACL annotator judged for these questions (right and wrong ones: the wrong ones
came from search results, so they are hard) plus passages drawn at random from the 2.06 million of Arabic Wikipedia.
"""

import argparse
import gzip
import json
import random
import urllib.request
from pathlib import Path

from variants import VARIANTS, make, mixed_kind

HUB = "https://huggingface.co/datasets"
TOPICS_REV = "5be20db9509754dadad47689368639fcec739c00"
CORPUS_REV = "d921ec7e349ce0d28daf30b2da9da5ee698bef0d"
FILES = {
    "topics.tsv": f"{HUB}/miracl/miracl/resolve/{TOPICS_REV}/miracl-v1.0-ar/topics/topics.miracl-v1.0-ar-dev.tsv",
    "qrels.tsv": f"{HUB}/miracl/miracl/resolve/{TOPICS_REV}/miracl-v1.0-ar/qrels/qrels.miracl-v1.0-ar-dev.tsv",
    **{f"docs-{i}.jsonl.gz": f"{HUB}/miracl/miracl-corpus/resolve/{CORPUS_REV}/miracl-corpus-v1.0-ar/docs-{i}.jsonl.gz" for i in range(5)},
}
CORPUS_SIZE = 2_061_414


def download(data: Path) -> None:
    data.mkdir(parents=True, exist_ok=True)
    for name, url in FILES.items():
        if not (data / name).exists():
            urllib.request.urlretrieve(url, data / f"{name}.part")
            (data / f"{name}.part").rename(data / name)


def read_topics(data: Path) -> dict[str, str]:
    lines = (data / "topics.tsv").read_text(encoding="utf-8").splitlines()
    return {k: " ".join(q.split()) for k, q in (line.split("\t", 1) for line in lines)}


def read_qrels(data: Path) -> dict[str, dict[str, int]]:
    out: dict[str, dict[str, int]] = {}
    for line in (data / "qrels.tsv").read_text(encoding="utf-8").splitlines():
        q, _, d, rel = line.split("\t")
        out.setdefault(q, {})[d] = int(rel)
    return out


def read_corpus(data: Path, part: int):
    with gzip.open(data / f"docs-{part}.jsonl.gz", "rt", encoding="utf-8") as f:
        for line in f:
            yield json.loads(line)


def main() -> None:
    p = argparse.ArgumentParser()
    p.add_argument("--work", type=Path, required=True, help="a folder outside the repository")
    p.add_argument("--passages", type=int, default=50_000)
    p.add_argument("--seed", type=int, default=20261224)
    a = p.parse_args()
    data = a.work / "data"
    download(data)
    topics, qrels = read_topics(data), read_qrels(data)

    rng = random.Random(a.seed)
    ids = sorted(topics, key=int)
    judged = {d for q in ids for d in qrels[q]}
    drawn = set(rng.sample(range(CORPUS_SIZE), a.passages))  # more than needed: judged ones may be among them
    passages, pool, n = {}, [], 0
    for part in range(5):
        for doc in read_corpus(data, part):
            if doc["docid"] in judged:
                passages[doc["docid"]] = doc
            elif n in drawn:
                pool.append(doc)
            n += 1
    assert n == CORPUS_SIZE, n
    assert len(passages) == len(judged), (len(passages), len(judged))
    rng.shuffle(pool)
    for doc in pool[: a.passages - len(judged)]:
        passages[doc["docid"]] = doc
    order = sorted(passages)

    with open(a.work / "passages.jsonl", "w", encoding="utf-8") as f:
        for d in order:
            f.write(json.dumps({"id": d, "title": passages[d]["title"], "text": passages[d]["text"]}, ensure_ascii=False) + "\n")
    text = {"original": topics, **{v: {q: make(v, q, topics[q], a.seed) for q in ids} for v in VARIANTS}}
    out = {
        "seed": a.seed,
        "ids": ids,
        "judged": len(judged),
        "passages": len(order),
        "relevant": {q: [d for d, r in qrels[q].items() if r > 0] for q in ids},
        "mixedKind": {q: mixed_kind(topics[q]) for q in ids},
        "text": text,
    }
    (a.work / "questions.json").write_text(json.dumps(out, ensure_ascii=False), encoding="utf-8")
    changed = {v: sum(text[v][q] != topics[q] for q in ids) for v in VARIANTS}
    print(f"{len(ids)} questions, {len(judged)} judged passages, {len(order)} in all; questions changed: {changed}")


if __name__ == "__main__":
    main()
