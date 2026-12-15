---
title: "Stringhe ed espressioni regolari"
summary: 'Le stringhe contengono testo e hanno molti metodi utili. Le espressioni regolari descrivono pattern di testo da cercare o sostituire.'
---

## Lavorare con il testo

Le stringhe sono immutabili: ogni metodo restituisce una **nuova** stringa e lascia intatta l'originale. Usa i backtick per i template con `${ }`.

```js
const text = '  Hello, World!  ';

console.log(text.trim());                 // 'Hello, World!'
console.log(text.toUpperCase());          // '  HELLO, WORLD!  '
console.log(text.includes('World'));      // true
console.log('a-b-c'.split('-'));          // ['a', 'b', 'c']
console.log('ha'.repeat(3));              // 'hahaha'
console.log('abc'.replaceAll('b', 'X'));  // 'aXc'

const name = 'Ana';
console.log(`Hello, ${name}! 2 + 2 = ${2 + 2}`);  // template string
```

## Espressioni regolari (regex)

Una regex descrive un pattern. Si scrive tra barre. Usa `.test()` per una domanda sì o no, e `.match()` o `.replace()` per trovare o cambiare parti.

```js
const email = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
console.log(email.test('ana@example.com'));   // true
console.log(email.test('not-an-email'));      // false

const date = '2026-12-15'.match(/(\d{4})-(\d{2})-(\d{2})/);
console.log(date[1], date[2], date[3]);       // 2026 12 15

console.log('a1b22c333'.replace(/\d+/g, '#')); // 'a#b#c#'
```

```figure
type: layers
caption: "Pezzi comuni delle regex."
items:
  - label: "\\d"
    note: "Una cifra."
    icon: code
  - label: "+"
    note: "Uno o più del precedente."
    icon: gear
  - label: "^ e $"
    note: "Inizio e fine del testo."
    icon: box
  - label: "( )"
    note: "Un gruppo che puoi leggere dopo."
    icon: check
```

```figure
type: compare
caption: "Metodo di stringa o regex?"
columns:
  - title: "Metodo semplice"
    items:
      - "includes, startsWith, replaceAll"
      - "Testo fisso"
      - "Semplice e leggibile"
  - title: "Regex"
    items:
      - "Pattern come cifre o email"
      - "Flessibile"
      - "Più difficile da leggere"
```

## Errori comuni

- Pensare che `trim()` o `replace()` cambino la stringa originale.
- Dimenticare il flag `g`, così `replace` cambia solo la prima corrispondenza.
- Validare email vere con una regex enorme. Tienila semplice e verifica inviando un messaggio.

## Provalo tu stesso

Scrivi una funzione che trasformi `"hello world"` in `"Hello World"`, e un'altra che controlli che una password abbia almeno 8 caratteri e una cifra.
