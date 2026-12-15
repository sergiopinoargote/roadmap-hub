---
title: "JSON"
summary: 'JSON è un semplice formato di testo per salvare e inviare dati. JavaScript trasforma gli oggetti in testo JSON e viceversa con due funzioni.'
---

## Dati come testo

I server e i file non possono contenere direttamente oggetti JavaScript. Usano **JSON**: testo semplice che sembra un oggetto, con doppie virgolette su ogni chiave.

```figure
type: flow
caption: "Gli oggetti viaggiano come testo."
items:
  - label: "Oggetto"
    note: "Vive nel tuo codice."
    icon: box
  - label: "JSON.stringify"
    note: "Lo trasforma in testo."
    icon: gear
  - label: "Testo"
    note: "Salvato o inviato."
    icon: file
  - label: "JSON.parse"
    note: "Lo riporta indietro."
    icon: check
```

```js
const user = { name: 'Ana', age: 31, tags: ['dev', 'it'] };

const text = JSON.stringify(user);
console.log(text);   // '{"name":"Ana","age":31,"tags":["dev","it"]}'

const back = JSON.parse(text);
console.log(back.name);   // 'Ana'

console.log(JSON.stringify(user, null, 2));  // pretty, 2 spaces
```

## Gestisci input errati

`JSON.parse` lancia un errore quando il testo non è JSON valido. Proteggilo sempre quando il testo arriva dall'esterno.

```js
function safeParse(text, fallback = null) {
  try {
    return JSON.parse(text);
  } catch {
    return fallback;
  }
}

console.log(safeParse('{"ok": true}'));   // { ok: true }
console.log(safeParse('oops', {}));       // {}

const copy = JSON.parse(JSON.stringify({ a: 1, d: new Date() }));
console.log(typeof copy.d);   // 'string' (dates become text)
```

```figure
type: compare
caption: "JSON non è esattamente JavaScript."
columns:
  - title: "Oggetto JavaScript"
    items:
      - "Le chiavi possono non avere virgolette"
      - "Può contenere funzioni e date"
      - "Virgolette singole ammesse"
  - title: "JSON"
    items:
      - "Le chiavi richiedono doppie virgolette"
      - "Solo testo, numeri, booleani, null, array e oggetti"
      - "Niente commenti né virgole finali"
```

## Errori comuni

- Usare virgolette singole dentro il testo JSON.
- Fare parse senza `try...catch`.
- Aspettarsi che date, funzioni o `undefined` sopravvivano a `stringify`.

## Provalo tu stesso

Salva una piccola lista di attività in `localStorage` come JSON, rileggila e stampa il numero di attività.
