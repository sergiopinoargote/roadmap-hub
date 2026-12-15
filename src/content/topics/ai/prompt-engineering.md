---
title: 'Prompt engineering'
summary: 'A prompt is the instruction you give a model. Clear, specific prompts with examples and a defined output format give far better results.'
resources:
  - type: docs
    title: 'Prompt engineering overview'
    url: https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview
  - type: docs
    title: 'Prompting guide'
    url: https://www.promptingguide.ai/
---

## Be clear, give examples

```text
BAD prompt
  "Summarize this."

GOOD prompt (role, task, context, format, rules, examples)
  You are a support analyst for an online shop.

  Task: summarize the customer email below for the team.

  Rules:
  - Maximum 3 bullet points.
  - Include the order number if present, otherwise write "no order".
  - Do not invent facts. If something is unclear, say "unclear".

  Output format (JSON):
  {"summary": ["..."], "order": "...", "urgency": "low|medium|high"}

  Example
  Email: "My order 4412 arrived broken, I need a refund today!"
  Output: {"summary": ["Order arrived broken", "Wants refund"], "order": "4412", "urgency": "high"}

  Email:
  """
  {email_text}
  """

Other techniques
  - Think step by step for hard problems (let it reason before the final answer)
  - Break big tasks into smaller prompts
  - Test on many examples, change one thing at a time
```

```figure
type: layers
caption: "Parts of a strong prompt."
items:
  - label: "Role and task"
    note: "Who it is, what to do."
    icon: user
  - label: "Context"
    note: "The data it needs."
    icon: file
  - label: "Rules"
    note: "What to do and not to do."
    icon: lock
  - label: "Format"
    note: "Exact shape of the answer."
    icon: code
  - label: "Examples"
    note: "Show a good output."
    icon: check
```

```figure
type: flow
caption: "Improve a prompt."
items:
  - label: "Write v1"
    note: "Be specific."
    icon: file
  - label: "Test on examples"
    note: "Many, including odd ones."
    icon: gear
  - label: "Read failures"
    note: "Why did it miss?"
    icon: warning
  - label: "Change one thing"
    note: "Then test again."
    icon: check
```

## Common mistakes

- Vague instructions like "make it better".
- Mixing instructions and data so the model cannot tell them apart. Use delimiters.
- Testing on one example and calling it done.

## Try it yourself

Take a vague prompt of yours, rewrite it with role, rules and format, and compare 5 outputs.
