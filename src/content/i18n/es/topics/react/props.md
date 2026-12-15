---
title: "Props"
summary: 'Las props son las entradas de un componente. El padre las pasa hacia abajo y el hijo solo las lee.'

---

## Entradas para componentes

Las props funcionan como los argumentos de una función. Las escribes como atributos y el componente las recibe como un objeto.

```jsx
function Button({ label, onClick, disabled = false }) {
  return (
    <button onClick={onClick} disabled={disabled}>
      {label}
    </button>
  );
}

function App() {
  return <Button label="Save" onClick={() => alert('Saved')} />;
}

function Card({ title, children }) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  );
}
```

```figure
type: flow
caption: "Los datos fluyen hacia abajo."
items:
  - label: "Padre"
    note: "Es dueño de los datos."
    icon: user
  - label: "Props"
    note: "Pasadas como atributos."
    icon: box
  - label: "Hijo"
    note: "Las lee y las muestra."
    icon: check
```

- Usa `children` para poner contenido dentro de un componente.
- Da un valor por defecto a una prop con `= valor`.
- Las funciones también pueden ser props, como `onClick`.

```figure
type: compare
caption: "¿Props o estado?"
columns:
  - title: "Props"
    items:
      - "Vienen del padre"
      - "Solo lectura"
      - "Cambian cuando cambia el padre"
  - title: "Estado"
    items:
      - "Pertenece al componente"
      - "Se cambia con un setter"
      - "Los cambios provocan un re-render"
```

## Errores comunes

- Cambiar una prop dentro del hijo. Las props son de solo lectura.
- Pasar un objeto entero cuando el hijo solo necesita un campo.
- Llamar a la función con `onClick={fn()}` en vez de `onClick={fn}`.

## Pruébalo tú mismo

Crea un componente `Avatar` con las props `name` y `size`, y un tamaño por defecto. Úsalo tres veces con valores distintos.
