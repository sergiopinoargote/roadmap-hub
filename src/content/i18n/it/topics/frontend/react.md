---
title: "Un framework per la UI"
summary: 'React costruisce interfacce con piccoli pezzi riutilizzabili chiamati componenti. Quando i dati cambiano, React aggiorna lo schermo per te.'
---

## Costruisci schermate con dei pezzi

Una pagina web è fatta di parti che si ripetono: pulsanti, schede, menu. In React ogni parte è un **componente**, una funzione che restituisce cosa mostrare. Costruisci piccoli componenti e li metti insieme come mattoncini.

```figure
type: layers
caption: "Componenti dentro componenti."
items:
  - label: App
    note: L'intera pagina.
    icon: browser
  - label: ProductList
    note: Un elenco di schede.
    icon: box
  - label: ProductCard
    note: Una scheda, riutilizzata più volte.
    icon: file
  - label: Button
    note: Il pezzo più piccolo.
    icon: check
```

## Il tuo primo componente

```jsx
function Greeting({ name }) {
  return <h1>Ciao, {name}!</h1>;
}

function App() {
  return (
    <div>
      <Greeting name="Ana" />
      <Greeting name="Luis" />
    </div>
  );
}
```

`name` è una **prop**: un valore passato, come un argomento di una funzione. Lo stesso componente mostra risultati diversi.

## Stato: dati che cambiano

```jsx
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount(count + 1)}>
      Clic: {count}
    </button>
  );
}
```

`useState(0)` ti dà il valore attuale e una funzione per cambiarlo. Quando chiami `setCount`, React ridisegna il componente con il nuovo valore.

```figure
type: flow
caption: "Come reagisce React al cambiamento."
items:
  - label: L'utente clicca
    note: Parte un evento.
    icon: user
  - label: Cambi lo stato
    note: setCount(count + 1)
    icon: code
  - label: React ripete il rendering
    note: Esegue di nuovo il tuo componente.
    icon: gear
  - label: Lo schermo si aggiorna
    note: Solo ciò che è cambiato.
    icon: browser
```

## Mostrare un elenco

```jsx
const fruits = ['mela', 'pera', 'prugna'];

function FruitList() {
  return (
    <ul>
      {fruits.map((fruit) => (
        <li key={fruit}>{fruit}</li>
      ))}
    </ul>
  );
}
```

## Props verso il basso, eventi verso l'alto

```figure
type: compare
caption: "Chi possiede cosa."
columns:
  - title: Props
    items:
      - Passano dal genitore al figlio
      - Sola lettura
      - Configurano un componente
  - title: Stato
    items:
      - Vive dentro un componente
      - Cambia con una funzione
      - Provoca un nuovo rendering
```

## Errori comuni

- Cambiare lo stato direttamente, come `count = count + 1`. Usa sempre la funzione che lo cambia.
- Dimenticare la `key` quando mostri elenchi.
- Iniziare il nome di un componente con una lettera minuscola. I componenti iniziano con la maiuscola.

## Provalo tu stesso

Crea un componente `LikeButton` che mostri un cuore e un numero. Ogni clic aggiunge un mi piace. Usalo tre volte in una pagina per vedere che ogni copia ha il suo conteggio.
