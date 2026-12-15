---
title: 'Functions'
summary: 'A function is a named, reusable block of code. It takes inputs (parameters), does work and can give back a result.'
resources:
  - type: course
    title: 'Function basics'
    url: https://javascript.info/function-basics
  - type: course
    title: 'Arrow functions'
    url: https://javascript.info/arrow-functions-basics
---

## A recipe you can reuse

```figure
type: flow
caption: "A function turns inputs into an output."
items:
  - label: "Parameters"
    note: "The values you pass in."
    icon: user
  - label: "Body"
    note: "The steps it runs."
    icon: gear
  - label: "Return value"
    note: "The result you get back."
    icon: check
```

You can write a function in three common ways. They all work the same for simple cases.

```js
function add(a, b) {
  return a + b;
}

const multiply = function (a, b) {
  return a * b;
};

const square = (n) => n * n;       // arrow function

console.log(add(2, 3), multiply(2, 3), square(4));  // 5 6 16
```

The arrow function `(n) => n * n` is short and popular for small jobs and callbacks.

## Default values and rest parameters

```js
function greet(name = 'friend') {
  return 'Hello, ' + name;
}

console.log(greet());        // Hello, friend
console.log(greet('Ana'));   // Hello, Ana

function sumAll(...numbers) {
  let total = 0;
  for (const n of numbers) total += n;
  return total;
}
console.log(sumAll(1, 2, 3, 4));  // 10
```

## One job per function

```figure
type: compare
caption: "Small functions are easier to use."
columns:
  - title: "One big function"
    items:
      - "Does many things"
      - "Hard to test"
      - "Hard to name"
  - title: "Small functions"
    items:
      - "One clear job"
      - "Easy to test"
      - "Easy to reuse"
```

## Common mistakes

- Forgetting `return`. The function then gives back `undefined`.
- Writing `greet` when you mean `greet()`. Without parentheses you do not call it.
- Changing outside variables inside a function. Prefer returning a value.

## Try it yourself

Write a function `isAdult(age)` that returns `true` when age is 18 or more. Then rewrite it as an arrow function.
