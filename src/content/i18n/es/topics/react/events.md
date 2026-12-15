---
title: "Manejo de eventos"
summary: 'Los eventos permiten que tu componente reaccione a clics, escritura y más. Pasas una función a props como onClick y onChange.'

---

## Reacciona al usuario

Das una función a una prop de evento. React la llama cuando ocurre el evento y le entrega un objeto de evento.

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
caption: "Del clic a la pantalla nueva."
items:
  - label: "Evento"
    note: "Clic, escritura, envío."
    icon: user
  - label: "Manejador"
    note: "Se ejecuta tu función."
    icon: code
  - label: "setState"
    note: "Cambian los datos."
    icon: gear
  - label: "Nuevo render"
    note: "La pantalla se actualiza."
    icon: check
```

- Los nombres van en camelCase: `onClick`, `onChange`, `onSubmit`.
- Pasa la función en sí: `onClick={handle}`, no `onClick={handle()}`.
- Usa `event.preventDefault()` para detener acciones por defecto del navegador, como recargar con un formulario.

```figure
type: compare
caption: "Dos formas de escribir un manejador."
columns:
  - title: "Función con nombre"
    items:
      - "function handleClick() {}"
      - "Fácil de leer"
      - "Buena para código largo"
  - title: "Flecha en línea"
    items:
      - "onClick={() => setCount(1)}"
      - "Corta"
      - "Buena para acciones de una línea"
```

## Errores comunes

- Llamar al manejador durante el render: `onClick={save()}`.
- Olvidar `preventDefault()` al enviar un formulario.
- Leer `e.target.value` después de un `await`. Guarda antes el valor.

## Pruébalo tú mismo

Crea un campo de texto que muestre lo que escribes en un párrafo debajo, y un botón que borre el texto.
