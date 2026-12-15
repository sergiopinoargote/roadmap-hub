---
title: "Componenti"
summary: 'Un componente è una funzione che restituisce una parte dello schermo. Costruisci le pagine combinando piccoli componenti.'

---

## Pezzi di una pagina

Un componente React è una funzione JavaScript il cui nome inizia con una maiuscola. Restituisce JSX che descrive cosa mostrare.

```jsx
function Greeting({ name }) {
  return <h1>Hello, {name}!</h1>;
}

function App() {
  return (
    <main>
      <Greeting name="Ana" />
      <Greeting name="Luis" />
    </main>
  );
}
```

```figure
type: layers
caption: "Una pagina è un albero di componenti."
items:
  - label: "App"
    note: "L'intera pagina."
    icon: browser
  - label: "Header, Main, Footer"
    note: "Sezioni grandi."
    icon: box
  - label: "Button, Card, Input"
    note: "Piccoli pezzi riutilizzabili."
    icon: code
```

Scrivi un componente una volta e usalo molte volte. Ogni uso può mostrare dati diversi.

```figure
type: compare
caption: "Un componente grande o tanti piccoli?"
columns:
  - title: "Un componente grande"
    items:
      - "Difficile da leggere"
      - "Difficile da riutilizzare"
      - "Molte cose cambiano insieme"
  - title: "Componenti piccoli"
    items:
      - "Un compito chiaro"
      - "Riutilizzabili"
      - "Facili da testare"
```

## Errori comuni

- Iniziare il nome di un componente con una minuscola. React lo legge come un tag HTML.
- Definire un componente dentro un altro. Viene ricreato a ogni render.
- Restituire due elementi affiancati senza un contenitore o `<>...</>`.

## Provalo tu stesso

Crea un componente `ProductCard` con nome e prezzo, e mostrane tre da un solo `App`.
