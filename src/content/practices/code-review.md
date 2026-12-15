---
title: Code review
summary: Give and receive reviews that improve the code and keep the team friendly.
order: 7
---

Code review catches bugs, spreads knowledge and keeps the codebase consistent. It works best when it is quick, specific and kind.

## As the author

- Keep the change small and focused. Reviewers lose focus after a few hundred lines.
- Explain the why in the description, link the issue, and say how you tested it.
- Review your own diff first and remove noise.
- Treat comments as feedback on the code, not on you.

## As the reviewer

Start by understanding what the change is supposed to do. Then look at, in this order:

1. **Correctness.** Does it work, including edge cases and failures?
2. **Design.** Does it fit the system and avoid unnecessary complexity?
3. **Safety.** Are there security, performance or data risks?
4. **Tests.** Do they cover the new behaviour?
5. **Readability.** Could the next person understand it?

Leave style arguments to a formatter and linter, so humans spend time on things that matter.

## Write useful comments

Say what you see, why it matters and what you suggest. Ask questions instead of giving orders.

```text
Good: This loop queries the database once per item. Could we fetch them
      in one query? With 1,000 users this will get slow.
Bad:  This is wrong.
```

Mark small preferences as optional, for example with "nit:", so the author knows what must change.

## Be quick

Respond within a working day. A pull request waiting for days blocks the author and grows stale.

## Approve when it's good enough

Code doesn't need to be perfect. If it improves the codebase and has no serious problems, approve it and move on.
