---
title: "Date e ore"
summary: 'Le date in JavaScript hanno qualche trappola: i mesi partono da 0 e i fusi orari contano. Impara il modo sicuro per crearle, confrontarle e mostrarle.'
---

## Creare e usare le date

`new Date()` dà il momento attuale. Sottrarre due date dà i millisecondi tra di esse.

```js
const now = new Date();
const birthday = new Date('2000-05-17T00:00:00Z');   // ISO string

console.log(now.getFullYear());        // e.g. 2026
console.log(now.getMonth());           // 0 to 11 (0 = January!)
console.log(birthday.toISOString());   // '2000-05-17T00:00:00.000Z'

const tomorrow = new Date(now);
tomorrow.setDate(now.getDate() + 1);

const diffMs = tomorrow - now;
console.log(diffMs / (1000 * 60 * 60 * 24)); // about 1 (days)
```

```figure
type: flow
caption: "Una data va dall'archivio allo schermo."
items:
  - label: "Salvare"
    note: "Testo ISO, in UTC."
    icon: database
  - label: "Oggetto Date"
    note: "Analizzare e confrontare."
    icon: code
  - label: "Mostrare"
    note: "Formattare per l'utente."
    icon: browser
```

## Mostra le date alle persone

Lascia che `Intl` formatti le date nella lingua e nel fuso orario del lettore. Non serve scrivere il formato a mano.

```js
const date = new Date('2026-12-15T10:30:00Z');

console.log(date.toLocaleDateString('es-ES'));   // 15/12/2026
console.log(date.toLocaleDateString('en-US'));   // 12/15/2026

const fmt = new Intl.DateTimeFormat('it-IT', {
  dateStyle: 'full',
  timeZone: 'Europe/Rome',
});
console.log(fmt.format(date));   // martedì 15 dicembre 2026
```

```figure
type: compare
caption: "Sicuro o rischioso?"
columns:
  - title: "Abitudini sicure"
    items:
      - "Salvare testo ISO in UTC"
      - "Formattare con Intl"
      - "Confrontare con getTime()"
  - title: "Abitudini rischiose"
    items:
      - "Analizzare formati di testo propri"
      - "Dimenticare che i mesi partono da 0"
      - "Ignorare i fusi orari"
```

## Errori comuni

- Pensare che `getMonth()` restituisca 1 per gennaio. Restituisce 0.
- Analizzare testi come `"12/15/2026"` che i browser leggono in modo diverso.
- Usare `setDate` sullo stesso oggetto che ti serve ancora. Fai prima una copia.

## Provalo tu stesso

Scrivi una funzione `daysUntil(dateText)` che restituisca quanti giorni mancano a una data, usando testo ISO come `"2027-01-01"`.
