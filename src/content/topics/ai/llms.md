---
title: 'Large language models'
summary: 'A large language model (LLM) is a transformer trained on huge amounts of text to predict the next token. From that one skill come writing, coding, summarizing and answering.'
resources:
  - type: docs
    title: 'Hugging Face courses'
    url: https://huggingface.co/learn
  - type: docs
    title: 'Claude documentation'
    url: https://docs.claude.com/en/docs/welcome
---

## A very good next-word predictor

```text
How an LLM writes

Prompt:   "The capital of France is"
Tokens:   [The] [ capital] [ of] [ France] [ is]
Model:    scores for the next token ->  " Paris" 92%   " a" 3%   " the" 1% ...
Pick one: " Paris"   (temperature controls how adventurous the pick is)
Repeat:   "The capital of France is Paris"  ->  next: "." -> next: end

Temperature
  0.0  almost always the top choice: stable, good for facts and code
  0.7  some variety: good for writing and ideas
  1.5  wild and often nonsense

Key facts
  - It predicts text, so it can sound sure and still be wrong (hallucination).
  - It knows only what was in its training data, up to a cutoff date.
  - It sees only the context window you give it: past that, it forgets.
  - Cost and speed are counted in tokens.
```

```figure
type: flow
caption: "Training stages."
items:
  - label: "Pre-training"
    note: "Predict text from the web, books, code."
    icon: database
  - label: "Instruction tuning"
    note: "Learn to follow requests."
    icon: gear
  - label: "Alignment"
    note: "Prefer helpful, safe answers."
    icon: check
  - label: "You use it"
    note: "Prompt in, text out."
    icon: terminal
```

```figure
type: layers
caption: "Strengths and limits."
items:
  - label: "Good at"
    note: "Language, summaries, code, brainstorming."
    icon: check
  - label: "Weak at"
    note: "Exact facts, math without tools, fresh news."
    icon: warning
  - label: "Risk"
    note: "Confident wrong answers."
    icon: warning
  - label: "Help"
    note: "Give context, use tools, verify."
    icon: gear
```

## Common mistakes

- Treating the output as true without checking.
- Pasting private data into tools you do not control.
- Expecting it to know your company's data. You must provide it (see RAG).

## Try it yourself

Ask the same question at low and high temperature several times and compare the answers.
