---
title: 'JSX'
summary: 'JSX permette di scrivere markup dentro JavaScript. Somiglia a HTML ma segue poche regole, come chiudere ogni tag e usare className.'
---

## Cos'è JSX

Un componente React è una funzione JavaScript che restituisce ciò che deve apparire sullo schermo. JSX è la sintassi che ti permette di scrivere quel risultato come markup, accanto alla logica che lo decide.

I browser non capiscono JSX. Uno strumento di build lo trasforma in normale JavaScript prima che la pagina giri.

```figure
type: flow
caption: "JSX è ciò che scrivi. Il browser vede solo il risultato."
items:
  - label: Scrivi JSX
    note: Markup dentro una funzione JavaScript.
    icon: code
  - label: Lo strumento di build lo compila
    note: Vite, Babel o SWC trasformano ogni tag in una chiamata di funzione.
    icon: gear
  - label: React crea gli elementi
    note: Semplici oggetti che descrivono lo schermo.
    icon: box
  - label: React aggiorna la pagina
    note: Solo le parti che sono cambiate.
    icon: browser
```

L'idea chiave: il markup e la logica che lo controlla stanno insieme perché cambiano insieme. Un pulsante e il codice che gestisce il suo clic vivono nello stesso posto.

## JSX non è HTML

JSX somiglia a HTML, ma segue regole più rigorose.

```figure
type: compare
caption: "Stessa pagina, due modi di scriverla. JSX è HTML con le regole di JavaScript."
columns:
  - title: HTML
    items:
      - class="box"
      - onclick="save()"
      - <br> senza tag di chiusura
  - title: JSX
    items:
      - className="box"
      - onClick={save}
      - <br /> sempre chiuso
```

Ci sono quattro regole da ricordare:

1. **Restituisci un solo elemento radice.** Racchiudi i fratelli in un genitore o in un frammento vuoto `<>...</>`.
2. **Chiudi ogni tag.** Scrivi `<img />` e `<br />`, non `<img>`.
3. **Usa nomi in camelCase.** `className` invece di `class`, `onClick` invece di `onclick`, `htmlFor` invece di `for`.
4. **Usa le graffe per JavaScript.** Tutto ciò che sta dentro `{ }` è un'espressione che React valuta.

## Mostrare valori

Le graffe ti permettono di mettere JavaScript dentro il markup.

```jsx
function Greeting({ name }) {
  const hour = new Date().getHours();
  const moment = hour < 12 ? 'giorno' : 'pomeriggio';

  return (
    <h1 className="title">
      Buon {moment}, {name}!
    </h1>
  );
}

// <Greeting name="Ana" /> mostra: Buon giorno, Ana!
```

Dentro le graffe puoi mettere variabili, chiamate di funzione e condizioni come l'operatore ternario `a ? b : c`. Non puoi mettere istruzioni come `if` o `for` direttamente dentro il markup.

## Mostrare una lista

Per mostrare molti elementi, trasforma un array in una lista di elementi con `map`.

```figure
type: flow
caption: "map trasforma ogni dato in un elemento."
items:
  - label: Un array di dati
    note: Tre argomenti.
    icon: database
  - label: map()
    note: Viene eseguita una volta per elemento.
    icon: gear
  - label: Una lista di elementi li
    note: Uno per dato, ciascuno con la sua key.
    icon: browser
```

```jsx
const topics = [
  { id: 'html', name: 'HTML' },
  { id: 'css', name: 'CSS' },
  { id: 'js', name: 'JavaScript' },
];

function TopicList() {
  return (
    <ul>
      {topics.map((topic) => (
        <li key={topic.id}>{topic.name}</li>
      ))}
    </ul>
  );
}
```

La `key` dice a React quale elemento è quale, così può aggiornare la lista senza rifarla tutta. Usa un id stabile, non la posizione nell'array.

## Errori comuni

- Scrivere `class="box"`. Deve essere `className="box"`.
- Dimenticare la `key` quando mostri una lista. React mostra un avviso nella console.
- Restituire due elementi affiancati senza un genitore.
- Mettere un oggetto dentro le graffe come figlio, come `{user}`. Mostra un campo: `{user.name}`.

## Provalo tu stesso

Crea un componente `Profile` che riceve `name` e `skills` (un array di stringhe). Mostra il nome in un `<h2>` e le competenze in una lista. Se l'array è vuoto, mostra il testo "Ancora nessuna competenza" invece di una lista vuota.
