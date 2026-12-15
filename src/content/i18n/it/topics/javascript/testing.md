---
title: "Test"
summary: 'Un test è codice che controlla il tuo codice. Buoni test trovano i bug presto e ti permettono di cambiare le cose senza paura.'
---

## Codice che controlla codice

Un test chiama la tua funzione con un input e confronta il risultato con quello che ti aspetti. Se differiscono, il test fallisce e te lo dice.

```js
// sum.js
export function sum(a, b) {
  return a + b;
}

// sum.test.js
import { describe, it, expect } from 'vitest';
import { sum } from './sum.js';

describe('sum', () => {
  it('adds two numbers', () => {
    expect(sum(2, 3)).toBe(5);
  });

  it('works with negatives', () => {
    expect(sum(-1, 1)).toBe(0);
  });
});
```

```figure
type: flow
caption: "Il ciclo dei test."
items:
  - label: "Scrivi un test"
    note: "Di' cosa dovrebbe succedere."
    icon: code
  - label: "Eseguilo"
    note: "Fallisce prima."
    icon: terminal
  - label: "Scrivi il codice"
    note: "Fallo passare."
    icon: gear
  - label: "Rifattorizza"
    note: "Migliora, resta verde."
    icon: check
```

```figure
type: layers
caption: "Quanto testare di ogni tipo."
items:
  - label: "Pochi end-to-end"
    note: "L'app intera, come un utente."
    icon: browser
  - label: "Alcuni di integrazione"
    note: "Parti che lavorano insieme."
    icon: box
  - label: "Molti unitari"
    note: "Una funzione alla volta."
    icon: code
```

## Cosa rende buono un test

- Prova un comportamento e il suo nome dice quale.
- Usa input reali e controlla il risultato, non come viene fatto dentro.
- È veloce, così lo esegui spesso.

## Errori comuni

- Testare solo il percorso felice. Aggiungi input vuoti, negativi e sbagliati.
- Test che dipendono l'uno dall'altro o dalla data attuale.
- Copiare il codice nel test, così non può mai fallire.

## Provalo tu stesso

Scrivi una funzione `isPalindrome(text)` con tre test: un palindromo, una parola normale e una stringa vuota.
