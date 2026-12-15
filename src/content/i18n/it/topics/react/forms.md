---
title: "Moduli"
summary: 'In un modulo React, lo stato conserva ciò che l''utente ha scritto. Ogni input mostra quello stato e lo aggiorna al cambiamento. Si chiama input controllato.'
---

## Input controllati dallo stato

Dai a ogni input un `value` dallo stato e un `onChange` che lo aggiorni. React diventa così l'unica fonte di verità del modulo.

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
caption: "Scrivere in un input controllato."
items:
  - label: "L'utente scrive"
    note: "Viene premuto un tasto."
    icon: user
  - label: "onChange"
    note: "Parte il gestore."
    icon: code
  - label: "setForm"
    note: "Lo stato si aggiorna."
    icon: gear
  - label: "L'input mostra il valore"
    note: "Lo schermo corrisponde allo stato."
    icon: check
```

```figure
type: compare
caption: "Controllato o non controllato?"
columns:
  - title: "Controllato"
    items:
      - "Il valore vive nello stato"
      - "Facile da validare mentre si scrive"
      - "Il più comune"
  - title: "Non controllato"
    items:
      - "Il DOM conserva il valore"
      - "Si legge con una ref o FormData"
      - "Va bene per moduli semplici"
```

## Errori comuni

- Impostare `value` senza `onChange`. L'input diventa di sola lettura.
- Dimenticare `e.preventDefault()` all'invio.
- Mostrare errori senza etichette né `role="alert"`, il che danneggia l'accessibilità.

## Provalo tu stesso

Crea un modulo di registrazione con nome, email e una casella per i termini. Disabilita il pulsante finché tutto non è valido.
