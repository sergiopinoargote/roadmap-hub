---
title: 'Objects and prototypes'
summary: 'Objects group related values and actions under names. Every object can also inherit from another one through its prototype.'
resources:
  - type: course
    title: 'Objects'
    url: https://javascript.info/object
  - type: course
    title: 'Prototypes'
    url: https://javascript.info/prototypes
---

## Named values together

An object stores **properties**: names with values. It is the best way to describe one thing, such as a user or a product.

```js
const user = {
  name: 'Ana',
  age: 31,
  greet() {
    return 'Hi, I am ' + this.name;
  },
};

console.log(user.name);       // 'Ana'
console.log(user['age']);     // 31
user.city = 'Lima';           // add a property
delete user.age;              // remove one
console.log(Object.keys(user));    // ['name', 'greet', 'city']
```

## Prototypes: objects inheriting from objects

If you ask an object for something it does not have, JavaScript looks in its **prototype**, then in that one's prototype, and so on. This chain is how methods like `.toString()` are shared.

```figure
type: layers
caption: "The prototype chain, from specific to general."
items:
  - label: "dog"
    note: "Has bark."
    icon: box
  - label: "animal"
    note: "Has eat."
    icon: box
  - label: "Object.prototype"
    note: "Has toString and more."
    icon: globe
```

```js
const animal = {
  eat() { return 'eating'; },
};

const dog = Object.create(animal);
dog.bark = () => 'woof';

console.log(dog.bark());  // 'woof'
console.log(dog.eat());   // 'eating' (found on the prototype)
```

```figure
type: compare
caption: "Two ways to read a property."
columns:
  - title: "Dot notation"
    items:
      - "user.name"
      - "Name is fixed in the code"
      - "Most common"
  - title: "Bracket notation"
    items:
      - "user[\"name\"]"
      - "Name can be a variable"
      - "Needed for odd names"
```

## Common mistakes

- Comparing objects with `===`. Two objects with the same content are not equal.
- Reading a property of `undefined`. Use `user?.address?.city` to be safe.
- Using an arrow function as a method and then using `this` inside it.

## Try it yourself

Create a `book` object with title, author and a method `describe()` that returns a sentence. Add a new property after creating it.
