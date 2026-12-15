---
title: "Context"
summary: 'Il contesto condivide un valore con tutti i componenti sottostanti, senza passare props a ogni livello.'
---

## Salta i livelli intermedi

Passare una prop attraverso cinque componenti che non la usano è faticoso. Il **contesto** permette a un provider di condividere un valore, e qualsiasi componente sotto può leggerlo.

```jsx
import { createContext, useContext, useState } from 'react';

const ThemeContext = createContext('light');

function App() {
  const [theme, setTheme] = useState('dark');
  return (
    <ThemeContext.Provider value={theme}>
      <Toolbar />
      <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
        Switch
      </button>
    </ThemeContext.Provider>
  );
}

function Toolbar() {
  return <ThemedButton />;           // no props passed through
}

function ThemedButton() {
  const theme = useContext(ThemeContext);
  return <button className={theme}>I am {theme}</button>;
}
```

```figure
type: flow
caption: "Il contesto in tre passi."
items:
  - label: "createContext"
    note: "Crea il canale."
    icon: code
  - label: "Provider"
    note: "Mettici un valore."
    icon: box
  - label: "useContext"
    note: "Leggilo ovunque sotto."
    icon: check
```

```figure
type: compare
caption: "Props o contesto?"
columns:
  - title: "Props"
    items:
      - "Flusso di dati chiaro"
      - "Facile da seguire"
      - "Il migliore di default"
  - title: "Contesto"
    items:
      - "Condiviso da molti componenti"
      - "Tema, lingua, utente corrente"
      - "Evita di passare props ovunque"
```

Quando il valore del contesto cambia, tutti i componenti che lo leggono si ri-renderizzano. Tieni il contesto piccolo e mirato.

## Errori comuni

- Usare il contesto per tutto. Inizia con le props.
- Mettere un oggetto nuovo in `value` a ogni render, il che ri-renderizza tutti i lettori.
- Leggere il contesto senza Provider e ricevere il valore predefinito a sorpresa.

## Provalo tu stesso

Crea un `LanguageContext` con "en" e "es", un pulsante per cambiarlo e due componenti lontani che mostrino un saluto nella lingua scelta.
