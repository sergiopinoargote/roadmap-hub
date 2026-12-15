---
title: 'Forms'
summary: 'In a React form, state holds what the user typed. Each input shows that state and updates it on change. This is called a controlled input.'
resources:
  - type: docs
    title: 'Input reference'
    url: https://react.dev/reference/react-dom/components/input
  - type: docs
    title: 'Reacting to input with state'
    url: https://react.dev/learn/reacting-to-input-with-state
---

## Inputs controlled by state

Give each input a `value` from state and an `onChange` that updates it. React is then the single source of truth for the form.

```jsx
function LoginForm() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    const next = {};
    if (!form.email.includes('@')) next.email = 'Enter a valid email';
    if (form.password.length < 8) next.password = 'Use at least 8 characters';
    setErrors(next);
    if (Object.keys(next).length === 0) console.log('Send', form);
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label>Email
        <input name="email" value={form.email} onChange={handleChange} />
      </label>
      {errors.email && <p role="alert">{errors.email}</p>}
      <label>Password
        <input name="password" type="password" value={form.password} onChange={handleChange} />
      </label>
      {errors.password && <p role="alert">{errors.password}</p>}
      <button type="submit">Log in</button>
    </form>
  );
}
```

```figure
type: flow
caption: "Typing in a controlled input."
items:
  - label: "User types"
    note: "A key is pressed."
    icon: user
  - label: "onChange"
    note: "Handler runs."
    icon: code
  - label: "setForm"
    note: "State updates."
    icon: gear
  - label: "Input shows value"
    note: "The screen matches state."
    icon: check
```

```figure
type: compare
caption: "Controlled or uncontrolled?"
columns:
  - title: "Controlled"
    items:
      - "Value lives in state"
      - "Easy to validate while typing"
      - "Most common"
  - title: "Uncontrolled"
    items:
      - "The DOM keeps the value"
      - "Read it with a ref or FormData"
      - "Fine for simple forms"
```

## Common mistakes

- Setting `value` without `onChange`. The input becomes read only.
- Forgetting `e.preventDefault()` on submit.
- Showing errors without labels or `role="alert"`, which hurts accessibility.

## Try it yourself

Build a sign-up form with name, email and a terms checkbox. Disable the button until everything is valid.
