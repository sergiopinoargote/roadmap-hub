---
title: "L'event loop"
summary: 'JavaScript fa una cosa alla volta. L''event loop decide cosa viene eseguito dopo, così i lavori in attesa non bloccano mai la pagina.'
---

## Un lavoratore, una coda

JavaScript ha un solo thread principale. I lavori lenti, come timer e richieste di rete, vengono affidati al browser. Quando finiscono, i loro callback aspettano in una coda finché il thread principale è libero.

```figure
type: flow
caption: "Come viene eseguito il callback di un timer."
items:
  - label: "Call stack"
    note: "Esegue il tuo codice ora."
    icon: gear
  - label: "Browser"
    note: "Aspetta il timer."
    icon: browser
  - label: "Coda"
    note: "Tiene il callback terminato."
    icon: box
  - label: "Event loop"
    note: "Lo sposta sullo stack quando è libero."
    icon: check
```

```js
console.log('1: start');

setTimeout(() => console.log('4: timeout'), 0);

Promise.resolve().then(() => console.log('3: promise'));

console.log('2: end');

// Output order: 1, 2, 3, 4
```

I callback delle promise (microtask) vengono prima di quelli dei timer (macrotask). Per questo "promise" viene stampato prima di "timeout" anche con ritardo 0.

```figure
type: compare
caption: "Quale va per primo?"
columns:
  - title: "Microtask"
    items:
      - ".then delle promise"
      - "Continuazione di await"
      - "Eseguiti subito dopo il codice corrente"
  - title: "Macrotask"
    items:
      - "setTimeout, setInterval"
      - "Eventi come click"
      - "Eseguiti dopo i microtask"
```

## Non bloccare mai il ciclo

Un lungo ciclo `for` con milioni di passi tiene occupato lo stack, e clic e animazioni si bloccano. Dividi il lavoro pesante in parti più piccole o spostalo in un Web Worker.

## Errori comuni

- Credere che `setTimeout(fn, 0)` venga eseguito subito. Viene eseguito dopo il codice corrente.
- Fare calcoli pesanti sul thread principale.
- Aspettarsi che il codice dopo una chiamata asincrona la aspetti senza `await`.

## Provalo tu stesso

Senza eseguirlo, prevedi l'ordine di stampa di uno script con due `console.log`, un `setTimeout` e una promise. Poi eseguilo e confronta.
