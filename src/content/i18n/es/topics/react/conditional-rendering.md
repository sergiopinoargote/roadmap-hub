---
title: "Renderizado condicional"
summary: 'Muestra cosas distintas según los datos. En React usas JavaScript normal: if, el operador ternario y &&.'

---

## Pantallas distintas para casos distintos

No hay sintaxis especial de React. Usas JavaScript normal para decidir qué devolver.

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
caption: "¿Qué herramienta para qué caso?"
items:
  - label: "if con return temprano"
    note: "Estados de carga y error."
    icon: gear
  - label: "Ternario a ? b : c"
    note: "Elegir entre dos cosas."
    icon: code
  - label: "&&"
    note: "Mostrar algo o nada."
    icon: check
```

Ten cuidado con `{count && <Badge />}`. Cuando `count` es `0`, React muestra el número 0. Escribe `{count > 0 && <Badge />}` en su lugar.

```figure
type: flow
caption: "Una pantalla de datos típica."
items:
  - label: "Cargando"
    note: "Muestra un indicador."
    icon: gear
  - label: "Error"
    note: "Muestra un mensaje."
    icon: warning
  - label: "Vacío"
    note: "Muestra una pista útil."
    icon: box
  - label: "Datos"
    note: "Muestra el contenido."
    icon: check
```

## Errores comunes

- Usar `&&` con un número que puede ser 0.
- Ternarios anidados difíciles de leer. Usa `if`.
- Olvidar los estados vacío y de error.

## Pruébalo tú mismo

Crea un componente que muestre "Loading", "Error", "No tasks yet" o la lista de tareas, según tres props.
