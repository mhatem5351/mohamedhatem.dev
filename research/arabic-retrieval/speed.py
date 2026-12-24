"""Step 4. Speed of the models, measured one after another in a single run, so that they can be compared.

    python speed.py --work WORK

The laptop does other work at the same time, so one figure alone says little. The reference model is measured first, in
the middle and last: `referenceRuns` shows how much the machine itself changed, and results are given relative to it.
"""

import argparse
import gc
import json
import statistics
import time
from pathlib import Path

import torch

from encode import HERE, Encoder

REFERENCE = "bge-m3"
PASSAGES, RUNS = 512, 5


def passages_per_second(spec: dict, passages: list[dict]) -> float:
    enc = Encoder(spec, "mps", getattr(torch, spec["dtype"]))
    texts = [enc.passage(x) for x in passages]
    enc.encode(texts[:128])
    runs = []
    for _ in range(RUNS):
        t = time.perf_counter()
        enc.encode(texts)
        runs.append(len(texts) / (time.perf_counter() - t))
    del enc
    gc.collect()
    torch.mps.empty_cache()
    return round(statistics.median(runs), 1)


def main() -> None:
    p = argparse.ArgumentParser()
    p.add_argument("--work", type=Path, required=True)
    a = p.parse_args()
    specs = {m["id"]: m for m in json.loads((HERE / "systems.json").read_text())["models"]}
    docs = [json.loads(x) for x in open(a.work / "passages.jsonl", encoding="utf-8")]
    docs = docs[:: len(docs) // PASSAGES][:PASSAGES]
    others = [i for i in specs if i != REFERENCE]
    plan = [REFERENCE, *others[: len(others) // 2], REFERENCE, *others[len(others) // 2 :], REFERENCE]
    got: dict[str, list[float]] = {}
    for i in plan:
        got.setdefault(i, []).append(passages_per_second(specs[i], docs))
        print(i, got[i][-1], flush=True)
    base = statistics.median(got[REFERENCE])
    out = {"reference": REFERENCE, "referenceRuns": got[REFERENCE], "passagesPerSecond": {i: v[0] if i != REFERENCE else base for i, v in got.items()}}
    out["relative"] = {i: round(v / base, 2) for i, v in out["passagesPerSecond"].items()}
    (a.work / "speed.json").write_text(json.dumps(out, indent=1))
    print(json.dumps(out))


if __name__ == "__main__":
    main()
