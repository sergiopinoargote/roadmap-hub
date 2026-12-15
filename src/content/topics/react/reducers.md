---
title: 'Reducers'
summary: 'A reducer puts all the ways state can change in one function. It helps when state has many related updates.'
resources:
  - type: docs
    title: 'Extracting state logic into a reducer'
    url: https://react.dev/learn/extracting-state-logic-into-a-reducer
  - type: docs
    title: 'useReducer reference'
    url: https://react.dev/reference/react/useReducer
---

## One place for all changes

With `useReducer`, components do not change state directly. They send an **action** that says what happened, and a **reducer** function returns the new state.

```jsx
import { useReducer } from 'react';

function reducer(state, action) {
  switch (action.type) {
    case 'add':
      return [...state, { id: Date.now(), text: action.text }];
    case 'remove':
      return state.filter((t) => t.id !== action.id);
    default:
      throw new Error('Unknown action: ' + action.type);
  }
}

function Todos() {
  const [todos, dispatch] = useReducer(reducer, []);
  return (
    <>
      <button onClick={() => dispatch({ type: 'add', text: 'New task' })}>Add</button>
      {todos.map((t) => (
        <p key={t.id} onClick={() => dispatch({ type: 'remove', id: t.id })}>{t.text}</p>
      ))}
    </>
  );
}
```

```figure
type: flow
caption: "The reducer cycle."
items:
  - label: "Event"
    note: "The user clicks."
    icon: user
  - label: "dispatch(action)"
    note: "Describe what happened."
    icon: code
  - label: "reducer(state, action)"
    note: "Returns new state."
    icon: gear
  - label: "Render"
    note: "Screen updates."
    icon: check
```

```figure
type: compare
caption: "useState or useReducer?"
columns:
  - title: "useState"
    items:
      - "Simple, independent values"
      - "Less code"
      - "Start here"
  - title: "useReducer"
    items:
      - "Many related updates"
      - "Logic in one place"
      - "Easy to test"
```

A reducer must be **pure**: same inputs, same output, and never change the old state. Return a new array or object.

## Common mistakes

- Changing `state` inside the reducer, such as `state.push(x)`.
- Forgetting to return a value in a case.
- Using a reducer for a single boolean. `useState` is simpler.

## Try it yourself

Build a counter with the actions "increment", "decrement" and "reset" using `useReducer`.
