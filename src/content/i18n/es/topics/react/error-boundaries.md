---
title: "Error boundaries"
summary: 'Un error boundary captura errores en los componentes de debajo y muestra una alternativa, en lugar de una página en blanco.'
---

## No dejes que un fallo deje la página en blanco

Si un componente lanza un error al renderizar, React quita toda la pantalla. Un **error boundary** envuelve una parte del árbol, captura el error y muestra una alternativa.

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
caption: "Qué hace el boundary."
items:
  - label: "El hijo lanza un error"
    note: "Error durante el render."
    icon: warning
  - label: "El boundary lo captura"
    note: "Nada se rompe."
    icon: box
  - label: "Se muestra la alternativa"
    note: "El usuario ve un mensaje."
    icon: check
```

```figure
type: compare
caption: "Qué captura un boundary."
columns:
  - title: "Captura"
    items:
      - "Errores al renderizar"
      - "Errores en métodos de ciclo de vida"
      - "Errores en constructores de hijos"
  - title: "No captura"
    items:
      - "Errores en manejadores de eventos"
      - "Código asíncrono como fetch"
      - "Errores del propio boundary"
```

Usa `try...catch` para eventos y código asíncrono. Muchas apps usan la librería `react-error-boundary` en lugar de escribir la clase a mano.

## Errores comunes

- Un solo boundary en lo más alto. Añade otros más pequeños alrededor de las partes arriesgadas.
- Una alternativa sin forma de recuperarse. Añade un botón de reintentar.
- Esperar que capture errores dentro de manejadores de clic.

## Pruébalo tú mismo

Crea un componente que lance un error al pulsar un botón (con estado), envuélvelo en un boundary y muestra un botón "Try again" que lo reinicie.
