---
title: 'Strings and regular expressions'
summary: 'Strings hold text and come with many helpful methods. Regular expressions describe text patterns to search or replace.'
resources:
  - type: course
    title: 'Regular expressions'
    url: https://javascript.info/regular-expressions
  - type: docs
    title: 'Regular expressions (MDN)'
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions
---

## Working with text

Strings are immutable: every method returns a **new** string and leaves the original alone. Use backticks for template strings with `${ }`.

```js
const text = '  Hello, World!  ';

console.log(text.trim());                 // 'Hello, World!'
console.log(text.toUpperCase());          // '  HELLO, WORLD!  '
console.log(text.includes('World'));      // true
console.log('a-b-c'.split('-'));          // ['a', 'b', 'c']
console.log('ha'.repeat(3));              // 'hahaha'
console.log('abc'.replaceAll('b', 'X'));  // 'aXc'

const name = 'Ana';
console.log(`Hello, ${name}! 2 + 2 = ${2 + 2}`);  // template string
```

## Regular expressions (regex)

A regex describes a pattern. It is written between slashes. Use `.test()` to ask yes or no, and `.match()` or `.replace()` to find or change parts.

```js
const email = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
console.log(email.test('ana@example.com'));   // true
console.log(email.test('not-an-email'));      // false

const date = '2026-12-15'.match(/(\d{4})-(\d{2})-(\d{2})/);
console.log(date[1], date[2], date[3]);       // 2026 12 15

console.log('a1b22c333'.replace(/\d+/g, '#')); // 'a#b#c#'
```

```figure
type: layers
caption: "Common regex pieces."
items:
  - label: "\\d"
    note: "One digit."
    icon: code
  - label: "+"
    note: "One or more of the previous thing."
    icon: gear
  - label: "^ and $"
    note: "Start and end of the text."
    icon: box
  - label: "( )"
    note: "A group you can read later."
    icon: check
```

```figure
type: compare
caption: "String method or regex?"
columns:
  - title: "Plain method"
    items:
      - "includes, startsWith, replaceAll"
      - "Fixed text"
      - "Simple and readable"
  - title: "Regex"
    items:
      - "Patterns like digits or emails"
      - "Flexible"
      - "Harder to read"
```

## Common mistakes

- Thinking `trim()` or `replace()` changes the original string.
- Forgetting the `g` flag, so `replace` changes only the first match.
- Validating real emails with a huge regex. Keep it simple and verify by sending a message.

## Try it yourself

Write a function that turns `"hello world"` into `"Hello World"`, then another that checks a password has at least 8 characters and one digit.
