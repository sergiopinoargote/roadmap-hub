---
title: "Liste e key"
summary: 'Usa map per trasformare un array in elementi. Dai a ogni elemento una key stabile così React lo segue tra i render.'

---

## Elenchi da array

```jsx
const todos = [
  { id: 'a1', text: 'Learn React' },
  { id: 'b2', text: 'Build a project' },
];

function TodoList() {
  return (
    <ul>
      {todos.map((todo) => (
        <li key={todo.id}>{todo.text}</li>
      ))}
    </ul>
  );
}
```

La `key` aiuta React a capire quale elemento è quale quando l'elenco cambia. Deve essere **unica tra fratelli** e **restare uguale** per lo stesso elemento.

```figure
type: compare
caption: "Quale key usare?"
columns:
  - title: "Key buona"
    items:
      - "Un id reale dai tuoi dati"
      - "Stabile nel tempo"
      - "Unica nell'elenco"
  - title: "Key cattiva"
    items:
      - "Math.random()"
      - "L'indice dell'array se gli elementi si spostano"
      - "Qualsiasi cosa che cambi a ogni render"
```

```figure
type: flow
caption: "Perché le key contano."
items:
  - label: "L'elenco cambia"
    note: "Viene aggiunto un elemento in alto."
    icon: box
  - label: "React confronta le key"
    note: "Trova gli stessi elementi."
    icon: gear
  - label: "Mantiene il loro stato"
    note: "Gli input conservano il testo."
    icon: check
```

## Errori comuni

- Dimenticare la key. React avvisa nella console.
- Usare l'indice come key in un elenco che puoi ordinare o da cui cancellare. Lo stato salta sull'elemento sbagliato.
- Mettere la key su un figlio dentro l'elemento, non sull'elemento restituito da `map`.

## Provalo tu stesso

Mostra un elenco di nomi con un pulsante elimina accanto a ciascuno. Usa gli id come key e controlla che eliminare il primo lasci intatti gli altri.
