---
title: "Git e controllo di versione"
summary: 'Git salva istantanee del tuo progetto così puoi tornare indietro, provare idee in sicurezza e lavorare con altre persone.'
---

## Un pulsante di salvataggio per tutto il progetto

Git ricorda ogni versione dei tuoi file. Se rompi qualcosa, puoi tornare indietro. Se vuoi provare un'idea, puoi farlo su una linea di lavoro separata e tenerla solo se funziona.

```figure
type: flow
caption: "Il ciclo quotidiano di Git."
items:
  - label: Modifica i file
    note: Lavora come al solito.
    icon: code
  - label: git add
    note: Scegli cosa salvare.
    icon: box
  - label: git commit
    note: Salva un'istantanea con un messaggio.
    icon: check
  - label: git push
    note: Mandala su GitHub.
    icon: cloud
```

## Inizia un progetto

```bash
git init                  # trasforma questa cartella in un progetto Git
git status                # cosa è cambiato?
git add index.html        # scegli un file (o "git add ." per tutti)
git commit -m "Aggiunge la home page"
```

Un **commit** è un'istantanea con un breve messaggio. Scrivi messaggi che dicano cosa è cambiato, come `Aggiunge il modulo di contatto`.

## Guarda la tua cronologia

```bash
git log --oneline
```

```text
a1b2c3d Aggiunge il modulo di contatto
9f8e7d6 Aggiunge la home page
```

## Branch: prova idee in sicurezza

```figure
type: layers
caption: "Un branch è una linea di lavoro separata."
items:
  - label: main
    note: La versione stabile.
    icon: check
  - label: branch della funzione
    note: Qui vive il tuo esperimento.
    icon: gear
  - label: merge
    note: Riportalo indietro quando funziona.
    icon: box
```

```bash
git switch -c new-menu    # crea e passa a un nuovo branch
# ... modifica e fai commit ...
git switch main           # torna su main
git merge new-menu        # porta dentro il lavoro
```

## Lavora con GitHub

```bash
git remote add origin https://github.com/you/my-project.git
git push -u origin main   # primo invio
git pull                  # prendi le modifiche degli altri
```

GitHub conserva una copia online del tuo progetto. È il tuo backup e il posto dove condividere il lavoro.

## Annullare le cose

```bash
git restore index.html    # scarta le modifiche non ancora salvate
git revert a1b2c3d        # crea un nuovo commit che annulla uno vecchio
```

## Errori comuni

- Fare commit enormi con modifiche non collegate. Fai commit piccoli e frequenti.
- Salvare segreti come password o chiavi API. Usa un file `.gitignore` per file come `.env`.
- Dimenticare di fare `git pull` prima di iniziare a lavorare.

## Provalo tu stesso

Crea una cartella, esegui `git init`, aggiungi un file, fai commit, cambia il file, fai commit di nuovo e leggi `git log --oneline`.
