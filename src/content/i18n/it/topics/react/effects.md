---
title: "Effetti"
summary: 'Un effetto esegue codice dopo l''aggiornamento dello schermo, per sincronizzare il componente con qualcosa fuori da React: timer, il titolo della pagina, un server.'
---

## Sincronizza con il mondo esterno

Il render deve solo calcolare cosa mostrare. Tutto il resto, come avviare un timer o cambiare `document.title`, va in `useEffect`.

```jsx
import { useEffect, useState } from 'react';

function Clock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);       // cleanup
  }, []);                                 // run once

  return <p>{time.toLocaleTimeString()}</p>;
}

function Title({ text }) {
  useEffect(() => {
    document.title = text;
  }, [text]);                             // run when text changes
  return null;
}
```

```figure
type: flow
caption: "Quando viene eseguito un effetto."
items:
  - label: "Render"
    note: "React disegna lo schermo."
    icon: code
  - label: "L'effetto parte"
    note: "Il tuo codice fa il suo lavoro."
    icon: gear
  - label: "Un valore cambia"
    note: "Le dipendenze differiscono."
    icon: warning
  - label: "Pulizia, poi di nuovo"
    note: "Prima si annulla il lavoro vecchio."
    icon: check
```

```figure
type: compare
caption: "L'array delle dipendenze."
columns:
  - title: "[]"
    items:
      - "Parte una volta, dopo il primo render"
      - "Pulizia alla rimozione"
      - "Per il lavoro di preparazione"
  - title: "[a, b]"
    items:
      - "Parte quando a o b cambiano"
      - "Pulizia prima di ogni nuova esecuzione"
      - "Per sincronizzare valori"
```

## Errori comuni

- Dimenticare la pulizia, così timer e listener si accumulano.
- Lasciare fuori dall'array delle dipendenze un valore che l'effetto usa.
- Usare un effetto per qualcosa che puoi calcolare durante il render.

## Provalo tu stesso

Scrivi un componente che ascolti l'evento `resize` della finestra, mostri la larghezza e rimuova il listener nella pulizia.
