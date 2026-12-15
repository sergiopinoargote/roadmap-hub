---
title: 'Closures'
summary: 'A closure is a function that remembers the variables from the place where it was created, even after that place has finished.'
resources:
  - type: course
    title: 'Variable scope and closure'
    url: https://javascript.info/closure
  - type: docs
    title: 'Closures (MDN)'
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures
---

## A function with a memory

When you create a function inside another function, the inner one keeps access to the outer one's variables. That memory is called a **closure**.

```figure
type: layers
caption: "The inner function carries its surroundings with it."
items:
  - label: "Outer function"
    note: "Creates count."
    icon: box
  - label: "Inner function"
    note: "Uses count later."
    icon: gear
  - label: "Closure"
    note: "The link between them."
    icon: lock
```

```js
function makeCounter() {
  let count = 0;            // private to this call
  return function () {
    count += 1;
    return count;
  };
}

const a = makeCounter();
const b = makeCounter();

console.log(a(), a(), a());  // 1 2 3
console.log(b());            // 1  (its own count)
```

Each call to `makeCounter` makes a new, separate `count`. Nobody outside can touch it, so it is private.

## Closures make flexible functions

```js
function makeMultiplier(factor) {
  return (n) => n * factor;
}

const double = makeMultiplier(2);
const triple = makeMultiplier(3);

console.log(double(5));  // 10
console.log(triple(5));  // 15
```

```figure
type: flow
caption: "A function factory."
items:
  - label: "makeMultiplier(2)"
    note: "Remembers factor = 2."
    icon: user
  - label: "Returns a function"
    note: "Ready to use later."
    icon: gear
  - label: "double(5)"
    note: "Gives 10."
    icon: check
```

## Common mistakes

- Expecting a closure to copy the value. It keeps the variable, so later changes are seen.
- Creating closures inside big loops and keeping lots of data alive by accident.
- Using `var` in loops with callbacks. Use `let`.

## Try it yourself

Write `makeGreeter(greeting)` that returns a function taking a name and returning `greeting + ", " + name`. Create two greeters and use them.
