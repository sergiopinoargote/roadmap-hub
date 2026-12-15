---
title: 'Destructuring and spread'
summary: 'Destructuring pulls values out of objects and arrays into variables in one line. Spread copies or combines them.'
resources:
  - type: course
    title: 'Destructuring'
    url: https://javascript.info/destructuring-assignment
  - type: course
    title: 'Rest and spread'
    url: https://javascript.info/rest-parameters-spread
---

## Take only what you need

Instead of writing `user.name`, `user.age` many times, pull the parts out once.

```figure
type: flow
caption: "Destructuring in one picture."
items:
  - label: "Object or array"
    note: "The source."
    icon: box
  - label: "{ name, age } = user"
    note: "Pick what you want."
    icon: gear
  - label: "Plain variables"
    note: "Ready to use."
    icon: check
```

```js
const user = { name: 'Ana', age: 31, city: 'Lima' };

const { name, age } = user;                 // pick properties
const { city: town = 'Unknown' } = user;    // rename and default

const colors = ['red', 'green', 'blue'];
const [first, second] = colors;             // pick by position
const [, , third] = colors;                 // skip items

console.log(name, age, town, first, third); // Ana 31 Lima red blue
```

## Spread: copy and combine

Three dots `...` spread the contents of an object or array into a new one. It is the standard way to copy without changing the original.

```js
const base = { theme: 'light', size: 14 };
const custom = { ...base, size: 18 };       // copy and override
console.log(custom);                        // { theme: 'light', size: 18 }

const a = [1, 2];
const b = [...a, 3, 4];                     // [1, 2, 3, 4]

function show({ name, age = 18 }) {         // destructure a parameter
  return name + ' is ' + age;
}
console.log(show({ name: 'Eva' }));         // Eva is 18
```

```figure
type: compare
caption: "Same dots, two jobs."
columns:
  - title: "Spread (...x)"
    items:
      - "Expands a value"
      - "In a literal or a call"
      - "[...a, 3]"
  - title: "Rest (...x)"
    items:
      - "Collects the remainder"
      - "In a parameter or pattern"
      - "function f(...args)"
```

## Common mistakes

- Thinking spread makes a deep copy. It copies only the first level.
- Destructuring `null` or `undefined`. It throws an error.
- Forgetting the parentheses when destructuring into already declared variables.

## Try it yourself

Given `const product = { id: 7, name: "Lamp", price: 20 }`, create a copy with a price of 25, and print its name using destructuring.
