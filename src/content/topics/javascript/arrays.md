---
title: 'Array methods'
summary: 'Array methods like map, filter and reduce let you transform lists of data in a short, clear way, without writing loops by hand.'
resources:
  - type: course
    title: 'Array methods'
    url: https://javascript.info/array-methods
  - type: docs
    title: 'Array (MDN)'
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array
---

## Lists, with superpowers

An array is an ordered list. Instead of writing a loop every time, use a method that says what you want.

```figure
type: flow
caption: "map, filter and reduce, in short."
items:
  - label: "Array in"
    note: "[1, 2, 3, 4]"
    icon: box
  - label: "Method"
    note: "map, filter, reduce..."
    icon: gear
  - label: "Result"
    note: "A new array or one value."
    icon: check
```

```js
const nums = [1, 2, 3, 4, 5];

const doubled = nums.map((n) => n * 2);          // [2, 4, 6, 8, 10]
const even    = nums.filter((n) => n % 2 === 0); // [2, 4]
const total   = nums.reduce((sum, n) => sum + n, 0); // 15
const firstBig = nums.find((n) => n > 3);        // 4
const hasZero  = nums.some((n) => n === 0);      // false
```

```figure
type: compare
caption: "Which method for which job?"
columns:
  - title: "Get a new list"
    items:
      - "map: change each item"
      - "filter: keep some items"
      - "slice: take a part"
  - title: "Get one answer"
    items:
      - "reduce: combine to one value"
      - "find: first match"
      - "some / every: yes or no"
```

These methods do not change the original array. They return a new one.

## Chain them

```js
const users = [
  { name: 'Ana', age: 31 },
  { name: 'Luis', age: 17 },
  { name: 'Eva', age: 24 },
];

const adultNames = users
  .filter((u) => u.age >= 18)
  .map((u) => u.name);

console.log(adultNames);  // ['Ana', 'Eva']
```

## Common mistakes

- Using `map` just to loop. If you do not use the result, use `for...of` or `forEach`.
- Forgetting `return` inside a `{ }` arrow function body.
- Forgetting the starting value in `reduce`.

## Try it yourself

Given prices `[12, 5, 30, 8]`, get only the prices above 10, add 21% tax to each, and calculate the total.
