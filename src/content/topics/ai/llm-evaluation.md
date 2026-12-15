---
title: 'Evaluating LLM apps'
summary: 'LLM output is not guaranteed, so you test it. Build a set of real cases, run it on every change, and measure instead of trusting a few good demos.'
resources:
  - type: docs
    title: 'Prompt engineering overview'
    url: https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview
  - type: docs
    title: 'OpenAI API docs'
    url: https://platform.openai.com/docs
---

## Tests for non-deterministic software

```python
# A small evaluation harness for an LLM feature
cases = [
  {"input": "Order 4412 arrived broken", "expect": {"urgency": "high", "order": "4412"}},
  {"input": "Thanks, all good!",           "expect": {"urgency": "low",  "order": None}},
  # ... 50-200 real cases, including hard and weird ones
]

def run(cases, model_call):
    passed = 0
    for c in cases:
        out = model_call(c["input"])                 # your prompt + model
        ok = out.get("urgency") == c["expect"]["urgency"] and out.get("order") == c["expect"]["order"]
        passed += ok
        if not ok: print("FAIL", c["input"], out)
    print(f"{passed}/{len(cases)} passed")

# Kinds of checks
#  - exact / structure checks (JSON valid, field values)   <- cheapest, use first
#  - reference answers with similarity or rubric scoring
#  - LLM-as-judge with a clear rubric (calibrate it against human labels)
#  - human review of a sample
# Run it on every prompt or model change, like a unit test suite.
```

```figure
type: flow
caption: "Eval loop."
items:
  - label: "Collect real cases"
    note: "Include hard ones."
    icon: database
  - label: "Define checks"
    note: "Code, rubric, judge."
    icon: check
  - label: "Run on every change"
    note: "Prompt, model, data."
    icon: terminal
  - label: "Compare scores"
    note: "Better or worse?"
    icon: gear
```

```figure
type: layers
caption: "Kinds of checks."
items:
  - label: "Exact and structure"
    note: "JSON valid, right fields."
    icon: code
  - label: "Reference-based"
    note: "Compare with a known answer."
    icon: file
  - label: "LLM-as-judge"
    note: "Rubric-based scoring."
    icon: gear
  - label: "Human review"
    note: "Sample and label."
    icon: user
```

## Common mistakes

- Judging quality from three demo prompts.
- Only testing easy examples.
- Trusting an LLM judge without checking it against human labels.

## Try it yourself

Write 20 test cases for one of your prompts and record the pass rate before and after you edit it.
