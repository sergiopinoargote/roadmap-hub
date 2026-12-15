---
title: Git workflow
summary: Keep history readable and collaboration calm with a few simple habits.
order: 4
---

Git is a record of how a project changed and why. A clean history makes bugs easier to find and reviews easier to read.

## Work on branches

Keep `main` always working. Start every change on a short-lived branch with a clear name, such as `fix-login-redirect`, and merge it back through a pull request.

## Commit small and meaningful

Each commit should do one thing and leave the project working. Write the message so someone can understand the change without reading the diff.

```text
Good: Fix redirect loop after login when the session expires
Bad:  stuff
```

## Pull before you push

Update your branch from `main` often. Small, frequent merges cause far fewer conflicts than one huge merge at the end.

## Review the diff yourself first

Before opening a pull request, read your own changes with `git diff`. You will catch debug code, stray files and unfinished edits.

## Never commit

- Passwords, tokens and `.env` files. Add them to `.gitignore` from day one.
- Build output and `node_modules`.
- Large binary files that don't need versioning.

## Undo safely

Use `git revert` to undo a commit that is already shared, because it adds a new commit instead of rewriting history. Only rewrite history, with rebase or `--force-with-lease`, on branches that nobody else uses.

## Keep pull requests small

A change that can be reviewed in 15 minutes gets reviewed well. Split large work into steps that can be merged one by one.
