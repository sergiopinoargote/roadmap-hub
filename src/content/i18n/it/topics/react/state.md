---
title: "Stato"
summary: 'Lo stato sono i dati che un componente ricorda tra i render. Quando lo stato cambia, React aggiorna lo schermo per te.'

---

## Una memoria per il tuo componente

Una variabile normale si azzera ogni volta che il componente viene eseguito. `useState` ti dà un valore che React ricorda e una funzione per cambiarlo.

```jsx
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>Add one</button>
      <button onClick={() => setCount((c) => c - 1)}>Remove one</button>
    </div>
  );
}
```

```figure
type: flow
caption: "Il ciclo dello stato."
items:
  - label: "L'utente clicca"
    note: "Succede un evento."
    icon: user
  - label: "setCount"
    note: "Chiedi un nuovo valore."
    icon: gear
  - label: "React ri-renderizza"
    note: "La funzione viene eseguita di nuovo."
    icon: code
  - label: "Lo schermo si aggiorna"
    note: "Si vede il nuovo conteggio."
    icon: check
```

- Non cambiare mai lo stato direttamente. Usa sempre il setter.
- Se il nuovo valore dipende dal vecchio, passa una funzione: `setCount((c) => c + 1)`.
- Impostare lo stato non cambia la variabile subito. Il nuovo valore appare al render successivo.

```figure
type: compare
caption: "Variabile o stato?"
columns:
  - title: "Variabile normale"
    items:
      - "Si azzera a ogni render"
      - "Cambiarla non aggiorna lo schermo"
      - "Buona per valori temporanei"
  - title: "Stato"
    items:
      - "Si conserva tra i render"
      - "Cambiarlo aggiorna lo schermo"
      - "Per dati che l'utente può cambiare"
```

## Errori comuni

- Scrivere `count = count + 1`. Lo schermo non si aggiornerà.
- Modificare un array o un oggetto sul posto. Fai una nuova copia.
- Chiamare `useState` dentro un `if` o un ciclo.

## Provalo tu stesso

Crea un pulsante mi piace che mostri un cuore e un conteggio. Aggiungi un secondo clic che tolga il mi piace.
