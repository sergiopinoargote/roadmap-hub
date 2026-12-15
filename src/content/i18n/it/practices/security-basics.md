---
title: Nozioni di base sulla sicurezza
summary: Le abitudini che prevengono la maggior parte delle vulnerabilità web comuni.
---

La maggior parte delle violazioni nasce da un piccolo insieme di errori ben noti. Acquisisci queste abitudini presto e ne eviterai la maggior parte.

## Non fidarti mai dell'input

Tutto ciò che arriva dal browser può essere falsificato: campi dei moduli, header, cookie e URL. Valida sul server tipo, lunghezza e valori consentiti, anche se lo ha già fatto il browser.

## Previeni l'injection

Costruisci le query del database con parametri, mai incollando stringhe.

```js
// Fai così
db.query('SELECT * FROM users WHERE email = $1', [email]);

// Non fare così
db.query(`SELECT * FROM users WHERE email = '${email}'`);
```

## Previeni il cross-site scripting

Fai l'escape dei contenuti dell'utente prima di inserirli in una pagina. I framework lo fanno per impostazione predefinita, quindi evita le scorciatoie come `innerHTML` o `dangerouslySetInnerHTML` con dati non attendibili. Aggiungi un header Content-Security-Policy come secondo livello.

## Gestisci correttamente password e sessioni

- Salva le password solo come hash prodotti con un algoritmo lento come Argon2 o bcrypt.
- Usa HTTPS ovunque e contrassegna i cookie di sessione come `Secure`, `HttpOnly` e `SameSite`.
- Offri l'autenticazione a più fattori per tutto ciò che è sensibile.

## Tieni i segreti fuori dal codice

Chiavi API e password vanno in variabili d'ambiente o in un gestore di segreti. Se una viene mai committata su Git, trattala come trapelata e ruotala, perché eliminare il commit non basta.

## Tieni aggiornate le dipendenze

Attiva gli avvisi automatici di aggiornamento, come Dependabot, e leggi cosa segnalano. Rimuovi i pacchetti che non usi più.

## Dai il minimo accesso che funziona

Dai a ogni servizio e persona solo i permessi di cui ha bisogno. Un account compromesso con accesso ristretto fa danni limitati.
