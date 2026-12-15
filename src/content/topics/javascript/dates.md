---
title: 'Dates and time'
summary: 'Dates in JavaScript have a few traps: months start at 0 and time zones matter. Learn the safe way to create, compare and show them.'
resources:
  - type: course
    title: 'Date and time'
    url: https://javascript.info/date
  - type: docs
    title: 'Date (MDN)'
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date
---

## Creating and using dates

`new Date()` gives the current moment. Subtracting two dates gives milliseconds between them.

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
caption: "A date goes from storage to screen."
items:
  - label: "Store"
    note: "ISO text, in UTC."
    icon: database
  - label: "Date object"
    note: "Parse and compare."
    icon: code
  - label: "Show"
    note: "Format for the user."
    icon: browser
```

## Show dates for people

Let `Intl` format dates in the reader's language and time zone. You do not need to write the format by hand.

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
caption: "Safe or risky?"
columns:
  - title: "Safe habits"
    items:
      - "Store ISO strings in UTC"
      - "Format with Intl"
      - "Compare with getTime()"
  - title: "Risky habits"
    items:
      - "Parse custom text formats"
      - "Forget months start at 0"
      - "Ignore time zones"
```

## Common mistakes

- Thinking `getMonth()` returns 1 for January. It returns 0.
- Parsing strings like `"12/15/2026"` that browsers read differently.
- Using `setDate` on the same object you still need. Make a copy first.

## Try it yourself

Write a function `daysUntil(dateText)` that returns how many days remain until a date, using ISO text such as `"2027-01-01"`.
