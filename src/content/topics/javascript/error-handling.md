---
title: 'Error handling'
summary: 'Errors will happen. try, catch and throw let your program fail gracefully and tell the user something useful.'
resources:
  - type: course
    title: 'Error handling'
    url: https://javascript.info/error-handling
  - type: docs
    title: 'Error (MDN)'
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error
---

## Catch it, do not crash

Wrap risky code in `try`. If it throws an error, JavaScript jumps to `catch` and your program keeps going.

```js
try {
  const data = JSON.parse('{ not valid json');
  console.log(data);
} catch (error) {
  console.error('Bad JSON:', error.message);
} finally {
  console.log('Always runs');
}
```

```figure
type: flow
caption: "What happens when an error is thrown."
items:
  - label: "try"
    note: "Risky code runs."
    icon: code
  - label: "Error thrown"
    note: "Normal flow stops."
    icon: warning
  - label: "catch"
    note: "You handle it."
    icon: check
  - label: "finally"
    note: "Cleanup runs always."
    icon: gear
```

## Throw your own errors

```js
class ValidationError extends Error {
  constructor(message, field) {
    super(message);
    this.name = 'ValidationError';
    this.field = field;
  }
}

function checkAge(age) {
  if (age < 0) throw new ValidationError('Age cannot be negative', 'age');
  return age;
}

try {
  checkAge(-1);
} catch (e) {
  if (e instanceof ValidationError) console.log(e.field, e.message);
  else throw e;   // not ours: pass it on
}
```

```figure
type: compare
caption: "Silent failure or clear error?"
columns:
  - title: "Silent failure"
    items:
      - "Returns undefined"
      - "Bug shows up far away"
      - "Hard to debug"
  - title: "Clear error"
    items:
      - "Throws with a message"
      - "Fails at the cause"
      - "Easy to fix"
```

## Common mistakes

- An empty `catch` that hides problems. At least log the error.
- Throwing strings. Throw `Error` objects so you get a stack trace.
- Using `try...catch` around async code without `await`. It cannot catch it.

## Try it yourself

Write `parseAge(text)` that throws an error when the text is not a number between 0 and 120. Call it inside `try...catch` and show a friendly message.
