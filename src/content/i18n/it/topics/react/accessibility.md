---
title: "Accessibilità in React"
summary: 'Le app React accessibili funzionano con tastiera e screen reader. Parti da elementi HTML veri, etichette e gestione del focus.'
---

## Tutti possono usarla

Molte persone usano tastiera, screen reader o zoom. In React, gran parte dell'accessibilità deriva dall'usare l'elemento HTML giusto e dall'etichettare le cose.

```jsx
function Field() {
  const id = useId();
  return (
    <>
      <label htmlFor={id}>Email</label>
      <input id={id} type="email" autoComplete="email" />
    </>
  );
}

function IconButton({ onClick }) {
  return (
    <button onClick={onClick} aria-label="Close dialog">
      <CloseIcon aria-hidden="true" />
    </button>
  );
}

function Message({ text }) {
  return <p role="status">{text}</p>;   // announced by screen readers
}
```

```figure
type: layers
caption: "Abitudini che coprono la maggior parte dei casi."
items:
  - label: "Elementi veri"
    note: "button, a, label, nav."
    icon: code
  - label: "Etichette"
    note: "Ogni input e pulsante con icona."
    icon: file
  - label: "Tastiera"
    note: "Tab raggiunge tutto."
    icon: user
  - label: "Focus"
    note: "Spostalo nelle finestre di dialogo e indietro."
    icon: gear
```

```figure
type: compare
caption: "div o button?"
columns:
  - title: "div con onClick"
    items:
      - "Non riceve il focus"
      - "Niente tasti Invio o Spazio"
      - "Non annunciato come pulsante"
  - title: "button"
    items:
      - "Riceve il focus"
      - "Funziona con la tastiera"
      - "Annunciato correttamente"
```

## Errori comuni

- Elementi `div` cliccabili invece di pulsanti.
- Pulsanti con icona senza etichetta di testo.
- Rimuovere il contorno del focus senza un sostituto.

## Provalo tu stesso

Usa solo la tastiera (Tab, Maiusc+Tab, Invio) per percorrere una tua pagina. Annota tutto ciò che non riesci a raggiungere o a capire.
