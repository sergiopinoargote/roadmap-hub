---
title: 'Map and Set'
summary: 'Map stores key-value pairs with any kind of key. Set stores unique values. Both are built for fast lookups.'
resources:
  - type: course
    title: 'Map and Set'
    url: https://javascript.info/map-set
  - type: docs
    title: 'Map (MDN)'
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map
---

## Two handy collections

Plain objects and arrays do many jobs, but `Map` and `Set` do two jobs better: lookup by key, and unique values.

```figure
type: compare
caption: "Map and Set."
columns:
  - title: "Map"
    items:
      - "Key and value pairs"
      - "Keys can be any type"
      - "Remembers insertion order"
  - title: "Set"
    items:
      - "Only values"
      - "Each value appears once"
      - "Fast has() check"
```

```js
const ages = new Map();
ages.set('Ana', 31);
ages.set('Luis', 17);

console.log(ages.get('Ana'));   // 31
console.log(ages.has('Eva'));   // false
console.log(ages.size);         // 2

for (const [name, age] of ages) {
  console.log(name, age);
}
```

## Remove duplicates in one line

```js
const tags = ['js', 'css', 'js', 'html', 'css'];
const unique = [...new Set(tags)];
console.log(unique);            // ['js', 'css', 'html']

const seen = new Set();
seen.add(1).add(2).add(1);
console.log(seen.size);         // 2
console.log(seen.has(2));       // true
```

```figure
type: flow
caption: "Deduplicating a list."
items:
  - label: "Array with repeats"
    note: "js, css, js, css"
    icon: box
  - label: "new Set(array)"
    note: "Keeps only unique values."
    icon: gear
  - label: "[...set]"
    note: "Back to an array."
    icon: check
```

## Common mistakes

- Using `map[key]` on a Map. Use `get` and `set`.
- Using an object as a key in a plain object. It becomes the text `[object Object]`.
- Using `.length` on a Map or Set. Use `.size`.

## Try it yourself

Count how many times each word appears in `"to be or not to be"` using a `Map`.
