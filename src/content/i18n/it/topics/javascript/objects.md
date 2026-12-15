---
title: "Oggetti e prototipi"
summary: 'Gli oggetti raggruppano valori e azioni collegati sotto dei nomi. Ogni oggetto può anche ereditare da un altro tramite il suo prototipo.'
---

## Valori con nome, insieme

Un oggetto conserva delle **proprietà**: nomi con valori. È il modo migliore per descrivere una cosa, come un utente o un prodotto.

```js
const user = {
  name: 'Ana',
  age: 31,
  greet() {
    return 'Hi, I am ' + this.name;
  },
};

console.log(user.name);       // 'Ana'
console.log(user['age']);     // 31
user.city = 'Lima';           // add a property
delete user.age;              // remove one
console.log(Object.keys(user));    // ['name', 'greet', 'city']
```

## Prototipi: oggetti che ereditano da oggetti

Se chiedi a un oggetto qualcosa che non ha, JavaScript lo cerca nel suo **prototipo**, poi nel prototipo di quello, e così via. Questa catena è il modo in cui si condividono metodi come `.toString()`.

```figure
type: layers
caption: "La catena dei prototipi, dallo specifico al generale."
items:
  - label: "dog"
    note: "Ha bark."
    icon: box
  - label: "animal"
    note: "Ha eat."
    icon: box
  - label: "Object.prototype"
    note: "Ha toString e altro."
    icon: globe
```

```js
const animal = {
  eat() { return 'eating'; },
};

const dog = Object.create(animal);
dog.bark = () => 'woof';

console.log(dog.bark());  // 'woof'
console.log(dog.eat());   // 'eating' (found on the prototype)
```

```figure
type: compare
caption: "Due modi per leggere una proprietà."
columns:
  - title: "Notazione con punto"
    items:
      - "user.name"
      - "Il nome è fisso nel codice"
      - "La più comune"
  - title: "Notazione con parentesi"
    items:
      - "user[\"name\"]"
      - "Il nome può essere una variabile"
      - "Serve per nomi strani"
```

## Errori comuni

- Confrontare oggetti con `===`. Due oggetti con lo stesso contenuto non sono uguali.
- Leggere una proprietà di `undefined`. Usa `user?.address?.city` per stare al sicuro.
- Usare una funzione freccia come metodo e poi usare `this` al suo interno.

## Provalo tu stesso

Crea un oggetto `book` con titolo, autore e un metodo `describe()` che restituisca una frase. Aggiungi una nuova proprietà dopo averlo creato.
