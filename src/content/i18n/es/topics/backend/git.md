---
title: "Git y control de versiones"
summary: 'Git registra la historia de tu proyecto. Las ramas te permiten trabajar un cambio con seguridad y los pull requests permiten que otros lo revisen.'
---

## Una máquina del tiempo para el código

Un **commit** es una instantánea con un mensaje. Una **rama** es una línea de trabajo separada. La fusionas de vuelta cuando está lista.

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
caption: "Un flujo de equipo."
items:
  - label: "Rama"
    note: "Empieza desde main."
    icon: code
  - label: "Commits frecuentes"
    note: "Pasos pequeños y claros."
    icon: gear
  - label: "Pull request"
    note: "Otros revisan."
    icon: user
  - label: "Fusión"
    note: "A main."
    icon: check
```

```figure
type: compare
caption: "¿Merge o rebase?"
columns:
  - title: "Merge"
    items:
      - "Conserva la historia como ocurrió"
      - "Añade un commit de fusión"
      - "Seguro para ramas compartidas"
  - title: "Rebase"
    items:
      - "Reaplica tus commits encima"
      - "Historia recta y más limpia"
      - "Nunca en ramas que usan otros"
```

## Errores comunes

- Subir secretos o `node_modules`. Usa `.gitignore`.
- Commits enormes con un mensaje vago como "fix".
- Hacer force-push a una rama compartida.

## Pruébalo tú mismo

Crea un repo, haz una rama, haz dos commits con mensajes claros, fusiónala en main y lee `git log`.
