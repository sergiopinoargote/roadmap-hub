---
title: "Contexto"
summary: 'El contexto comparte un valor con todos los componentes de abajo, sin pasar props por cada nivel.'
---

## Salta las capas intermedias

Pasar una prop por cinco componentes que no la usan es agotador. El **contexto** permite que un proveedor comparta un valor, y cualquier componente de abajo puede leerlo.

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
caption: "El contexto en tres pasos."
items:
  - label: "createContext"
    note: "Crea el canal."
    icon: code
  - label: "Provider"
    note: "Pon un valor en él."
    icon: box
  - label: "useContext"
    note: "Léelo en cualquier lugar de abajo."
    icon: check
```

```figure
type: compare
caption: "¿Props o contexto?"
columns:
  - title: "Props"
    items:
      - "Flujo de datos claro"
      - "Fácil de seguir"
      - "Lo mejor por defecto"
  - title: "Contexto"
    items:
      - "Compartido por muchos componentes"
      - "Tema, idioma, usuario actual"
      - "Evita pasar props por todos lados"
```

Cuando el valor del contexto cambia, todos los componentes que lo leen vuelven a renderizar. Mantén el contexto pequeño y enfocado.

## Errores comunes

- Usar contexto para todo. Empieza con props.
- Poner un objeto nuevo en `value` en cada render, lo que re-renderiza a todos los lectores.
- Leer el contexto sin Provider y recibir el valor por defecto por sorpresa.

## Pruébalo tú mismo

Crea un `LanguageContext` con "en" y "es", un botón para cambiarlo y dos componentes lejanos que muestren un saludo en el idioma elegido.
