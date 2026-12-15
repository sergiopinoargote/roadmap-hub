---
title: "Prestazioni"
summary: 'La maggior parte delle app React è già veloce. Misura prima, poi usa memo, useMemo e useCallback solo dove compare un rallentamento reale.'
---

## Misura prima di ottimizzare

React ri-renderizza un componente quando cambiano il suo stato o le sue props, e anche i suoi figli. Di solito è veloce. Usa il **Profiler di React DevTools** per trovare le parti lente prima di cambiare il codice.

```figure
type: flow
caption: "Un ordine sensato."
items:
  - label: "Noti che è lento"
    note: "Un sintomo reale."
    icon: warning
  - label: "Misura"
    note: "Il Profiler mostra dove."
    icon: gear
  - label: "Correggi la causa"
    note: "Spesso, abbassare lo stato."
    icon: code
  - label: "Misura di nuovo"
    note: "Ha aiutato?"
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
caption: "Strumenti, dal più semplice al più specifico."
items:
  - label: "Avvicina lo stato"
    note: "Meno componenti si ri-renderizzano."
    icon: box
  - label: "memo"
    note: "Salta un figlio se le props sono uguali."
    icon: gear
  - label: "useMemo"
    note: "Ricorda un calcolo costoso."
    icon: code
  - label: "useCallback"
    note: "Mantiene stabile l'identità di una funzione."
    icon: code
```

## Errori comuni

- Avvolgere tutto in `memo` senza misurare.
- Passare oggetti o funzioni nuovi come props, il che rompe `memo`.
- Dipendenze mancanti in `useMemo` o `useCallback`, con valori obsoleti.

## Provalo tu stesso

Crea un elenco di 2.000 righe con un campo di testo sopra. Nota il ritardo mentre scrivi e correggilo spostando lo stato dell'input in un suo componente.
