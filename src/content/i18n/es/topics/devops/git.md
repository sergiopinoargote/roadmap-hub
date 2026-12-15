---
title: "Git"
summary: 'Git registra el historial de tu código, permite a un equipo trabajar en ramas y fusionar con seguridad, y deshacer errores. Es la base de todo pipeline de entrega moderno.'
---

## Historial y trabajo en equipo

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
caption: "Ciclo diario."
items:
  - label: "Rama"
    note: "Trabaja aparte de main."
    icon: code
  - label: "Commit"
    note: "Instantáneas pequeñas."
    icon: file
  - label: "Pull request"
    note: "Pruebas y revisión."
    icon: user
  - label: "Fusión"
    note: "A main, luego despliegue."
    icon: check
```

```figure
type: layers
caption: "Tres áreas."
items:
  - label: "Directorio de trabajo"
    note: "Archivos que editas."
    icon: file
  - label: "Área de staging"
    note: "Elegidos para el próximo commit."
    icon: box
  - label: "Repositorio"
    note: "Historial guardado."
    icon: database
```

## Errores comunes

- Hacer commit de secretos o archivos generados grandes.
- Hacer force-push a una rama compartida.
- Commits enormes con un mensaje como "cambios".

## Pruébalo tú mismo

Crea una rama, haz dos commits, provoca un conflicto de fusión a propósito y resuélvelo.
