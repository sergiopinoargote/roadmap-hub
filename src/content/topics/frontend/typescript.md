---
title: 'TypeScript'
summary: 'TypeScript is JavaScript with types. It catches many mistakes while you write code, before the page ever runs.'
resources:
  - type: docs
    title: 'TypeScript documentation'
    url: https://www.typescriptlang.org/docs/
  - type: course
    title: 'TypeScript for JavaScript programmers'
    url: https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes.html
---

## JavaScript that checks itself

TypeScript is JavaScript plus **types**: labels that say what kind of value something is. Your editor then warns you about mistakes right away, such as using a number where text is needed.

```figure
type: flow
caption: "TypeScript is checked and then becomes JavaScript."
items:
  - label: You write TypeScript
    note: A .ts file with types.
    icon: code
  - label: The compiler checks it
    note: Finds mistakes early.
    icon: check
  - label: It outputs JavaScript
    note: Types are removed.
    icon: file
  - label: Browser runs it
    note: Browsers only know JavaScript.
    icon: browser
```

## Add types to variables and functions

```ts
let name: string = 'Ana';
let age: number = 30;
let isStudent: boolean = true;
let hobbies: string[] = ['music', 'football'];

function add(a: number, b: number): number {
  return a + b;
}

add(2, 3);      // fine
add(2, '3');    // error: '3' is not a number
```

The error appears in your editor while you type. In plain JavaScript, `2 + '3'` would silently give `'23'`.

## Describe the shape of an object

```ts
interface User {
  id: number;
  name: string;
  email?: string;   // the ? means optional
}

function greet(user: User): string {
  return 'Hello, ' + user.name;
}

greet({ id: 1, name: 'Ana' });          // fine
greet({ id: 2 });                       // error: name is missing
```

## Let TypeScript guess

```ts
const count = 10;            // TypeScript knows this is a number
const names = ['Ana', 'Luis']; // string[]
```

You do not need to write a type everywhere. Add types to function parameters and to data that comes from outside.

## A value that can be one of several things

```ts
type Status = 'loading' | 'success' | 'error';

function show(status: Status) {
  if (status === 'loading') return 'Please wait';
  if (status === 'success') return 'Done';
  return 'Something went wrong';
}

show('success');   // fine
show('finished');  // error: not one of the three
```

```figure
type: compare
caption: "What types give you."
columns:
  - title: Plain JavaScript
    items:
      - Mistakes show up when running
      - Typos in property names pass
      - Less help from the editor
  - title: TypeScript
    items:
      - Mistakes show up while typing
      - Typos are caught
      - Great autocomplete
```

## Start using it

```bash
npm install -D typescript
npx tsc --init      # creates tsconfig.json
npx tsc             # checks and compiles your files
```

Tools like Vite run TypeScript for you with no extra setup.

## Common mistakes

- Using `any` everywhere. It turns the checking off.
- Thinking types exist at runtime. They are removed, so they cannot check data from a server by themselves.
- Fighting the compiler instead of reading its message. The error usually points to a real problem.

## Try it yourself

Create an `interface Product` with `name`, `price` and an optional `description`, and a function `formatPrice(product: Product)` that returns a text like `"Book: 12.5 EUR"`. Try passing a wrong object and read the error.
