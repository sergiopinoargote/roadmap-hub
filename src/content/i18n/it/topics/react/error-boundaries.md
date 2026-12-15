---
title: "Error boundary"
summary: 'Un error boundary cattura gli errori nei componenti sottostanti e mostra un''alternativa, invece di una pagina vuota.'
---

## Non lasciare che un bug svuoti la pagina

Se un componente lancia un errore durante il render, React rimuove l'intero schermo. Un **error boundary** avvolge una parte dell'albero, cattura l'errore e mostra un'alternativa.

```jsx
import { Component } from 'react';

class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('Caught', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function App() {
  return (
    <ErrorBoundary fallback={<p>Something went wrong.</p>}>
      <Dashboard />
    </ErrorBoundary>
  );
}
```

```figure
type: flow
caption: "Cosa fa il boundary."
items:
  - label: "Il figlio lancia un errore"
    note: "Errore durante il render."
    icon: warning
  - label: "Il boundary lo cattura"
    note: "Niente si rompe."
    icon: box
  - label: "Appare l'alternativa"
    note: "L'utente vede un messaggio."
    icon: check
```

```figure
type: compare
caption: "Cosa cattura un boundary."
columns:
  - title: "Cattura"
    items:
      - "Errori durante il render"
      - "Errori nei metodi del ciclo di vita"
      - "Errori nei costruttori dei figli"
  - title: "Non cattura"
    items:
      - "Errori nei gestori di eventi"
      - "Codice asincrono come fetch"
      - "Errori del boundary stesso"
```

Usa `try...catch` per eventi e codice asincrono. Molte app usano la libreria `react-error-boundary` invece di scrivere la classe a mano.

## Errori comuni

- Un solo boundary in cima. Aggiungine di più piccoli attorno alle parti rischiose.
- Un'alternativa senza modo di recuperare. Aggiungi un pulsante per riprovare.
- Aspettarsi che catturi errori dentro i gestori di clic.

## Provalo tu stesso

Crea un componente che lanci un errore quando si preme un pulsante (con lo stato), avvolgilo in un boundary e mostra un pulsante "Try again" che lo ripristini.
