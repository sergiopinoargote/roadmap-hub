---
title: 'Git'
summary: 'Git records the history of your code, lets a team work in branches and merge safely, and lets you undo mistakes. It is the base of every modern delivery pipeline.'
resources:
  - type: docs
    title: 'Pro Git book'
    url: https://git-scm.com/book/en/v2
  - type: docs
    title: 'GitHub documentation'
    url: https://docs.github.com/en
---

## History and teamwork

```bash
Git: track changes, work in parallel, undo mistakes

git init                       # start a repository       git clone <url>   # copy a remote one
git status                     # what changed?
git add src/app.js             # stage a file               git add -p       # stage pieces
git commit -m "Add login rate limit"      # save a snapshot (small, one idea each)
git log --oneline --graph      # history                    git diff / git diff --staged

# Branches: work without touching main
git switch -c feature/login    # create and move to a branch
git push -u origin feature/login          # share it; open a pull request
git switch main && git pull               # update main
git merge feature/login        # combine (or squash-merge in the pull request)
git rebase main                # replay your commits on top of the latest main (cleaner history)

# Undo safely
git restore file               # discard unstaged changes
git restore --staged file      # unstage
git revert <commit>            # new commit that undoes one (safe on shared branches)
git reset --hard HEAD~1        # DANGER: drops last commit and changes (local only)
git stash / git stash pop      # put work aside
git reflog                     # find "lost" commits

# Conflicts: both sides changed the same lines
<<<<<<< HEAD  your version  =======  their version  >>>>>>> branch   -> edit, then git add, git commit

Team flow: short branches -> pull request -> automated tests + review -> merge to main -> deploy.
.gitignore: node_modules/, .env, build output. NEVER commit secrets (if you did: rotate them).
Good commit message: imperative, explains why. Never force-push a shared branch.
```

```figure
type: flow
caption: "Everyday cycle."
items:
  - label: "Branch"
    note: "Work apart from main."
    icon: code
  - label: "Commit"
    note: "Small snapshots."
    icon: file
  - label: "Pull request"
    note: "Tests and review."
    icon: user
  - label: "Merge"
    note: "Into main, then deploy."
    icon: check
```

```figure
type: layers
caption: "Three areas."
items:
  - label: "Working directory"
    note: "Files you edit."
    icon: file
  - label: "Staging area"
    note: "Chosen for the next commit."
    icon: box
  - label: "Repository"
    note: "Saved history."
    icon: database
```

## Common mistakes

- Committing secrets or large generated files.
- Force-pushing to a shared branch.
- Huge commits with a message such as "changes".

## Try it yourself

Create a branch, make two commits, cause a merge conflict on purpose and resolve it.
