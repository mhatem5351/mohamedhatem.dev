"""Arabic text rules used by the benchmark: cleaning, folding, tokens for BM25, and light stemming.

`clean` removes what carries no letters (short vowels, tatweel, invisible characters) and writes digits one way.
`fold` also makes look-alike letters the same. It follows Lucene's ArabicNormalizationFilter (alef forms, final
yaa, taa marbuta, tatweel, short vowels), plus the digits.
`pieces` cuts words into three-letter pieces, as trigram search does.
`light_stem` follows Lucene's ArabicStemFilter (Larkey's light stemming): one prefix, then the suffixes, by length rules.
"""

import re

MARKS = "\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06dc\u06df-\u06e8\u06ea-\u06ed"
_DROP = re.compile(f"[{MARKS}\u0640\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]")
_DIGITS = str.maketrans("٠١٢٣٤٥٦٧٨٩" + "۰۱۲۳۴۵۶۷۸۹", "0123456789" * 2)
_LETTERS = str.maketrans("أإآٱىة", "ااااي" + "ه")
# A short vowel belongs to its word; without this every vowelled word would fall into pieces.
_TOKEN = re.compile(f"[\\w{MARKS}\u0640]+")

PREFIXES = ("ال", "وال", "بال", "كال", "فال", "لل", "و")
SUFFIXES = ("ها", "ان", "ات", "ون", "ين", "يه", "ية", "ه", "ة", "ي")


def clean(text: str) -> str:
    return _DROP.sub("", text).translate(_DIGITS)


def fold(text: str) -> str:
    return clean(text).translate(_LETTERS)


def light_stem(word: str) -> str:
    for p in PREFIXES:
        if word.startswith(p) and len(word) >= (4 if len(p) == 1 else len(p) + 2):
            word = word[len(p) :]
            break
    for s in SUFFIXES:
        if word.endswith(s) and len(word) >= len(s) + 2:
            word = word[: -len(s)]
    return word


def tokens(text: str) -> list[str]:
    return _TOKEN.findall(text.lower())


_stems: dict[str, str] = {}


def _stem(word: str) -> str:
    s = _stems.get(word)
    if s is None:
        s = _stems[word] = light_stem(word)
    return s


def pieces(word: str) -> list[str]:
    """The word cut into overlapping pieces of three letters, its start and end marked: "كتاب" → "_كت", "كتا", "تاب", "اب_"."""
    w = f"_{word}_"
    return [w[i : i + 3] for i in range(len(w) - 2)]


ANALYSERS = {
    "raw": tokens,
    "clean": lambda t: tokens(clean(t)),
    "fold": lambda t: tokens(fold(t)),
    "stem": lambda t: [_stem(w) for w in tokens(fold(t))],
    "pieces": lambda t: [p for w in tokens(fold(t)) for p in pieces(w)],
}
