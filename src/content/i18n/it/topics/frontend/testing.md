---
title: "Test"
summary: 'I test sono piccoli programmi che controllano che il tuo codice funzioni. Trovano i bug presto e ti lasciano cambiare il codice senza paura.'
---

## Lascia che il computer controlli il tuo lavoro

Senza test, controlli il tuo sito cliccando dappertutto dopo ogni modifica. È lento e dimentichi delle cose. Un **test** è un pezzo di codice che esegue il tuo codice e controlla il risultato per te.

```figure
type: layers
caption: "Tre livelli di test."
items:
  - label: End to end
    note: Un browser robot percorre tutto il sito.
    icon: browser
  - label: Di integrazione
    note: Più pezzi che lavorano insieme.
    icon: box
  - label: Unitari
    note: Una piccola funzione. Veloci e numerosi.
    icon: code
```

La maggior parte dei test dovrebbe essere di tipo **unitario** e piccola. Pochi test end to end coprono i percorsi più importanti.

## Il tuo primo test unitario

Codice da provare:

```js
// sum.js
export function sum(a, b) {
  return a + b;
}
```

Il test, con **Vitest**:

```js
// sum.test.js
import { describe, it, expect } from 'vitest';
import { sum } from './sum.js';

describe('sum', () => {
  it('somma due numeri', () => {
    expect(sum(2, 3)).toBe(5);
  });

  it('funziona con i numeri negativi', () => {
    expect(sum(-1, -1)).toBe(-2);
  });
});
```

Eseguilo:

```bash
npm install -D vitest
npx vitest
```

Un risultato verde significa che ogni `expect` era vero.

## La forma di ogni test

```figure
type: flow
caption: "Preparare, agire, verificare."
items:
  - label: Preparare
    note: Prepara i dati.
    icon: box
  - label: Agire
    note: Chiama il tuo codice.
    icon: gear
  - label: Verificare
    note: Controlla il risultato.
    icon: check
```

## Prova qualcosa di reale

```js
export function isValidEmail(text) {
  return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(text);
}
```

```js
it('accetta un\'email normale', () => {
  expect(isValidEmail('ana@example.com')).toBe(true);
});

it('rifiuta un testo senza @', () => {
  expect(isValidEmail('ana.example.com')).toBe(false);
});

it('rifiuta una stringa vuota', () => {
  expect(isValidEmail('')).toBe(false);
});
```

Prova il caso normale e poi i casi limite: vuoto, molto lungo, tipo sbagliato.

## Buoni test

```figure
type: compare
caption: "Cosa rende utile un test."
columns:
  - title: Test debole
    items:
      - Prova come è scritto il codice
      - Si rompe a ogni piccola modifica
      - Il nome dice "test1"
  - title: Test forte
    items:
      - Prova cosa fa il codice
      - Fallisce solo quando si rompe il comportamento
      - Il nome descrive il comportamento
```

## Errori comuni

- Non scrivere test per le parti difficili.
- Test che dipendono l'uno dall'altro o dalla data attuale.
- Non vedere mai fallire un test, e così non sapere se può trovare un bug. Rompi il codice di proposito una volta per verificarlo.

## Provalo tu stesso

Scrivi una funzione `capitalize(word)` e tre test: una parola normale, una stringa vuota e una parola già con la maiuscola iniziale.
