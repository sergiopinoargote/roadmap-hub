---
title: Testing
summary: Write tests that catch real bugs without slowing you down.
order: 6
---

Tests let you change code without fear. The goal isn't a coverage number. It's confidence that the important behaviour still works.

## Test behaviour, not implementation

Check what a function returns or what a user sees, not how it works inside. Tests tied to internals break every time you refactor, even when nothing is wrong.

```js
test('adds tax to the total', () => {
  expect(totalWithTax(100, 0.2)).toBe(120);
});
```

## Mix three kinds of tests

- **Unit tests** check small pieces of logic quickly. Write many.
- **Integration tests** check that parts work together, such as a route and its database. Write a good number.
- **End-to-end tests** drive a real browser through key flows like signing in and paying. Write a few, because they are slow.

## Keep tests fast and independent

Each test should set up its own data and never depend on another test running first. A slow or flaky test suite gets ignored.

## Write the failing test first for bugs

When you find a bug, write a test that reproduces it, watch it fail, then fix the code. The bug can never silently return.

## Name tests like sentences

`rejects a password shorter than 8 characters` tells you what broke without opening the file.

## Don't mock everything

Mock things you don't control, like payment services. If you mock your own code, the test mostly proves the mock works.

## Run tests automatically

Run the suite on every pull request. A test that nobody runs protects nothing.
