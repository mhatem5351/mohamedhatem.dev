"""python -m unittest (standard library and NumPy; the vowel marks test is skipped without Mishkal)."""

import importlib.util
import math
import unittest

import numpy as np

from arabic import ANALYSERS, clean, fold, light_stem, pieces, tokens
from bm25 import B, K1, index, search, vocabulary
from evaluate import fuse, interval, measure
from variants import VARIANTS, make, mixed_kind

Q = "متى تأسست جامعة القاهرة في مصر؟"


class Text(unittest.TestCase):
    def test_clean_keeps_the_letters(self):
        self.assertEqual(clean("مُحَمَّدٌ علـي ٢٠٢٦"), "محمد علي 2026")
        self.assertEqual(clean("أحمد إلى مدرسة"), "أحمد إلى مدرسة")

    def test_fold_makes_look_alikes_the_same(self):
        self.assertEqual(fold("أحمد إلى آخر مدرسةٍ"), "احمد الي اخر مدرسه")
        self.assertEqual(fold(fold(Q)), fold(Q))

    def test_marks_do_not_cut_words(self):
        self.assertEqual(tokens("مُحَمَّد ومدرسة"), ["مُحَمَّد", "ومدرسة"])

    def test_pieces_share_most_of_a_mistyped_word(self):
        self.assertEqual(pieces("كتاب"), ["_كت", "كتا", "تاب", "اب_"])
        self.assertEqual(pieces("في"), ["_في", "في_"])
        a, b = set(pieces("القاهره")), set(pieces("القاهرره"))
        self.assertGreater(len(a & b) / len(a), 0.7)

    def test_light_stem_follows_lucene(self):
        # From the tests of Lucene's ArabicStemFilter.
        for word, stem in {"الحسن": "حسن", "والحسن": "حسن", "بالحسن": "حسن", "كالحسن": "حسن", "فالحسن": "حسن", "للاخر": "اخر", "وحسن": "حسن", "زوجها": "زوج", "ساهدان": "ساهد", "ساهدات": "ساهد", "ساهدون": "ساهد", "ساهدين": "ساهد", "ساهديه": "ساهد", "ساهده": "ساهد", "ساهدي": "ساهد", "وساهدون": "ساهد", "ساهدهات": "ساهد", "الو": "الو"}.items():
            self.assertEqual(light_stem(word), stem, word)


class Typing(unittest.TestCase):
    def test_same_seed_same_text(self):
        for name in VARIANTS:
            if name != "marks":
                self.assertEqual(make(name, "7", Q, 1), make(name, "7", Q, 1))

    def test_each_habit(self):
        self.assertEqual(make("hamza", "1", Q, 1), "متى تاسست جامعة القاهرة في مصر؟")
        self.assertEqual(make("taa", "1", Q, 1), "متى تأسست جامعه القاهره في مصر؟")
        self.assertEqual(make("yaa", "1", Q, 1), "متي تأسست جامعة القاهرة فى مصر؟")
        self.assertEqual(make("digits", "1", "عام 1978", 1), "عام ١٩٧٨")
        self.assertEqual(make("joined", "1", Q, 1).replace(" ", ""), Q.replace(" ", ""))
        self.assertEqual(len(make("joined", "1", Q, 1)), len(Q) - 1)
        self.assertEqual(len(make("split", "1", Q, 1)), len(Q) + 1)
        self.assertEqual(mixed_kind(Q), "name")
        self.assertIn("Egypt", make("mixed", "1", Q, 1))

    def test_typo_changes_one_word(self):
        for i in range(200):
            typed = make("typo", str(i), Q, 3)
            self.assertEqual(sum(a != b for a, b in zip(typed.split(), Q.split())), 1, typed)

    @unittest.skipUnless(importlib.util.find_spec("mishkal"), "Mishkal is not installed")
    def test_marks_leave_the_letters(self):
        for q in (Q, "هل تعد دولة (جزر القمر) من الدول العربية؟"):
            typed = make("marks", "1", q, 1)
            self.assertNotEqual(typed, q)
            self.assertEqual("".join(clean(typed).split()), "".join(q.split()))


class Scores(unittest.TestCase):
    def test_measure(self):
        ndcg, recall, mrr, hit = measure([9, 1, 8, 7, 6, 2], {1, 2})
        self.assertAlmostEqual(ndcg, (1 / math.log2(3) + 1 / math.log2(7)) / (1 + 1 / math.log2(3)))
        self.assertEqual((recall, mrr, hit), (0.5, 0.5, 1.0))
        self.assertEqual(measure(range(10, 20), {1}), (0.0, 0.0, 0.0, 0.0))
        self.assertEqual(measure([1], {1})[0], 1.0)

    def test_fusion_prefers_agreement(self):
        self.assertEqual(fuse(np.array([[1, 2, 3]]), np.array([[4, 2, 5]]))[0][0], 2)

    def test_interval_holds_the_mean(self):
        m, lo, hi = interval(np.array([0.0, 1.0] * 200))
        self.assertEqual(m, 0.5)
        self.assertTrue(0.44 < lo < 0.46 and 0.54 < hi < 0.56, (lo, hi))

    def test_bm25_by_hand(self):
        docs = [{"id": str(i), "title": "", "text": t} for i, t in enumerate(["قط قط كلب", "كلب", "بيت كبير جدا"] + ["حجر"] * 9)]
        built = index(docs, "raw", vocabulary("raw", ["قط"]))
        (top, scores), = search(built, "raw", ["قط"], k=2)
        idf = math.log(1 + (12 - 1 + 0.5) / 1.5)
        mean = sum(len(ANALYSERS["raw"](d["text"])) for d in docs) / 12
        self.assertEqual(top[0], 0)
        self.assertAlmostEqual(float(scores[0]), idf * 2 / (2 + K1 * (1 - B + B * 3 / mean)), places=5)


if __name__ == "__main__":
    unittest.main()
