"""The same questions, typed the way people type them. One function per habit; each returns the question unchanged when
the habit doesn't apply to it, and the scores of a habit are computed on the questions it changes.

Every random choice comes from a generator seeded with the seed, the habit and the question id, so a question gets the
same variant on every machine and in every order.
"""

import random
import re
from pathlib import Path

ARABIC = "\u0621-\u064a"
WORD = re.compile(f"[{ARABIC}]+")
# The keys beside each letter on the common Arabic (101) layout, in the same row.
ROWS = ("ضصثقفغعهخحجد", "شسيبلاتنمكط", "ئءؤرىةوزظ")
NEAR = {c: [r[j] for j in (i - 1, i + 1) if 0 <= j < len(r)] for r in ROWS for i, c in enumerate(r)}


def hamza(q, _):
    """أ إ آ typed as a bare alef."""
    return re.sub("[أإآ]", "ا", q)


def taa(q, _):
    """Taa marbuta typed as haa."""
    return q.replace("ة", "ه")


def yaa(q, _):
    """The last letter of a word: yaa typed as alef maqsura and the other way round."""
    return re.sub(f"[يى](?![{ARABIC}])", lambda m: "ى" if m[0] == "ي" else "ي", q)


_vocaliser = None


def marks(q, _):
    """Short vowels added by the Mishkal vocaliser. It works by rules and gets a good part of them wrong, but it leaves
    the letters alone, which is what this habit tests."""
    global _vocaliser
    if _vocaliser is None:
        from mishkal.tashkeel import TashkeelClass

        _vocaliser = TashkeelClass()
    # Mishkal returns a closing bracket as a control character.
    return " ".join(_vocaliser.tashkeel(q).replace("\x01", ") ").split())


def joined(q, rng):
    """One space missing between two words."""
    gaps = [m.start() for m in re.finditer(f"(?<=[{ARABIC}]) +(?=[{ARABIC}])", q)]
    if not gaps:
        return q
    at = rng.choice(gaps)
    return q[:at] + q[at:].lstrip(" ")


def split(q, rng):
    """One extra space inside a word of five letters or more."""
    words = [m for m in WORD.finditer(q) if len(m[0]) >= 5]
    if not words:
        return q
    m = rng.choice(words)
    at = m.start() + rng.randint(2, len(m[0]) - 2)
    return q[:at] + " " + q[at:]


def typo(q, rng):
    """One slip in a word of four letters or more: a neighbouring key, a lost, doubled or swapped letter."""
    words = [m for m in WORD.finditer(q) if len(m[0]) >= 4]
    if not words:
        return q
    m = rng.choice(words)
    w = m[0]
    kinds = ["near", "lost", "double", "swap"]
    rng.shuffle(kinds)
    for kind in kinds:
        i = rng.randint(1, len(w) - 2)
        new = w
        if kind == "near" and NEAR.get(w[i]):
            new = w[:i] + rng.choice(NEAR[w[i]]) + w[i + 1 :]
        elif kind == "lost":
            new = w[:i] + w[i + 1 :]
        elif kind == "double":
            new = w[: i + 1] + w[i:]
        elif kind == "swap":
            new = w[:i] + w[i + 1] + w[i] + w[i + 2 :]
        if new != w:
            return q[: m.start()] + new + q[m.end() :]
    return q


def digits(q, _):
    """Arabic-Indic digits instead of Western ones."""
    return q.translate(str.maketrans("0123456789", "٠١٢٣٤٥٦٧٨٩"))


def _load_mixed():
    out = {}
    for line in (Path(__file__).parent / "mixed-words.tsv").read_text(encoding="utf-8").splitlines():
        if line and not line.startswith("#"):
            kind, ar, en = line.split("\t")
            out[ar] = (kind, en)
    return out


MIXED = _load_mixed()


def mixed_kind(q):
    """"name", "word" or None: what `mixed` replaces in this question (a name first: that is what people switch)."""
    found = [MIXED[m[0]][0] for m in WORD.finditer(q) if m[0] in MIXED]
    return "name" if "name" in found else "word" if found else None


def mixed(q, rng):
    """One Arabic word replaced by its English word, or a name by its Latin spelling (mixed-words.tsv)."""
    kind = mixed_kind(q)
    hits = [m for m in WORD.finditer(q) if MIXED.get(m[0], (None,))[0] == kind] if kind else []
    if not hits:
        return q
    m = rng.choice(hits)
    return q[: m.start()] + MIXED[m[0]][1] + q[m.end() :]


def phone(q, rng):
    """All the letter habits at once, as in a quick message: no hamza, haa for taa marbuta, alef maqsura for yaa, one typo."""
    q = re.sub(f"ي(?![{ARABIC}])", "ى", taa(hamza(q, rng), rng))
    return typo(q, rng)


VARIANTS = {f.__name__: f for f in (hamza, taa, yaa, marks, joined, split, typo, digits, mixed, phone)}


def make(name: str, qid: str, question: str, seed: int) -> str:
    return VARIANTS[name](question, random.Random(f"{seed}:{name}:{qid}"))
