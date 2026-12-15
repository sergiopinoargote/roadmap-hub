---
title: 'Transformers'
summary: 'The transformer is the design behind modern language models. Its key idea, attention, lets each token look at every other token to understand context.'
resources:
  - type: article
    title: 'The illustrated transformer'
    url: https://jalammar.github.io/illustrated-transformer/
  - type: docs
    title: 'Transformers library'
    url: https://huggingface.co/docs/transformers
---

## Pay attention to what matters

```text
Self-attention in words

Sentence: "The animal didn't cross the street because it was too tired"

Question: what does "it" refer to?
A transformer lets every word look at every other word and decide how much to
pay attention to each one:

  it  ->  animal 0.62 | street 0.05 | tired 0.20 | ...   (weights add up to 1)

Each word becomes a mix of the words it attends to, so the vector for "it"
now carries information about "animal".

Pieces
  tokens -> embeddings + position -> [ attention -> feed-forward ] x N layers -> output
  Many attention "heads" look for different relations at the same time.
  All positions are processed in parallel, so training scales well on GPUs.
```

```figure
type: flow
caption: "Inside a transformer."
items:
  - label: "Tokens"
    note: "Pieces of text."
    icon: file
  - label: "Embeddings"
    note: "Numbers with position."
    icon: box
  - label: "Attention"
    note: "Words look at each other."
    icon: gear
  - label: "Feed-forward"
    note: "Process each position."
    icon: gear
  - label: "Output"
    note: "Next-token scores."
    icon: check
```

```figure
type: compare
caption: "Before and after."
columns:
  - title: "Older RNNs"
    items:
      - "Read words one by one"
      - "Slow to train"
      - "Forget long context"
  - title: "Transformers"
    items:
      - "See all words at once"
      - "Parallel on GPUs"
      - "Handle long context better"
```

Models like GPT, Claude, Llama and BERT are transformers. A larger **context window** means more tokens can attend to each other.

## Common mistakes

- Thinking the model "understands" like a person. It computes patterns over tokens.
- Ignoring that attention cost grows quickly with longer inputs.
- Mixing up tokens with words. A word can be several tokens.

## Try it yourself

Write a sentence where a pronoun is ambiguous and decide which words it should attend to.
