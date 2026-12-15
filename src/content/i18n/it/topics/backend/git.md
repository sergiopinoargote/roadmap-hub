---
title: "Git e controllo di versione"
summary: 'Git registra la storia del tuo progetto. I branch ti permettono di lavorare a una modifica in sicurezza e le pull request permettono ad altri di rivederla.'
---

## Una macchina del tempo per il codice

Un **commit** è un'istantanea con un messaggio. Un **branch** è una linea di lavoro separata. Lo unisci di nuovo quando è pronto.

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
caption: "Un flusso di squadra."
items:
  - label: "Branch"
    note: "Parti da main."
    icon: code
  - label: "Commit frequenti"
    note: "Passi piccoli e chiari."
    icon: gear
  - label: "Pull request"
    note: "Altri rivedono."
    icon: user
  - label: "Merge"
    note: "In main."
    icon: check
```

```figure
type: compare
caption: "Merge o rebase?"
columns:
  - title: "Merge"
    items:
      - "Conserva la storia com'è avvenuta"
      - "Aggiunge un commit di merge"
      - "Sicuro per i branch condivisi"
  - title: "Rebase"
    items:
      - "Riapplica i tuoi commit sopra"
      - "Storia lineare più pulita"
      - "Mai su branch usati da altri"
```

## Errori comuni

- Committare segreti o `node_modules`. Usa `.gitignore`.
- Commit enormi con un messaggio vago come "fix".
- Fare force-push su un branch condiviso.

## Provalo tu stesso

Crea un repo, fai un branch, fai due commit con messaggi chiari, uniscilo in main e leggi `git log`.
