---
title: "Iteratori e generatori"
summary: 'Un iterabile è tutto ciò che puoi scorrere con for...of. I generatori producono valori uno alla volta, solo quando richiesti.'
---

## Cose che puoi scorrere

Array, stringhe, Map e Set sono **iterabili**. `for...of` e lo spread `...` funzionano su tutti.

```js
const list = ['a', 'b', 'c'];

for (const item of list) console.log(item);          // a b c
for (const [i, item] of list.entries()) console.log(i, item);

const text = 'hi';
console.log([...text]);                              // ['h', 'i']
```

## Generatori: valori su richiesta

Una funzione con `*` e `yield` si ferma a ogni `yield`. Crea il valore successivo solo quando lo chiedi, quindi può persino descrivere un elenco infinito.

```js
function* countTo(max) {
  for (let i = 1; i <= max; i++) {
    yield i;               // pause here and give a value
  }
}

for (const n of countTo(3)) console.log(n);   // 1 2 3

const gen = countTo(2);
console.log(gen.next());   // { value: 1, done: false }
console.log(gen.next());   // { value: 2, done: false }
console.log(gen.next());   // { value: undefined, done: true }
```

```figure
type: flow
caption: "Come funziona un generatore."
items:
  - label: "next()"
    note: "Chiedi un valore."
    icon: user
  - label: "Corre fino a yield"
    note: "Il codice corre fino al prossimo yield."
    icon: gear
  - label: "Si ferma"
    note: "Dà il valore e aspetta."
    icon: box
```

```figure
type: compare
caption: "for...of o for...in?"
columns:
  - title: "for...of"
    items:
      - "Valori di un iterabile"
      - "Array, stringhe, Map, Set"
      - "Usalo per gli elenchi"
  - title: "for...in"
    items:
      - "Nomi delle proprietà di un oggetto"
      - "Include quelle ereditate"
      - "Raramente necessario"
```

## Errori comuni

- Usare `for...in` su un array. Ottieni gli indici come testo.
- Usare `for...of` su un oggetto semplice. Non è iterabile. Usa `Object.entries(obj)`.
- Scorrere un generatore infinito senza un `break`.

## Provalo tu stesso

Scrivi un generatore `evens()` che dia 2, 4, 6... all'infinito. Prendi i primi cinque valori con `next()` o con un ciclo con `break`.
