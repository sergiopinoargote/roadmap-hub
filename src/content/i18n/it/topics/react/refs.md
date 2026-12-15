---
title: "Ref"
summary: 'Una ref conserva un valore che React ricorda ma non mostra. È anche il modo per raggiungere un vero elemento del DOM, come un input.'
---

## Una scatola che React non osserva

`useRef` ti dà un oggetto con un campo, `.current`. Cambiarlo **non** ri-renderizza il componente.

```jsx
import { useRef } from 'react';

function SearchBox() {
  const inputRef = useRef(null);

  return (
    <>
      <input ref={inputRef} placeholder="Search" />
      <button onClick={() => inputRef.current.focus()}>Focus</button>
    </>
  );
}

function Stopwatch() {
  const idRef = useRef(null);       // remember a timer id without re-rendering
  function start() { idRef.current = setInterval(tick, 1000); }
  function stop() { clearInterval(idRef.current); }
  return <button onClick={start}>Start</button>;
}
```

```figure
type: compare
caption: "Stato o ref?"
columns:
  - title: "Stato"
    items:
      - "Mostrato sullo schermo"
      - "Cambiarlo ri-renderizza"
      - "Per dati che l'utente vede"
  - title: "Ref"
    items:
      - "Non mostrata sullo schermo"
      - "Cambiarla non ri-renderizza"
      - "Per nodi del DOM e id di timer"
```

```figure
type: flow
caption: "Mettere a fuoco un input con una ref."
items:
  - label: "ref={inputRef}"
    note: "Si collega all'input."
    icon: code
  - label: "React imposta current"
    note: "Punta all'elemento del DOM."
    icon: box
  - label: "inputRef.current.focus()"
    note: "Usala in un gestore."
    icon: check
```

## Errori comuni

- Leggere o scrivere `ref.current` durante il render. Fallo nei gestori o negli effetti.
- Usare una ref per dati che vanno mostrati. Usa lo stato.
- Usare le ref per cambiare la pagina a mano quando basterebbe lo stato.

## Provalo tu stesso

Aggiungi un pulsante che faccia scorrere un lungo elenco fino in fondo, usando una ref sull'ultimo elemento e `scrollIntoView()`.
