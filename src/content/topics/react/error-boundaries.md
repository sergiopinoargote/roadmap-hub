---
title: 'Error boundaries'
summary: 'An error boundary catches errors in the components below it and shows a fallback, instead of a blank page.'
resources:
  - type: docs
    title: 'Component reference'
    url: https://react.dev/reference/react/Component
  - type: docs
    title: 'Escape hatches'
    url: https://react.dev/learn/escape-hatches
---

## Do not let one bug blank the page

If a component throws while rendering, React removes the whole screen. An **error boundary** wraps part of the tree, catches the error and shows a fallback.

```jsx
import { Component } from 'react';

class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('Caught', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function App() {
  return (
    <ErrorBoundary fallback={<p>Something went wrong.</p>}>
      <Dashboard />
    </ErrorBoundary>
  );
}
```

```figure
type: flow
caption: "What the boundary does."
items:
  - label: "Child throws"
    note: "Error during render."
    icon: warning
  - label: "Boundary catches"
    note: "Nothing crashes."
    icon: box
  - label: "Fallback shows"
    note: "User sees a message."
    icon: check
```

```figure
type: compare
caption: "What a boundary catches."
columns:
  - title: "Catches"
    items:
      - "Errors while rendering"
      - "Errors in lifecycle methods"
      - "Errors in child constructors"
  - title: "Does not catch"
    items:
      - "Event handler errors"
      - "Async code like fetch"
      - "Errors in the boundary itself"
```

Use `try...catch` for events and async code. Many apps use the `react-error-boundary` library instead of writing the class by hand.

## Common mistakes

- One boundary at the very top only. Add smaller ones around risky parts.
- A fallback with no way to recover. Add a retry button.
- Expecting it to catch errors inside click handlers.

## Try it yourself

Create a component that throws when a button is clicked (using state), wrap it in a boundary, and show a "Try again" button that resets it.
