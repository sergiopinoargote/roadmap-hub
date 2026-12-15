---
title: "Classi"
summary: 'Una classe è un modello per creare molti oggetti simili. Riunisce i dati e le funzioni che lavorano con essi.'
---

## Un modello per gli oggetti

Se ti servono molti utenti, molti cani o molti prodotti, una **classe** ti permette di descriverli una volta e creare quanti oggetti vuoi con `new`.

```figure
type: flow
caption: "Dalla classe all'oggetto."
items:
  - label: "class Dog"
    note: "Il progetto."
    icon: file
  - label: "new Dog(\"Rex\")"
    note: "Costruisce un oggetto."
    icon: gear
  - label: "rex"
    note: "Un oggetto con i suoi dati."
    icon: check
```

```js
class Animal {
  constructor(name) {
    this.name = name;
  }

  speak() {
    return this.name + ' makes a sound';
  }
}

class Dog extends Animal {
  speak() {
    return this.name + ' barks';
  }
}

const rex = new Dog('Rex');
console.log(rex.speak());   // 'Rex barks'
```

- `constructor` viene eseguito quando usi `new`. Prepara qui i dati.
- `extends` fa ereditare una classe da un'altra.
- `this` è l'oggetto su cui si sta lavorando.

## Campi privati e metodi statici

```js
class Counter {
  #value = 0;              // private field

  increment() {
    this.#value += 1;
    return this.#value;
  }

  static from(n) {         // called on the class itself
    const c = new Counter();
    for (let i = 0; i < n; i++) c.increment();
    return c;
  }
}

const c = new Counter();
c.increment();
// c.#value;  // Error: private
```

```figure
type: compare
caption: "Di istanza o statico?"
columns:
  - title: "Metodo di istanza"
    items:
      - "Si chiama su un oggetto: rex.speak()"
      - "Usa this"
      - "Uno per oggetto"
  - title: "Metodo statico"
    items:
      - "Si chiama sulla classe: Counter.from(3)"
      - "Non serve un oggetto"
      - "Aiuti e fabbriche"
```

## Errori comuni

- Dimenticare `new`. La classe non si può chiamare come una funzione normale.
- Dimenticare `super(...)` nel costruttore di una classe figlia che ha un proprio costruttore.
- Usare l'ereditarietà dappertutto. Spesso basta una funzione o un oggetto semplice.

## Provalo tu stesso

Crea una classe `BankAccount` con un saldo privato, `deposit(amount)` e `getBalance()`. Fai in modo che `deposit` ignori i numeri negativi.
