---
title: "Formularios"
summary: 'En un formulario de React, el estado guarda lo que escribió el usuario. Cada input muestra ese estado y lo actualiza al cambiar. Se llama input controlado.'
---

## Inputs controlados por el estado

Da a cada input un `value` del estado y un `onChange` que lo actualice. Así React es la única fuente de verdad del formulario.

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
caption: "Escribir en un input controlado."
items:
  - label: "El usuario escribe"
    note: "Se pulsa una tecla."
    icon: user
  - label: "onChange"
    note: "Se ejecuta el manejador."
    icon: code
  - label: "setForm"
    note: "El estado se actualiza."
    icon: gear
  - label: "El input muestra el valor"
    note: "La pantalla coincide con el estado."
    icon: check
```

```figure
type: compare
caption: "¿Controlado o no controlado?"
columns:
  - title: "Controlado"
    items:
      - "El valor vive en el estado"
      - "Fácil de validar mientras se escribe"
      - "El más común"
  - title: "No controlado"
    items:
      - "El DOM guarda el valor"
      - "Se lee con una ref o FormData"
      - "Bien para formularios simples"
```

## Errores comunes

- Poner `value` sin `onChange`. El input queda de solo lectura.
- Olvidar `e.preventDefault()` al enviar.
- Mostrar errores sin etiquetas ni `role="alert"`, lo que perjudica la accesibilidad.

## Pruébalo tú mismo

Crea un formulario de registro con nombre, email y una casilla de términos. Desactiva el botón hasta que todo sea válido.
