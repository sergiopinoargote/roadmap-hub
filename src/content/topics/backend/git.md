---
title: 'Git and version control'
summary: 'Git records the history of your project. Branches let you work on a change safely, and pull requests let others review it.'
resources:
  - type: docs
    title: 'Pro Git book'
    url: https://git-scm.com/book/en/v2
  - type: docs
    title: 'GitHub documentation'
    url: https://docs.github.com/en
---

## A time machine for code

A **commit** is a snapshot with a message. A **branch** is a separate line of work. You merge it back when it is ready.

```bash
git switch -c feature/login          # new branch
git add src/login.js                 # choose what goes in the commit
git commit -m "Add login form"       # save a snapshot
git push -u origin feature/login     # share it, then open a pull request

git switch main && git pull          # update main
git switch feature/login
git rebase main                      # or: git merge main

git log --oneline --graph            # see history
git restore src/login.js             # throw away local edits
git revert <commit>                  # undo a commit safely
```

```figure
type: flow
caption: "A team workflow."
items:
  - label: "Branch"
    note: "Start from main."
    icon: code
  - label: "Commit often"
    note: "Small, clear steps."
    icon: gear
  - label: "Pull request"
    note: "Others review."
    icon: user
  - label: "Merge"
    note: "Into main."
    icon: check
```

```figure
type: compare
caption: "Merge or rebase?"
columns:
  - title: "Merge"
    items:
      - "Keeps history as it happened"
      - "Adds a merge commit"
      - "Safe for shared branches"
  - title: "Rebase"
    items:
      - "Replays your commits on top"
      - "Cleaner straight history"
      - "Never on branches others use"
```

## Common mistakes

- Committing secrets or `node_modules`. Use `.gitignore`.
- Huge commits with a vague message like "fix".
- Force-pushing a shared branch.

## Try it yourself

Create a repo, make a branch, commit two changes with clear messages, then merge it into main and read `git log`.
