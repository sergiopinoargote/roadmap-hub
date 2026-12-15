---
title: 'Context'
summary: 'Context shares a value with every component below it, without passing props through each level.'
resources:
  - type: docs
    title: 'Passing data deeply with context'
    url: https://react.dev/learn/passing-data-deeply-with-context
  - type: docs
    title: 'Managing state'
    url: https://react.dev/learn/managing-state
---

## Skip the middle layers

Passing a prop through five components that do not use it is tiring. **Context** lets a provider share a value, and any component below can read it.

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
caption: "Context in three steps."
items:
  - label: "createContext"
    note: "Create the channel."
    icon: code
  - label: "Provider"
    note: "Put a value in it."
    icon: box
  - label: "useContext"
    note: "Read it anywhere below."
    icon: check
```

```figure
type: compare
caption: "Props or context?"
columns:
  - title: "Props"
    items:
      - "Clear data flow"
      - "Easy to follow"
      - "Best by default"
  - title: "Context"
    items:
      - "Shared by many components"
      - "Theme, language, current user"
      - "Avoids prop drilling"
```

When the context value changes, all components that read it re-render. Keep the context small and focused.

## Common mistakes

- Using context for everything. Start with props.
- Putting a new object in `value` on every render, which re-renders all readers.
- Reading context without a Provider and getting the default value by surprise.

## Try it yourself

Create a `LanguageContext` with "en" and "es", a button to switch it, and two distant components that show a greeting in the chosen language.
