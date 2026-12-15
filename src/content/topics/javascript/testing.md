---
title: 'Testing'
summary: 'A test is code that checks your code. Good tests catch bugs early and let you change things without fear.'
resources:
  - type: docs
    title: 'Vitest guide'
    url: https://vitest.dev/guide/
  - type: docs
    title: 'Playwright'
    url: https://playwright.dev/docs/intro
---

## Code that checks code

A test calls your function with an input and compares the result with what you expect. If they differ, the test fails and tells you.

```js
// sum.js
export function sum(a, b) {
  return a + b;
}

// sum.test.js
import { describe, it, expect } from 'vitest';
import { sum } from './sum.js';

describe('sum', () => {
  it('adds two numbers', () => {
    expect(sum(2, 3)).toBe(5);
  });

  it('works with negatives', () => {
    expect(sum(-1, 1)).toBe(0);
  });
});
```

```figure
type: flow
caption: "The test cycle."
items:
  - label: "Write a test"
    note: "Say what should happen."
    icon: code
  - label: "Run it"
    note: "It fails first."
    icon: terminal
  - label: "Write the code"
    note: "Make it pass."
    icon: gear
  - label: "Refactor"
    note: "Improve, still green."
    icon: check
```

```figure
type: layers
caption: "How much to test of each kind."
items:
  - label: "Few end-to-end"
    note: "Whole app, like a user."
    icon: browser
  - label: "Some integration"
    note: "Parts working together."
    icon: box
  - label: "Many unit"
    note: "One function at a time."
    icon: code
```

## What makes a good test

- It tests one behavior and its name says which.
- It uses real inputs and checks the result, not how it is done inside.
- It is fast, so you run it often.

## Common mistakes

- Testing only the happy path. Add empty, negative and wrong inputs.
- Tests that depend on each other or on the current date.
- Copying the code into the test, so it can never fail.

## Try it yourself

Write a function `isPalindrome(text)` with three tests: a palindrome, a normal word, and an empty string.
