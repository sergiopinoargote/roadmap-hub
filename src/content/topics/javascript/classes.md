---
title: 'Classes'
summary: 'A class is a template for making many similar objects. It bundles data and the functions that work with it.'
resources:
  - type: course
    title: 'Classes'
    url: https://javascript.info/class
  - type: docs
    title: 'Classes (MDN)'
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes
---

## A template for objects

If you need many users, many dogs or many products, a **class** lets you describe them once and create as many objects as you want with `new`.

```figure
type: flow
caption: "From class to object."
items:
  - label: "class Dog"
    note: "The blueprint."
    icon: file
  - label: "new Dog(\"Rex\")"
    note: "Builds one object."
    icon: gear
  - label: "rex"
    note: "An object with its own data."
    icon: check
```

```js
class Animal {
  constructor(name) {
    this.name = name;
  }

  speak() {
    return this.name + ' makes a sound';
  }
}

class Dog extends Animal {
  speak() {
    return this.name + ' barks';
  }
}

const rex = new Dog('Rex');
console.log(rex.speak());   // 'Rex barks'
```

- `constructor` runs when you use `new`. Set up the data here.
- `extends` makes a class inherit from another.
- `this` is the object being worked on.

## Private fields and static methods

```js
class Counter {
  #value = 0;              // private field

  increment() {
    this.#value += 1;
    return this.#value;
  }

  static from(n) {         // called on the class itself
    const c = new Counter();
    for (let i = 0; i < n; i++) c.increment();
    return c;
  }
}

const c = new Counter();
c.increment();
// c.#value;  // Error: private
```

```figure
type: compare
caption: "Instance or static?"
columns:
  - title: "Instance method"
    items:
      - "Called on an object: rex.speak()"
      - "Uses this"
      - "One per object"
  - title: "Static method"
    items:
      - "Called on the class: Counter.from(3)"
      - "No object needed"
      - "Helpers and factories"
```

## Common mistakes

- Forgetting `new`. The class cannot be called like a normal function.
- Forgetting `super(...)` in the constructor of a child class that has its own constructor.
- Using inheritance everywhere. A plain function or object is often enough.

## Try it yourself

Create a `BankAccount` class with a private balance, `deposit(amount)` and `getBalance()`. Make `deposit` ignore negative numbers.
