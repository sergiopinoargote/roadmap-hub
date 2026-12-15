---
title: Flusso di lavoro con Git
summary: Mantieni la cronologia leggibile e la collaborazione serena con poche semplici abitudini.
---

Git è un registro di come un progetto è cambiato e perché. Una cronologia pulita rende più facile trovare i bug e leggere le revisioni.

## Lavora su branch

Tieni `main` sempre funzionante. Inizia ogni modifica su un branch di breve durata con un nome chiaro, come `fix-login-redirect`, e riuniscilo tramite una pull request.

## Fai commit piccoli e significativi

Ogni commit dovrebbe fare una sola cosa e lasciare il progetto funzionante. Scrivi il messaggio in modo che qualcuno capisca la modifica senza leggere il diff.

```text
Bene: Fix redirect loop after login when the session expires
Male: stuff
```

## Fai pull prima di push

Aggiorna spesso il tuo branch da `main`. Merge piccoli e frequenti causano molti meno conflitti di un unico enorme merge alla fine.

## Rivedi prima il diff da solo

Prima di aprire una pull request, leggi le tue modifiche con `git diff`. Troverai codice di debug, file sperduti e modifiche incomplete.

## Non committare mai

- Password, token e file `.env`. Aggiungili a `.gitignore` fin dal primo giorno.
- Output di build e `node_modules`.
- Grandi file binari che non hanno bisogno di versionamento.

## Annulla in sicurezza

Usa `git revert` per annullare un commit già condiviso, perché aggiunge un nuovo commit invece di riscrivere la cronologia. Riscrivi la cronologia, con rebase o `--force-with-lease`, solo su branch che nessun altro usa.

## Mantieni piccole le pull request

Una modifica che si può rivedere in 15 minuti viene rivista bene. Dividi il lavoro grande in passi che si possano unire uno alla volta.
