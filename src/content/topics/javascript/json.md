---
title: 'JSON'
summary: 'JSON is a simple text format to store and send data. JavaScript turns objects into JSON text and back with two functions.'
resources:
  - type: course
    title: 'JSON methods'
    url: https://javascript.info/json
  - type: docs
    title: 'JSON (MDN)'
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON
---

## Data as text

Servers and files cannot hold JavaScript objects directly. They use **JSON**: plain text that looks like an object, with double quotes around every key.

```figure
type: flow
caption: "Objects travel as text."
items:
  - label: "Object"
    note: "Lives in your code."
    icon: box
  - label: "JSON.stringify"
    note: "Turns it into text."
    icon: gear
  - label: "Text"
    note: "Saved or sent."
    icon: file
  - label: "JSON.parse"
    note: "Turns it back."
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

## Handle bad input

`JSON.parse` throws an error when the text is not valid JSON. Always protect it when the text comes from outside.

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
caption: "JSON is not exactly JavaScript."
columns:
  - title: "JavaScript object"
    items:
      - "Keys can have no quotes"
      - "Can hold functions and dates"
      - "Single quotes allowed"
  - title: "JSON"
    items:
      - "Keys need double quotes"
      - "Only text, numbers, booleans, null, arrays, objects"
      - "No comments, no trailing commas"
```

## Common mistakes

- Using single quotes inside JSON text.
- Parsing without `try...catch`.
- Expecting dates, functions or `undefined` to survive `stringify`.

## Try it yourself

Save a small list of tasks in `localStorage` as JSON, then read it back and print the number of tasks.
