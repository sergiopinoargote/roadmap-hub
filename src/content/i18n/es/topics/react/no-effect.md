---
title: "Quizá no necesites un efecto"
summary: 'Muchos efectos no hacen falta. Calcula valores durante el render y maneja acciones en manejadores de eventos. Tu código queda más corto y seguro.'
---

## Los efectos son una salida de emergencia

Un efecto sirve para sincronizar con algo externo a React. Si solo transformas datos o reaccionas a un clic, no necesitas uno.

```jsx
// Not needed: an effect to compute a value
function Bad({ items }) {
  const [count, setCount] = useState(0);
  useEffect(() => setCount(items.length), [items]);
  return <p>{count}</p>;
}

// Better: calculate it while rendering
function Good({ items }) {
  const count = items.length;
  return <p>{count}</p>;
}

// Better: handle it in the event, not in an effect
function Save() {
  function handleClick() {
    sendToServer();
    showToast('Saved');
  }
  return <button onClick={handleClick}>Save</button>;
}
```

```figure
type: compare
caption: "¿Efecto o no?"
columns:
  - title: "No hace falta efecto"
    items:
      - "Valores que puedes calcular desde props o estado"
      - "Trabajo que empieza con un clic"
      - "Reiniciar el estado cuando cambia una prop: usa una key"
  - title: "Hace falta efecto"
    items:
      - "Temporizadores y suscripciones"
      - "Hablar con un widget que no es React"
      - "Sincronizar con el navegador, como el título"
```

```figure
type: flow
caption: "Pregunta antes de escribir un efecto."
items:
  - label: "¿Lo causa una acción del usuario?"
    note: "Usa un manejador de eventos."
    icon: user
  - label: "¿Puedo calcularlo?"
    note: "Hazlo durante el render."
    icon: code
  - label: "¿Es algo externo a React?"
    note: "Ahora sí usa un efecto."
    icon: gear
```

## Errores comunes

- Copiar props al estado y luego sincronizarlas con un efecto.
- Cadenas de efectos donde uno cambia el estado que dispara el siguiente.
- Pedir datos sin limpieza, lo que puede mostrar respuestas viejas.

## Pruébalo tú mismo

Toma un componente que guarda `fullName` en estado y lo actualiza con un efecto desde `firstName` y `lastName`. Quita el estado y el efecto.
