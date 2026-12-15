---
title: 'Testing components'
summary: 'Test components the way a user uses them: render, find things by what they show, click, and check the screen.'
resources:
  - type: docs
    title: 'React Testing Library'
    url: https://testing-library.com/docs/react-testing-library/intro/
  - type: docs
    title: 'Vitest guide'
    url: https://vitest.dev/guide/
---

## Test what the user sees

React Testing Library renders a component and lets you find elements by role or text. You click and type like a person, then check the result.

```jsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test } from 'vitest';
import Counter from './Counter';

test('adds one when the button is clicked', async () => {
  render(<Counter />);

  expect(screen.getByText('Count: 0')).toBeInTheDocument();

  await userEvent.click(screen.getByRole('button', { name: /add/i }));

  expect(screen.getByText('Count: 1')).toBeInTheDocument();
});
```

```figure
type: flow
caption: "A component test."
items:
  - label: "Render"
    note: "Put the component on a fake page."
    icon: code
  - label: "Find"
    note: "By role or text."
    icon: gear
  - label: "Act"
    note: "Click or type."
    icon: user
  - label: "Check"
    note: "Is the screen right?"
    icon: check
```

```figure
type: compare
caption: "What to test."
columns:
  - title: "Good to test"
    items:
      - "What the user sees"
      - "What happens after a click"
      - "Error and empty states"
  - title: "Not worth testing"
    items:
      - "Internal state names"
      - "How many times it rendered"
      - "Library code"
```

## Common mistakes

- Testing implementation details that break when you refactor.
- Finding elements by CSS class instead of role or text.
- Forgetting `await` with `userEvent` and async updates.

## Try it yourself

Write a test for a login form: it shows an error for an empty email, and no error after a valid one is typed.
