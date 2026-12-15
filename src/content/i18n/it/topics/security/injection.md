---
title: "Injection"
summary: 'L''injection avviene quando l''input dell''utente viene trattato come codice: SQL, comandi di shell e altro. La cura è tenere separati dati e comandi.'
---

## I dati devono restare dati

```javascript
// SQL injection
// BAD: user text becomes part of the query
const sql = "SELECT * FROM users WHERE email = '" + email + "' AND pass = '" + pass + "'";
// If email = ' OR 1=1 --   the query becomes:
// SELECT * FROM users WHERE email = '' OR 1=1 --' AND pass = ''   -> logs in as anyone

// GOOD: parameterized query. Data stays data.
const { rows } = await db.query('SELECT * FROM users WHERE email = $1', [email]);

// Command injection
// BAD:  exec('ping ' + host)          // host = "8.8.8.8; rm -rf /"
// GOOD: execFile('ping', ['-c', '1', host])   // arguments are not parsed by a shell
//       and validate host against an allow-list first

// NoSQL injection: validate types
// BAD:  db.users.find({ email: req.body.email })   // body.email = { "$ne": null }
// GOOD: if (typeof req.body.email !== 'string') return res.status(400).end();
```

```figure
type: flow
caption: "Come funziona un'injection."
items:
  - label: "Input dell'attaccante"
    note: "Caratteri speciali."
    icon: user
  - label: "Unito a una query"
    note: "Concatenazione di stringhe."
    icon: warning
  - label: "L'interprete lo esegue"
    note: "Database o shell."
    icon: terminal
  - label: "Dati rubati o cambiati"
    note: "Danno."
    icon: database
```

```figure
type: layers
caption: "Difese."
items:
  - label: "Query parametrizzate"
    note: "Sempre."
    icon: lock
  - label: "Validazione dell'input"
    note: "Tipo, lunghezza, lista consentita."
    icon: check
  - label: "Minimo privilegio"
    note: "L'utente del DB non può tutto."
    icon: gear
  - label: "ORM con cautela"
    note: "Le query grezze restano rischiose."
    icon: code
```

## Errori comuni

- Fare l'escape delle virgolette a mano invece di usare parametri.
- Fidarsi di un ORM e poi scrivere SQL grezzo con stringhe unite.
- Costruire percorsi di file dall'input, il che permette l'attraversamento con `../`.

## Provalo tu stesso

In un'app di pratica (mai una vera), prova un'injection classica su una query vulnerabile e correggila con un parametro.
