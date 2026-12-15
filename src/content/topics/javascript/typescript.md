---
title: 'TypeScript'
summary: 'TypeScript is JavaScript with types. It finds mistakes while you write, before the code ever runs.'
resources:
  - type: docs
    title: 'TypeScript documentation'
    url: https://www.typescriptlang.org/docs/
  - type: docs
    title: 'TypeScript in 5 minutes'
    url: https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes.html
---

## JavaScript plus types

You add **types** to variables, parameters and results. The editor then warns you when a value is of the wrong kind.

```ts
function greet(name: string, times: number = 1): string {
  return ('Hello, ' + name + '! ').repeat(times);
}

greet('Ana');        // ok
// greet(42);        // Error: number is not a string

interface User {
  id: number;
  name: string;
  email?: string;    // optional
}

const user: User = { id: 1, name: 'Ana' };

type Status = 'idle' | 'loading' | 'done';
let status: Status = 'idle';
// status = 'broken';  // Error: not an allowed value
```

```figure
type: flow
caption: "From TypeScript to the browser."
items:
  - label: ".ts file"
    note: "You write types."
    icon: file
  - label: "Compiler"
    note: "Checks and removes types."
    icon: gear
  - label: ".js file"
    note: "Plain JavaScript runs."
    icon: browser
```

```figure
type: compare
caption: "Same bug, two worlds."
columns:
  - title: "JavaScript"
    items:
      - "Error appears when running"
      - "A user may see it"
      - "Bug found late"
  - title: "TypeScript"
    items:
      - "Error appears in the editor"
      - "Fixed before release"
      - "Bug found early"
```

## Tips to start

- Let TypeScript infer types where it can. Write them for function inputs and outputs.
- Use `interface` or `type` to describe objects.
- Avoid `any`. It turns the checks off.

## Common mistakes

- Using `any` everywhere to silence errors.
- Thinking types exist at runtime. They are removed when the code is compiled.
- Typing too much. Simple code needs few annotations.

## Try it yourself

Describe a `Product` with id, name and price. Write `totalPrice(products: Product[]): number` and call it with a wrong value to see the error.
