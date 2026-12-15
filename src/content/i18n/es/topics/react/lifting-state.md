---
title: "Compartir estado"
summary: 'Cuando dos componentes necesitan los mismos datos, sube el estado a su padre común más cercano y pásalo hacia abajo como props.'
---

## Comparte estado entre hermanos

Los hermanos no pueden pasarse datos directamente. Pon el estado en su padre. El padre da a cada hijo el valor y una función para cambiarlo.

```jsx
function Parent() {
  const [query, setQuery] = useState('');

  return (
    <>
      <SearchBox query={query} onChange={setQuery} />
      <Results query={query} />
    </>
  );
}

function SearchBox({ query, onChange }) {
  return <input value={query} onChange={(e) => onChange(e.target.value)} />;
}

function Results({ query }) {
  return <p>Searching for: {query}</p>;
}
```

```figure
type: flow
caption: "Datos hacia abajo, eventos hacia arriba."
items:
  - label: "Padre"
    note: "Es dueño del estado."
    icon: box
  - label: "Props hacia abajo"
    note: "Valor y setter."
    icon: code
  - label: "Evento del hijo"
    note: "El usuario escribe."
    icon: user
  - label: "El padre actualiza"
    note: "Ambos hijos se refrescan."
    icon: check
```

```figure
type: compare
caption: "¿Dónde debe vivir el estado?"
columns:
  - title: "Cerca de donde se usa"
    items:
      - "Más fácil de entender"
      - "Menos re-renders"
      - "Opción por defecto"
  - title: "Subido a un padre"
    items:
      - "Lo necesitan varios componentes"
      - "Una única fuente de verdad"
      - "Solo cuando necesitas compartir"
```

## Errores comunes

- Subir el estado más arriba de lo necesario.
- Guardar una copia del mismo valor en ambos hijos.
- Pasar el estado por muchos niveles. Considera el contexto en ese caso.

## Pruébalo tú mismo

Crea dos inputs de temperatura (Celsius y Fahrenheit) sincronizados, usando un solo valor de estado en el padre.
