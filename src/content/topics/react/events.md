---
title: 'Handling events'
summary: 'Events let your component react to clicks, typing and more. You pass a function to props like onClick and onChange.'
resources:
  - type: docs
    title: 'Responding to events'
    url: https://react.dev/learn/responding-to-events
  - type: docs
    title: 'Adding interactivity'
    url: https://react.dev/learn/adding-interactivity
---

## React to the user

You give a function to an event prop. React calls it when the event happens, and gives it an event object.

```jsx
function SignupForm() {
  const [name, setName] = useState('');

  function handleSubmit(event) {
    event.preventDefault();          // stop the page reload
    console.log('Hello', name);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <button type="submit">Send</button>
    </form>
  );
}
```

```figure
type: flow
caption: "From click to new screen."
items:
  - label: "Event"
    note: "Click, typing, submit."
    icon: user
  - label: "Handler"
    note: "Your function runs."
    icon: code
  - label: "setState"
    note: "Data changes."
    icon: gear
  - label: "New render"
    note: "Screen updates."
    icon: check
```

- Names are camelCase: `onClick`, `onChange`, `onSubmit`.
- Pass the function itself: `onClick={handle}`, not `onClick={handle()}`.
- Use `event.preventDefault()` to stop default browser actions, such as form reloads.

```figure
type: compare
caption: "Two ways to write a handler."
columns:
  - title: "Named function"
    items:
      - "function handleClick() {}"
      - "Easy to read"
      - "Good for longer code"
  - title: "Inline arrow"
    items:
      - "onClick={() => setCount(1)}"
      - "Short"
      - "Good for one-line actions"
```

## Common mistakes

- Calling the handler while rendering: `onClick={save()}`.
- Forgetting `preventDefault()` on a form submit.
- Reading `e.target.value` after an `await`. Save the value first.

## Try it yourself

Make a text input that shows what you type in a paragraph below it, and a button that clears the text.
