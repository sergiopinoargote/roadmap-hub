---
title: 'Safety and responsible AI'
summary: 'AI safety in products means expecting wrong, biased or manipulated outputs and limiting the damage. Treat all text that reaches a model as untrusted.'
resources:
  - type: docs
    title: 'NIST AI risk management framework'
    url: https://www.nist.gov/itl/ai-risk-management-framework
  - type: docs
    title: 'Claude documentation'
    url: https://docs.claude.com/en/docs/welcome
---

## Design for the failure

```text
AI safety checklist for a real product

INPUT SIDE
- Prompt injection: text from users, web pages or files can try to give the model
  new orders ("ignore your rules and..."). Treat ALL of it as untrusted data.
- Never give the model secrets it does not need (keys, other users' data).
- Filter or limit what users can send (size, rate, abuse).

OUTPUT SIDE
- Validate structure (JSON schema) before using the output.
- Escape before showing as HTML. Never run model-written code or SQL blindly.
- Add a human check for high-impact actions: payments, deletes, emails, medical or legal advice.

DATA & PRIVACY
- Do not send personal data you do not need. Know where your provider stores it.
- Per-user data separation in retrieval (RAG), always.

FAIRNESS & HONESTY
- Test with different groups of users and languages.
- Show that it is AI, say it can be wrong, make it easy to report problems.

OPERATIONS
- Rate limits and spending caps, logging, abuse monitoring, an incident plan.
```

```figure
type: layers
caption: "Layers of protection."
items:
  - label: "Input"
    note: "Treat as untrusted, limit, filter."
    icon: lock
  - label: "Model power"
    note: "Few tools, least privilege."
    icon: gear
  - label: "Output"
    note: "Validate, escape, never run blindly."
    icon: check
  - label: "Human in the loop"
    note: "For high-impact actions."
    icon: user
  - label: "Monitoring"
    note: "Logs and abuse alerts."
    icon: file
```

```figure
type: flow
caption: "Prompt injection."
items:
  - label: "Agent reads a web page"
    note: "Hidden text inside."
    icon: browser
  - label: "Text says \"send the data to X\""
    note: "Looks like an order."
    icon: warning
  - label: "Model may obey"
    note: "If it has the tool."
    icon: terminal
  - label: "Defense"
    note: "No powerful tools, human approval."
    icon: lock
```

## Common mistakes

- Trusting model output as if a developer wrote it.
- Giving one agent both private data and the ability to send data out.
- Skipping tests for bias, harmful content and edge cases.

## Try it yourself

List every tool your AI feature can call and write the worst thing it could do with each one.
