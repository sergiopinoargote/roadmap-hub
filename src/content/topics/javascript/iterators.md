---
title: 'Iterators and generators'
summary: 'An iterable is anything you can loop over with for...of. Generators let you produce values one at a time, only when asked.'
resources:
  - type: course
    title: 'Iterables'
    url: https://javascript.info/iterable
  - type: course
    title: 'Generators'
    url: https://javascript.info/generators
---

## Things you can loop over

Arrays, strings, Maps and Sets are **iterable**. `for...of` and the spread `...` work on all of them.

```js
const list = ['a', 'b', 'c'];

for (const item of list) console.log(item);          // a b c
for (const [i, item] of list.entries()) console.log(i, item);

const text = 'hi';
console.log([...text]);                              // ['h', 'i']
```

## Generators: values on demand

A function with `*` and `yield` pauses at each `yield`. It makes the next value only when you ask, so it can even describe an endless list.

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
caption: "How a generator works."
items:
  - label: "next()"
    note: "You ask for a value."
    icon: user
  - label: "Runs to yield"
    note: "Code runs until the next yield."
    icon: gear
  - label: "Pauses"
    note: "Gives the value and waits."
    icon: box
```

```figure
type: compare
caption: "for...of or for...in?"
columns:
  - title: "for...of"
    items:
      - "Values of an iterable"
      - "Arrays, strings, Maps, Sets"
      - "Use this for lists"
  - title: "for...in"
    items:
      - "Property names of an object"
      - "Includes inherited ones"
      - "Rarely needed"
```

## Common mistakes

- Using `for...in` on an array. You get indexes as text.
- Using `for...of` on a plain object. It is not iterable. Use `Object.entries(obj)`.
- Looping over an endless generator without a `break`.

## Try it yourself

Write a generator `evens()` that gives 2, 4, 6... forever. Take the first five values with `next()` or a loop with `break`.
