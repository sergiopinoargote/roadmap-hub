---
title: "Strutturare lo stato"
summary: 'Un buon stato è piccolo e ha un''unica fonte di verità. Conserva il minimo e calcola tutto il resto durante il render.'
---

## Tieni lo stato minimo

Più posti conservano lo stesso dato, più è facile che si contraddicano. Salva ogni dato una sola volta.

```jsx
// Avoid: duplicated data that can get out of sync
const [items, setItems] = useState([...]);
const [selectedItem, setSelectedItem] = useState(items[0]);   // a copy!

// Better: store only the id, find the object when rendering
const [items, setItems] = useState([...]);
const [selectedId, setSelectedId] = useState(items[0].id);
const selectedItem = items.find((i) => i.id === selectedId);

// Avoid: values you can calculate
const [firstName, setFirstName] = useState('');
const [lastName, setLastName] = useState('');
const [fullName, setFullName] = useState('');   // redundant

// Better
const fullName = firstName + ' ' + lastName;
```

```figure
type: layers
caption: "Regole per strutturare lo stato."
items:
  - label: "Niente duplicati"
    note: "Salva un id, non una copia."
    icon: box
  - label: "Niente valori calcolati"
    note: "Calcolali durante il render."
    icon: code
  - label: "Raggruppa valori collegati"
    note: "Un oggetto per valori che cambiano insieme."
    icon: database
  - label: "Evita l'annidamento profondo"
    note: "I dati piatti sono più facili da aggiornare."
    icon: gear
```

```figure
type: compare
caption: "Quale stato è meglio?"
columns:
  - title: "Stato disordinato"
    items:
      - "isLoading, isError e isSuccess insieme"
      - "Combinazioni impossibili"
      - "Molti posti da aggiornare"
  - title: "Stato pulito"
    items:
      - "status: \"loading\" | \"error\" | \"success\""
      - "Solo valori validi"
      - "Un solo posto da aggiornare"
```

## Errori comuni

- Copiare le props nello stato, e la copia diventa obsoleta.
- Salvare un oggetto intero quando basta un id.
- Più booleani che possono contraddirsi.

## Provalo tu stesso

Rifattorizza un componente con i booleani `isLoading`, `isError` e `isDone` in modo che usi una sola stringa `status`.
