---
title: 'Testing'
summary: 'Tests are small programs that check your code works. They catch bugs early and let you change code without fear.'
resources:
  - type: docs
    title: 'Vitest guide'
    url: https://vitest.dev/guide/
  - type: docs
    title: 'Playwright'
    url: https://playwright.dev/docs/intro
---

## Let the computer check your work

Without tests, you check your site by clicking around after every change. That is slow and you forget things. A **test** is a small piece of code that runs your code and checks the result for you.

```figure
type: layers
caption: "Three levels of tests."
items:
  - label: End to end
    note: A robot browser clicks through the whole site.
    icon: browser
  - label: Integration
    note: Several pieces working together.
    icon: box
  - label: Unit
    note: One small function. Fast and many.
    icon: code
```

Most tests should be small **unit tests**. A few end to end tests cover the most important paths.

## Your first unit test

Code to test:

```js
// sum.js
export function sum(a, b) {
  return a + b;
}
```

The test, using **Vitest**:

```js
// sum.test.js
import { describe, it, expect } from 'vitest';
import { sum } from './sum.js';

describe('sum', () => {
  it('adds two numbers', () => {
    expect(sum(2, 3)).toBe(5);
  });

  it('works with negative numbers', () => {
    expect(sum(-1, -1)).toBe(-2);
  });
});
```

Run it:

```bash
npm install -D vitest
npx vitest
```

A green result means every `expect` was true.

## The shape of every test

```figure
type: flow
caption: "Arrange, act, assert."
items:
  - label: Arrange
    note: Prepare the data.
    icon: box
  - label: Act
    note: Call your code.
    icon: gear
  - label: Assert
    note: Check the result.
    icon: check
```

## Test something real

```js
export function isValidEmail(text) {
  return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(text);
}
```

```js
it('accepts a normal email', () => {
  expect(isValidEmail('ana@example.com')).toBe(true);
});

it('rejects text without @', () => {
  expect(isValidEmail('ana.example.com')).toBe(false);
});

it('rejects an empty string', () => {
  expect(isValidEmail('')).toBe(false);
});
```

Test the normal case, then the edge cases: empty, very long, wrong type.

## Good tests

```figure
type: compare
caption: "What makes a test useful."
columns:
  - title: Weak test
    items:
      - Tests how code is written
      - Breaks on every small change
      - Name says "test1"
  - title: Strong test
    items:
      - Tests what the code does
      - Fails only when behaviour breaks
      - Name describes the behaviour
```

## Common mistakes

- Writing no tests for the tricky parts.
- Tests that depend on each other or on the current date.
- Never seeing a test fail, so you do not know it can catch a bug. Break the code on purpose once to check.

## Try it yourself

Write a function `capitalize(word)` and three tests: a normal word, an empty string and a word that is already capitalised.
