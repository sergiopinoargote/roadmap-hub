---
title: "Rendimiento"
summary: 'La mayoría de las apps de React ya son rápidas. Mide primero y usa memo, useMemo y useCallback solo donde aparezca una lentitud real.'
---

## Mide antes de optimizar

React vuelve a renderizar un componente cuando cambian su estado o props, y también a sus hijos. Suele ser rápido. Usa el **Profiler de React DevTools** para encontrar las partes lentas antes de cambiar código.

```figure
type: flow
caption: "Un orden sensato."
items:
  - label: "Notas que va lento"
    note: "Un síntoma real."
    icon: warning
  - label: "Mide"
    note: "El Profiler muestra dónde."
    icon: gear
  - label: "Arregla la causa"
    note: "A menudo, bajar el estado."
    icon: code
  - label: "Mide otra vez"
    note: "¿Ayudó?"
    icon: check
```

```jsx
import { memo, useMemo, useCallback, useState } from 'react';

const Row = memo(function Row({ item, onSelect }) {
  console.log('render', item.id);
  return <li onClick={() => onSelect(item.id)}>{item.name}</li>;
});

function List({ items }) {
  const [selected, setSelected] = useState(null);

  const sorted = useMemo(
    () => [...items].sort((a, b) => a.name.localeCompare(b.name)),
    [items]
  );
  const handleSelect = useCallback((id) => setSelected(id), []);

  return <ul>{sorted.map((i) => <Row key={i.id} item={i} onSelect={handleSelect} />)}</ul>;
}
```

```figure
type: layers
caption: "Herramientas, de la más simple a la más específica."
items:
  - label: "Acercar el estado"
    note: "Menos componentes re-renderizan."
    icon: box
  - label: "memo"
    note: "Omite un hijo si las props son iguales."
    icon: gear
  - label: "useMemo"
    note: "Recuerda un cálculo costoso."
    icon: code
  - label: "useCallback"
    note: "Mantiene estable la identidad de una función."
    icon: code
```

## Errores comunes

- Envolver todo en `memo` sin medir.
- Pasar objetos o funciones nuevos como props, lo que rompe `memo`.
- Faltan dependencias en `useMemo` o `useCallback`, dando valores obsoletos.

## Pruébalo tú mismo

Haz una lista de 2.000 filas con un input de texto encima. Nota el retraso al escribir y arréglalo moviendo el estado del input a su propio componente.
