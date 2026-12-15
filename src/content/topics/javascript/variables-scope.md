---
title: 'Variables and scope'
summary: 'Variables store values. Where you declare one decides where it can be used: that area is called its scope.'
resources:
  - type: course
    title: 'Variables'
    url: https://javascript.info/variables
  - type: course
    title: 'Old var'
    url: https://javascript.info/var
---

## const and let

Use `const` by default. Use `let` only when the variable must be reassigned. Avoid `var`, the old way.

```js
const price = 10;
// price = 12;   // Error: cannot reassign a const

let count = 0;
count = count + 1;

const user = { name: 'Ana' };
user.name = 'Luis';   // allowed: the object inside can change
```

```figure
type: compare
caption: "Choosing a keyword."
columns:
  - title: "const"
    items:
      - "Cannot be reassigned"
      - "Default choice"
      - "The object inside can still change"
  - title: "let"
    items:
      - "Can be reassigned"
      - "For counters and totals"
      - "Scoped to its block"
```

## Scope: where a variable lives

A variable is only visible inside the curly braces `{ }` where you created it, and in the blocks inside them.

```figure
type: layers
caption: "Inner scopes can see outer ones, not the other way round."
items:
  - label: "Global"
    note: "Visible everywhere."
    icon: globe
  - label: "Function"
    note: "Visible inside the function."
    icon: gear
  - label: "Block"
    note: "Visible inside { } only."
    icon: box
```

```js
const greeting = 'Hello';        // global: visible everywhere

function show() {
  const message = 'Hi';          // function scope
  if (true) {
    const inner = 'inside';      // block scope
    console.log(inner, message, greeting);
  }
  // console.log(inner);         // Error: inner does not exist here
}
```

## Common mistakes

- Using a variable outside the block where it was declared.
- Using `let` for everything. Prefer `const`.
- Creating a variable by accident without `const` or `let`.

## Try it yourself

Write a loop `for (let i = 0; i < 3; i++)` and try to print `i` after the loop. Read the error, then explain why it happens.
