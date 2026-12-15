---
title: "Git"
summary: 'Git registra la cronologia del tuo codice, permette a un team di lavorare in branch e unire in sicurezza, e di annullare gli errori. È la base di ogni pipeline di rilascio moderna.'
---

## Cronologia e lavoro di squadra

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
caption: "Ciclo quotidiano."
items:
  - label: "Branch"
    note: "Lavora separato da main."
    icon: code
  - label: "Commit"
    note: "Piccoli snapshot."
    icon: file
  - label: "Pull request"
    note: "Test e revisione."
    icon: user
  - label: "Merge"
    note: "In main, poi deploy."
    icon: check
```

```figure
type: layers
caption: "Tre aree."
items:
  - label: "Directory di lavoro"
    note: "File che modifichi."
    icon: file
  - label: "Area di staging"
    note: "Scelti per il prossimo commit."
    icon: box
  - label: "Repository"
    note: "Cronologia salvata."
    icon: database
```

## Errori comuni

- Fare commit di segreti o grandi file generati.
- Fare force-push su un branch condiviso.
- Commit enormi con un messaggio come "modifiche".

## Provalo tu stesso

Crea un branch, fai due commit, causa un conflitto di merge di proposito e risolvilo.
