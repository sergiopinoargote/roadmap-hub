---
title: 'Clarify requirements'
summary: 'Before designing, write down what the system must do and how well. Clear requirements stop you from building the wrong thing.'
resources:
  - type: docs
    title: 'System design primer'
    url: https://github.com/donnemartin/system-design-primer
  - type: docs
    title: 'Azure Architecture Center'
    url: https://learn.microsoft.com/en-us/azure/architecture/
---

## Ask before you draw

```text
Requirements: decide WHAT before HOW

Functional (what it does)
- Users can post a short message (max 280 chars)
- Users can follow others and see a timeline

Non-functional (how well it does it)
- Scale:        1 million daily users, 100 posts/second at peak
- Latency:      timeline loads in < 300 ms (p95)
- Availability: 99.9% (about 8.7 hours of downtime per year)
- Consistency:  a new post may take a few seconds to reach followers
- Security:     only the owner can delete a post

Out of scope (for now): direct messages, video, ads

Questions to ask first
1. Who uses it and how many?     2. What is the most important action?
3. What can be slow or wrong?    4. What can never be lost?
```

```figure
type: compare
caption: "Two kinds of requirement."
columns:
  - title: "Functional"
    items:
      - "What the system does"
      - "Post, follow, search"
      - "Checked by features"
  - title: "Non-functional"
    items:
      - "How well it does it"
      - "Speed, scale, uptime, security"
      - "Drives the architecture"
```

```figure
type: flow
caption: "Start of any design."
items:
  - label: "Clarify"
    note: "Ask questions."
    icon: user
  - label: "Write requirements"
    note: "Numbers, not feelings."
    icon: file
  - label: "Set limits"
    note: "What is out of scope."
    icon: warning
  - label: "Design"
    note: "Now draw."
    icon: gear
```

## Common mistakes

- Jumping to technologies before knowing the numbers.
- Vague goals such as "fast" or "scalable" with no figure.
- Designing for a million users when you have a hundred.

## Try it yourself

Write functional and non-functional requirements for a URL shortener, with numbers.
