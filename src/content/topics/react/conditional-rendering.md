---
title: 'Conditional rendering'
summary: 'Show different things depending on the data. In React you use plain JavaScript: if, the ternary operator and &&.'
resources:
  - type: docs
    title: 'Conditional rendering'
    url: https://react.dev/learn/conditional-rendering
  - type: docs
    title: 'Describing the UI'
    url: https://react.dev/learn/describing-the-ui
---

## Different screens for different cases

There is no special React syntax. You use normal JavaScript to decide what to return.

```jsx
function Status({ isLoading, error, user }) {
  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Something went wrong.</p>;

  return (
    <div>
      <h2>{user.name}</h2>
      {user.isAdmin && <span>Admin</span>}
      {user.email ? <a href={'mailto:' + user.email}>Email</a> : <em>No email</em>}
    </div>
  );
}
```

```figure
type: layers
caption: "Which tool for which case?"
items:
  - label: "if with early return"
    note: "Loading and error states."
    icon: gear
  - label: "Ternary a ? b : c"
    note: "Choose between two things."
    icon: code
  - label: "&&"
    note: "Show something or nothing."
    icon: check
```

Be careful with `{count && <Badge />}`. When `count` is `0`, React shows the number 0. Write `{count > 0 && <Badge />}` instead.

```figure
type: flow
caption: "A typical data screen."
items:
  - label: "Loading"
    note: "Show a spinner."
    icon: gear
  - label: "Error"
    note: "Show a message."
    icon: warning
  - label: "Empty"
    note: "Show a helpful hint."
    icon: box
  - label: "Data"
    note: "Show the content."
    icon: check
```

## Common mistakes

- Using `&&` with a number that can be 0.
- Nested ternaries that are hard to read. Use `if` instead.
- Forgetting empty and error states.

## Try it yourself

Build a component that shows "Loading", "Error", "No tasks yet" or the task list, depending on three props.
