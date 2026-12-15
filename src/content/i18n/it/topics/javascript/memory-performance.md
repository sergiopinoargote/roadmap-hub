---
title: "Memoria e prestazioni"
summary: 'JavaScript pulisce la memoria per te, ma puoi comunque perderne o rendere il codice lento. Impara le cause abituali e le soluzioni semplici.'
---

## Come viene pulita la memoria

JavaScript ha un **garbage collector**. Rimuove i valori che nulla può più raggiungere. Una perdita avviene quando qualcosa punta ancora a dati che non ti servono più.

```figure
type: flow
caption: "Quando la memoria viene liberata."
items:
  - label: "Valore creato"
    note: "Lo usi."
    icon: box
  - label: "Niente punta a lui"
    note: "Irraggiungibile."
    icon: warning
  - label: "Raccolto"
    note: "Memoria liberata."
    icon: check
```

```js
// Memory leak: the listener keeps 'bigData' alive forever
function setup() {
  const bigData = new Array(1_000_000).fill('x');
  window.addEventListener('resize', () => console.log(bigData.length));
}

// Fix: remove the listener when you do not need it
function setupSafe() {
  const handler = () => console.log('resized');
  window.addEventListener('resize', handler);
  return () => window.removeEventListener('resize', handler);
}
```

## Fare meno lavoro

Le prestazioni spesso significano evitare lavoro ripetuto. Un **debounce** aspetta che l'utente smetta di scrivere prima di eseguire codice costoso.

```js
function debounce(fn, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

const onSearch = debounce((text) => console.log('Search', text), 300);
// typing fast calls onSearch many times, but it runs once, 300ms after the last key
```

```figure
type: layers
caption: "Fonti comuni di perdite."
items:
  - label: "Event listener"
    note: "Mai rimossi."
    icon: gear
  - label: "Timer"
    note: "setInterval mai fermato."
    icon: gear
  - label: "Variabili globali"
    note: "Tengono dati per sempre."
    icon: globe
  - label: "Cache grandi"
    note: "Crescono senza limite."
    icon: database
```

## Errori comuni

- Indovinare cosa è lento. Misura prima con la scheda Performance di DevTools.
- Dimenticare `clearInterval` e `removeEventListener`.
- Fare lavoro pesante dentro un ciclo quando potrebbe essere eseguito una volta fuori.

## Provalo tu stesso

Apri la scheda Performance di DevTools, registra un'interazione con la pagina e trova l'attività più lunga. Scrivi cosa l'ha causata.
