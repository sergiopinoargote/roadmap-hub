---
title: "Gestione degli errori"
summary: 'Gli errori capiteranno. try, catch e throw permettono al programma di fallire con eleganza e dire qualcosa di utile all''utente.'
---

## Prendilo, non crollare

Racchiudi il codice rischioso in `try`. Se lancia un errore, JavaScript salta a `catch` e il programma continua.

```js
try {
  const data = JSON.parse('{ not valid json');
  console.log(data);
} catch (error) {
  console.error('Bad JSON:', error.message);
} finally {
  console.log('Always runs');
}
```

```figure
type: flow
caption: "Cosa succede quando viene lanciato un errore."
items:
  - label: "try"
    note: "Viene eseguito il codice rischioso."
    icon: code
  - label: "Errore lanciato"
    note: "Il flusso normale si ferma."
    icon: warning
  - label: "catch"
    note: "Lo gestisci tu."
    icon: check
  - label: "finally"
    note: "La pulizia viene sempre eseguita."
    icon: gear
```

## Lancia i tuoi errori

```js
class ValidationError extends Error {
  constructor(message, field) {
    super(message);
    this.name = 'ValidationError';
    this.field = field;
  }
}

function checkAge(age) {
  if (age < 0) throw new ValidationError('Age cannot be negative', 'age');
  return age;
}

try {
  checkAge(-1);
} catch (e) {
  if (e instanceof ValidationError) console.log(e.field, e.message);
  else throw e;   // not ours: pass it on
}
```

```figure
type: compare
caption: "Fallimento silenzioso o errore chiaro?"
columns:
  - title: "Fallimento silenzioso"
    items:
      - "Restituisce undefined"
      - "Il bug appare lontano"
      - "Difficile da correggere"
  - title: "Errore chiaro"
    items:
      - "Lancia con un messaggio"
      - "Fallisce alla causa"
      - "Facile da sistemare"
```

## Errori comuni

- Un `catch` vuoto che nasconde i problemi. Almeno registra l'errore.
- Lanciare stringhe. Lancia oggetti `Error` per avere la traccia.
- Usare `try...catch` con codice asincrono senza `await`. Non può prenderlo.

## Provalo tu stesso

Scrivi `parseAge(text)` che lanci un errore quando il testo non è un numero tra 0 e 120. Chiamala dentro `try...catch` e mostra un messaggio gentile.
