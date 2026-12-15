---
title: "Reducer"
summary: 'Un reducer mette tutti i modi di cambiare lo stato in una funzione. Aiuta quando lo stato ha molti aggiornamenti collegati.'
---

## Un solo posto per tutte le modifiche

Con `useReducer`, i componenti non cambiano lo stato direttamente. Inviano un'**azione** che dice cosa è successo, e una funzione **reducer** restituisce il nuovo stato.

```jsx
import { useReducer } from 'react';

function reducer(state, action) {
  switch (action.type) {
    case 'add':
      return [...state, { id: Date.now(), text: action.text }];
    case 'remove':
      return state.filter((t) => t.id !== action.id);
    default:
      throw new Error('Unknown action: ' + action.type);
  }
}

function Todos() {
  const [todos, dispatch] = useReducer(reducer, []);
  return (
    <>
      <button onClick={() => dispatch({ type: 'add', text: 'New task' })}>Add</button>
      {todos.map((t) => (
        <p key={t.id} onClick={() => dispatch({ type: 'remove', id: t.id })}>{t.text}</p>
      ))}
    </>
  );
}
```

```figure
type: flow
caption: "Il ciclo del reducer."
items:
  - label: "Evento"
    note: "L'utente clicca."
    icon: user
  - label: "dispatch(action)"
    note: "Descrive cosa è successo."
    icon: code
  - label: "reducer(state, action)"
    note: "Restituisce il nuovo stato."
    icon: gear
  - label: "Render"
    note: "Lo schermo si aggiorna."
    icon: check
```

```figure
type: compare
caption: "useState o useReducer?"
columns:
  - title: "useState"
    items:
      - "Valori semplici e indipendenti"
      - "Meno codice"
      - "Parti da qui"
  - title: "useReducer"
    items:
      - "Molti aggiornamenti collegati"
      - "Logica in un solo posto"
      - "Facile da testare"
```

Un reducer deve essere **puro**: stessi input, stesso output, e mai modificare il vecchio stato. Restituisci un nuovo array o oggetto.

## Errori comuni

- Modificare `state` dentro il reducer, come `state.push(x)`.
- Dimenticare di restituire un valore in un caso.
- Usare un reducer per un solo booleano. `useState` è più semplice.

## Provalo tu stesso

Crea un contatore con le azioni "increment", "decrement" e "reset" usando `useReducer`.
