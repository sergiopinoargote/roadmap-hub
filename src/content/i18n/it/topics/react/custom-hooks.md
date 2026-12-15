---
title: "Hook personalizzati"
summary: 'Un hook personalizzato è una tua funzione che riutilizza logica con stato ed effetti. Il suo nome inizia con use.'
---

## Riutilizza la logica, non il markup

Quando due componenti hanno bisogno dello stesso stato ed effetto, sposta quel codice in una funzione chiamata `useQualcosa`. Ogni componente ottiene la propria copia dello stato.

```jsx
import { useEffect, useState } from 'react';

function useOnlineStatus() {
  const [online, setOnline] = useState(navigator.onLine);

  useEffect(() => {
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener('online', on);
    window.addEventListener('offline', off);
    return () => {
      window.removeEventListener('online', on);
      window.removeEventListener('offline', off);
    };
  }, []);

  return online;
}

function StatusBar() {
  const online = useOnlineStatus();
  return <p>{online ? 'Online' : 'Offline'}</p>;
}
```

```figure
type: flow
caption: "Prima e dopo."
items:
  - label: "Stesso codice in 3 componenti"
    note: "Difficile da tenere allineato."
    icon: warning
  - label: "Spostalo in useOnlineStatus"
    note: "Un solo posto."
    icon: code
  - label: "Chiamalo ovunque"
    note: "Ognuno ha il suo stato."
    icon: check
```

```figure
type: compare
caption: "Componente o hook?"
columns:
  - title: "Componente"
    items:
      - "Restituisce JSX"
      - "Mostra qualcosa"
      - "Il nome inizia con una maiuscola"
  - title: "Hook personalizzato"
    items:
      - "Restituisce valori o funzioni"
      - "Condivide logica"
      - "Il nome inizia con use"
```

## Regole

- Chiama gli hook solo al livello principale di un componente o di un altro hook.
- Chiamalo `use...` così gli strumenti controllano le regole.
- Condividi logica, non stato: due componenti con lo stesso hook non condividono valori.

## Errori comuni

- Estrarre un hook per codice usato una sola volta, prima che serva.
- Chiamare hook dentro `if` o cicli.
- Aspettarsi che due componenti condividano lo stato solo perché usano lo stesso hook.

## Provalo tu stesso

Scrivi `useLocalStorage(key, initial)` che funzioni come `useState` ma salvi il valore in `localStorage`.
