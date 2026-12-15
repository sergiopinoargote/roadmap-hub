---
title: "Props"
summary: 'Le props sono gli input di un componente. Il genitore le passa in giù e il figlio le legge soltanto.'

---

## Input per i componenti

Le props funzionano come gli argomenti di una funzione. Le scrivi come attributi e il componente le riceve come un oggetto.

```jsx
function Button({ label, onClick, disabled = false }) {
  return (
    <button onClick={onClick} disabled={disabled}>
      {label}
    </button>
  );
}

function App() {
  return <Button label="Save" onClick={() => alert('Saved')} />;
}

function Card({ title, children }) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  );
}
```

```figure
type: flow
caption: "I dati scorrono verso il basso."
items:
  - label: "Genitore"
    note: "Possiede i dati."
    icon: user
  - label: "Props"
    note: "Passate come attributi."
    icon: box
  - label: "Figlio"
    note: "Le legge e le mostra."
    icon: check
```

- Usa `children` per mettere contenuto dentro un componente.
- Dai a una prop un valore predefinito con `= valore`.
- Anche le funzioni possono essere props, come `onClick`.

```figure
type: compare
caption: "Props o stato?"
columns:
  - title: "Props"
    items:
      - "Arrivano dal genitore"
      - "Sola lettura"
      - "Cambiano quando cambia il genitore"
  - title: "Stato"
    items:
      - "Appartiene al componente"
      - "Si cambia con un setter"
      - "Le modifiche provocano un re-render"
```

## Errori comuni

- Modificare una prop dentro il figlio. Le props sono di sola lettura.
- Passare un oggetto intero quando il figlio ha bisogno di un solo campo.
- Chiamare la funzione con `onClick={fn()}` invece di `onClick={fn}`.

## Provalo tu stesso

Crea un componente `Avatar` con le props `name` e `size`, e una dimensione predefinita. Usalo tre volte con valori diversi.
