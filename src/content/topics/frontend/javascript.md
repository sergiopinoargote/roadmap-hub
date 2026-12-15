---
title: 'JavaScript'
summary: 'JavaScript is the language that makes web pages react: it stores values, makes decisions and changes the page when users act.'
resources:
  - type: docs
    title: 'JavaScript guide (MDN)'
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript
  - type: course
    title: 'The Modern JavaScript Tutorial'
    url: https://javascript.info/
---

## What JavaScript does

HTML gives structure and CSS gives style. **JavaScript** gives behaviour: a menu that opens, a form that checks your input, a counter that goes up when you click.

```figure
type: layers
caption: "The three languages of the web."
items:
  - label: JavaScript
    note: What happens when you click.
    icon: gear
  - label: CSS
    note: How it looks.
    icon: browser
  - label: HTML
    note: What is on the page.
    icon: file
```

## Variables: boxes with names

```js
const name = 'Ana';       // cannot be reassigned
let score = 0;            // can change later

score = score + 10;
console.log(name, score); // Ana 10
```

Use `const` by default. Use `let` only when the value must change. `console.log` prints to the console (press `F12` to open it).

## Values you will use every day

```js
const age = 30;                 // number
const city = 'Lima';            // string (text)
const isStudent = true;         // boolean (true or false)
const hobbies = ['music', 'football']; // array (a list)
const user = { name: 'Ana', age: 30 }; // object (named values)

console.log(hobbies[0]);   // music
console.log(user.name);    // Ana
```

## Making decisions

```js
const hour = 15;

if (hour < 12) {
  console.log('Good morning');
} else {
  console.log('Good afternoon');
}
```

## Functions: reusable recipes

```figure
type: flow
caption: "A function takes input, does work and gives back a result."
items:
  - label: Input
    note: The values you give it.
    icon: user
  - label: Function
    note: The steps it follows.
    icon: gear
  - label: Output
    note: The value it returns.
    icon: check
```

```js
function add(a, b) {
  return a + b;
}

const total = add(2, 3);
console.log(total); // 5
```

## Loops: repeat without copying

```js
const fruits = ['apple', 'pear', 'plum'];

for (const fruit of fruits) {
  console.log('I like ' + fruit);
}
```

## Common mistakes

- Using `=` when you meant `===` to compare two values.
- Forgetting that arrays start at position `0`.
- Changing a `const` value.
- Misspelling a variable name. JavaScript sees `Name` and `name` as different.

## Try it yourself

Open the browser console with `F12`. Create a `const` with your name and a function `greet(name)` that returns `'Hello, ' + name`. Call it and print the result.
