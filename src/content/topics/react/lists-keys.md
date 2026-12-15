---
title: 'Lists and keys'
summary: 'Use map to turn an array into elements. Give each item a stable key so React can track it between renders.'
resources:
  - type: docs
    title: 'Rendering lists'
    url: https://react.dev/learn/rendering-lists
  - type: docs
    title: 'Describing the UI'
    url: https://react.dev/learn/describing-the-ui
---

## Lists from arrays

```jsx
const todos = [
  { id: 'a1', text: 'Learn React' },
  { id: 'b2', text: 'Build a project' },
];

function TodoList() {
  return (
    <ul>
      {todos.map((todo) => (
        <li key={todo.id}>{todo.text}</li>
      ))}
    </ul>
  );
}
```

The `key` helps React know which item is which when the list changes. It must be **unique among siblings** and **stay the same** for the same item.

```figure
type: compare
caption: "Which key to use?"
columns:
  - title: "Good key"
    items:
      - "A real id from your data"
      - "Stable over time"
      - "Unique in the list"
  - title: "Bad key"
    items:
      - "Math.random()"
      - "The array index if items can move"
      - "Anything that changes each render"
```

```figure
type: flow
caption: "Why keys matter."
items:
  - label: "List changes"
    note: "An item is added at the top."
    icon: box
  - label: "React compares keys"
    note: "Finds the same items."
    icon: gear
  - label: "Keeps their state"
    note: "Inputs keep their text."
    icon: check
```

## Common mistakes

- Forgetting the key. React warns in the console.
- Using the index as key in a list you can sort or delete from. State then jumps to the wrong item.
- Putting the key on a child inside the item, not on the element returned by `map`.

## Try it yourself

Show a list of names with a delete button next to each. Use ids as keys, and check that deleting the first item keeps the others intact.
