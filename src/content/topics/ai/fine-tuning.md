---
title: 'Fine-tuning'
summary: 'Fine-tuning continues training a model on your own examples so it adopts a style, format or skill. Try prompting and RAG first.'
resources:
  - type: docs
    title: 'PEFT library'
    url: https://huggingface.co/docs/peft
  - type: course
    title: 'Hugging Face courses'
    url: https://huggingface.co/learn
---

## Teach a model your pattern

```json
# Fine-tuning data: many examples of the behavior you want (JSON Lines)
{"messages":[
  {"role":"system","content":"You write product titles in our brand style."},
  {"role":"user","content":"Blue cotton t-shirt, men, size L"},
  {"role":"assistant","content":"Classic Blue Tee | 100% Cotton | Men's L"}]}
{"messages":[ ... another example ... ]}

# Rules of thumb
# - Try prompting and RAG first. They are cheaper and faster to change.
# - Quality beats quantity: a few hundred clean, consistent examples can be enough.
# - Hold out some examples to test on.
# - LoRA / QLoRA trains small add-on weights, so it needs far less GPU memory.

# Workflow
# 1. Define the task and a test set  2. Baseline with prompting
# 3. Prepare data  4. Train (provider API or LoRA on your GPU)
# 5. Evaluate against the baseline  6. Deploy and monitor
```

```figure
type: flow
caption: "Fine-tuning workflow."
items:
  - label: "Define task + tests"
    note: "What is success?"
    icon: check
  - label: "Baseline"
    note: "Try a prompt first."
    icon: file
  - label: "Prepare data"
    note: "Clean examples."
    icon: database
  - label: "Train"
    note: "LoRA or provider API."
    icon: gear
  - label: "Evaluate"
    note: "Beat the baseline?"
    icon: check
```

```figure
type: compare
caption: "When it helps."
columns:
  - title: "Good reasons"
    items:
      - "Consistent style or format"
      - "Short prompts at high volume"
      - "Narrow specialized task"
  - title: "Weak reasons"
    items:
      - "Teaching new facts (use RAG)"
      - "Fixing a bad prompt"
      - "Having very few examples"
```

## Common mistakes

- Fine-tuning before trying a good prompt.
- Noisy or inconsistent training examples.
- No held-out test set, so no proof that it improved.

## Try it yourself

Write 20 input-output examples for one narrow task, and test a prompt-only baseline on them first.
