---
title: "La parola chiave this"
summary: 'this è l''oggetto su cui sta lavorando una funzione. Il suo valore dipende da come viene chiamata la funzione, non da dove è scritta.'
---

## Chi la chiama?

Dentro un metodo, `this` punta all'oggetto che sta **prima del punto** quando lo chiami. Se chiami la stessa funzione in un altro modo, `this` può cambiare.

```js
const user = {
  name: 'Ana',
  hello() {
    return 'Hi, ' + this.name;   // this = user
  },
};

console.log(user.hello());       // 'Hi, Ana'

const fn = user.hello;
// console.log(fn());            // this is lost: not 'Ana' anymore
```

```figure
type: flow
caption: "Come `this` ottiene il suo valore."
items:
  - label: "Chiami user.hello()"
    note: "L'oggetto prima del punto."
    icon: user
  - label: "this = user"
    note: "Fissato al momento della chiamata."
    icon: gear
  - label: "this.name"
    note: "Legge Ana."
    icon: check
```

## Sistemare un this perso

```js
const user = {
  name: 'Ana',
  hello() { return 'Hi, ' + this.name; },
};

const bound = user.hello.bind(user);
console.log(bound());            // 'Hi, Ana'

const timer = {
  name: 'Timer',
  start() {
    setTimeout(() => {
      console.log(this.name);    // arrow keeps this: 'Timer'
    }, 100);
  },
};
timer.start();
```

```figure
type: compare
caption: "Funzione normale o funzione freccia?"
columns:
  - title: "Funzione normale"
    items:
      - "this dipende dalla chiamata"
      - "Buona per i metodi degli oggetti"
      - "Può usare bind"
  - title: "Funzione freccia"
    items:
      - "Mantiene this dall'esterno"
      - "Buona per i callback"
      - "Non ha un proprio this"
```

## Errori comuni

- Passare un metodo come callback e perdere `this`. Usa `bind` o una funzione freccia.
- Usare una funzione freccia come metodo di un oggetto e aspettarsi che `this` sia l'oggetto.
- Usare `this` in una funzione semplice e ottenere `undefined` in modalità strict.

## Provalo tu stesso

Crea un oggetto `counter` con `count` e `increase()`. Passa `counter.increase` a `setTimeout`, guarda che si rompe e sistemalo con `bind`.
