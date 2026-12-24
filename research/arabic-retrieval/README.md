# Arabic retrieval with everyday typing

Which embedding model finds the right Arabic passage, and how much does it lose when the question is typed the way people
type? This folder holds the code, the exact versions and the results behind two guides on mohamedhatem.dev:
[Which embedding model works best for Arabic?](https://mohamedhatem.dev/guides/arabic-embedding-models/) and
[Why retrieval fails in Arabic](https://mohamedhatem.dev/guides/arabic-rag/).

It is a small test, run on one laptop (Apple M5 Pro, 24 GB) on 24 December 2026 and published so that you can check it and
run it on your own text. It has not been peer reviewed.

## What it measures

- **Questions:** all 2,896 questions of the Arabic development set of [MIRACL](https://github.com/project-miracl/miracl)
  v1.0, written by native speakers, with passages judged right or wrong by people.
- **Passages:** 50,000 from Arabic Wikipedia: all 25,881 passages judged for those questions (the wrong ones came from search
  results, so they are hard), plus 24,119 drawn at random from the 2,061,414 of the full collection.
- **Systems:** nine embedding models (`systems.json`: exact revisions, prefixes, licences), BM25 with five ways of preparing
  the text (as it is, cleaned, folded, folded with light stemming, folded and cut into three-letter pieces), and combinations of the two by reciprocal rank fusion (k = 60).
- **Typing:** the same questions typed in ten ways (`variants.py`). Each habit is scored on the questions it changes.

| Habit | What changes |
| --- | --- |
| `hamza` | أ إ آ become ا |
| `taa` | ة becomes ه |
| `yaa` | ي and ى at the end of a word change places |
| `marks` | short vowels are added by [Mishkal](https://pypi.org/project/mishkal/), which works by rules and gets many of them wrong |
| `joined`, `split` | one space missing between two words; one extra space inside a word |
| `typo` | one slip in one word: a neighbouring key, a lost, doubled or swapped letter |
| `digits` | Arabic-Indic digits instead of Western ones (43 questions only) |
| `mixed` | one word replaced by its English word, or a name by its Latin spelling (a fixed list, `mixed-words.tsv`) |
| `phone` | no hamza, ه for ة, ى for ي, and one typo, all at once |

- **Repairs** (`arabic.py`): `clean` removes short vowels, tatweel and invisible characters and writes digits one way.
  `fold` also makes look-alike letters the same (أ إ آ → ا, ى → ي, ة → ه). In the results, `none` is the text as it is,
  `clean` and `question` treat the question only, `both` folds the question and the passages. `both` means encoding every
  passage a second time, so three models went without it to save time (`foldPassages` in `systems.json`).
- **Scores:** nDCG@10, Recall@5, MRR@10 and `hit5` (a right passage among the first five), with 95 % bootstrap intervals.
  Differences are taken question by question: `change` (typed this way minus as written), `added` (model with keyword search
  minus the model alone) and `behind` (each model minus the best one).
- **Reranking** (`rerank.py`): gte-multilingual-reranker-base orders the first 20 results of BM25 and of BGE-M3 again, for
  1,000 of the questions as written.

## Limits

- **The scores are higher than on the full collection**, because 50,000 passages hide a right answer less well than two
  million. `checks.fullCollection` in the results shows how much, for BM25. Compare systems here, not with other papers.
- MIRACL's judges looked at passages found by BM25 and by older dense models. A right passage nobody judged counts as wrong.
- Several of these models were trained on other questions of MIRACL or of Mr. TyDi, its predecessor. Questions about Wikipedia
  suit them; your documents may not.
- Formal Arabic questions about encyclopedia facts. No dialect, no long documents, no scanned text.
- The typing variants are made by rules, one habit at a time. Real messages mix them.
- Speed was measured on a laptop doing other work, so the results give it only relative to one model measured in the same run
  (`speed.py`, on the GPU). `referenceDrift` is how much that model's own speed varied during the run: 1.11, so ratios close to
  1 mean nothing.

## Checks

- The BM25 here gives the same scores and the same first result as the `bm25s` library (400 questions), and close to MIRACL's
  published score on the full collection (`checks.fullCollection`).
- Where a model card prints the scores of its example, `cardScores` holds the card's numbers and the ones obtained here.
- EmbeddingGemma 2 was run whole. Loaded with its text part alone, as its page describes (271 million parameters of 744), it
  gave the same vectors in full precision for 24 passages.
- `halfVsFullPrecision`: the lowest cosine between a vector made in half precision on the GPU and in full precision on the
  processor, over 32 passages.

## Run it

About 13 GB of models and 0.3 GB of data are downloaded. Keep the working folder outside the repository.

```sh
uv venv --python 3.13 && uv pip install -r requirements.lock
export HF_HOME=/path/outside/the/repo/hf WORK=/path/outside/the/repo/work
python -m unittest                        # the rules, the variants and the metrics
python prepare.py --work $WORK            # data, passages, typing variants
python bm25.py --work $WORK               # keyword search on the 50,000 passages
python bm25.py --work $WORK --full        # and on all 2,061,414 (about 3 GB of memory)
for m in minilm-l12 e5-base arabic-retrieval gte-base qwen3-0.6b embeddinggemma-2 bge-m3 e5-large arctic-l-v2; do
  python encode.py --work $WORK --model $m
done
python rerank.py --work $WORK             # optional
python speed.py --work $WORK              # optional: relative speeds, all models in one run
python evaluate.py --work $WORK           # writes results/results.json
```

`encode.py` uses Apple's GPU (`mps`); change the device in `main` for another machine. Everything random comes from the seed
20261224. Only safetensors weights are loaded and no model runs its own code (`trust_remote_code` is off). BGE-M3's main
branch has no safetensors file, so its revision is the conversion Hugging Face's own bot opened on the model page; its small
word-weight layer exists only as a `.pt` file and is read with `weights_only=True`.

## Licence

The results (`results/`) and the word list are under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/): use them with a
link to the guide. The code is under the MIT License like the rest of the repository's code. MIRACL's questions and judgements
are Apache 2.0 and the passages are Wikipedia's (CC BY-SA); none of them is copied here.
