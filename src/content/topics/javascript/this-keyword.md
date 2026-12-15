---
title: 'The this keyword'
summary: 'this is the object a function is working on. Its value depends on how the function is called, not where it is written.'
resources:
  - type: course
    title: 'Object methods and this'
    url: https://javascript.info/object-methods
  - type: docs
    title: 'this (MDN)'
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this
---

## Who is calling?

Inside a method, `this` points to the object **before the dot** when you call it. If you call the same function another way, `this` can change.

```js
const user = {
  name: 'Ana',
  hello() {
    return 'Hi, ' + this.name;   // this = user
  },
};

console.log(user.hello());       // 'Hi, Ana'

const fn = user.hello;
// console.log(fn());            // this is lost: not 'Ana' anymore
```

```figure
type: flow
caption: "How `this` gets its value."
items:
  - label: "You call user.hello()"
    note: "The object before the dot."
    icon: user
  - label: "this = user"
    note: "Set at the moment of the call."
    icon: gear
  - label: "this.name"
    note: "Reads Ana."
    icon: check
```

## Fixing a lost this

```js
const user = {
  name: 'Ana',
  hello() { return 'Hi, ' + this.name; },
};

const bound = user.hello.bind(user);
console.log(bound());            // 'Hi, Ana'

const timer = {
  name: 'Timer',
  start() {
    setTimeout(() => {
      console.log(this.name);    // arrow keeps this: 'Timer'
    }, 100);
  },
};
timer.start();
```

```figure
type: compare
caption: "Regular function or arrow function?"
columns:
  - title: "Regular function"
    items:
      - "this depends on the call"
      - "Good for object methods"
      - "Can use bind"
  - title: "Arrow function"
    items:
      - "Keeps this from outside"
      - "Good for callbacks"
      - "No own this"
```

## Common mistakes

- Passing a method as a callback and losing `this`. Use `bind` or an arrow function.
- Using an arrow function as an object method and expecting `this` to be the object.
- Using `this` in a plain function and getting `undefined` in strict mode.

## Try it yourself

Make an object `counter` with `count` and `increase()`. Pass `counter.increase` to `setTimeout`, see it break, then fix it with `bind`.
