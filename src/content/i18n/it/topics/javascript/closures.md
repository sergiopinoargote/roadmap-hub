---
title: "Closure"
summary: 'Una closure è una funzione che ricorda le variabili del luogo in cui è stata creata, anche dopo che quel luogo è terminato.'
---

## Una funzione con memoria

Quando crei una funzione dentro un'altra, quella interna mantiene l'accesso alle variabili di quella esterna. Questa memoria si chiama **closure**.

```figure
type: layers
caption: "La funzione interna porta con sé il suo ambiente."
items:
  - label: "Funzione esterna"
    note: "Crea count."
    icon: box
  - label: "Funzione interna"
    note: "Usa count più tardi."
    icon: gear
  - label: "Closure"
    note: "Il legame tra le due."
    icon: lock
```

```js
function makeCounter() {
  let count = 0;            // private to this call
  return function () {
    count += 1;
    return count;
  };
}

const a = makeCounter();
const b = makeCounter();

console.log(a(), a(), a());  // 1 2 3
console.log(b());            // 1  (its own count)
```

Ogni chiamata a `makeCounter` crea un nuovo `count` separato. Nessuno dall'esterno può toccarlo, quindi è privato.

## Le closure rendono flessibili le funzioni

```js
function makeMultiplier(factor) {
  return (n) => n * factor;
}

const double = makeMultiplier(2);
const triple = makeMultiplier(3);

console.log(double(5));  // 10
console.log(triple(5));  // 15
```

```figure
type: flow
caption: "Una fabbrica di funzioni."
items:
  - label: "makeMultiplier(2)"
    note: "Ricorda factor = 2."
    icon: user
  - label: "Restituisce una funzione"
    note: "Pronta da usare dopo."
    icon: gear
  - label: "double(5)"
    note: "Dà 10."
    icon: check
```

## Errori comuni

- Aspettarsi che una closure copi il valore. Mantiene la variabile, quindi vede le modifiche successive.
- Creare closure dentro grandi cicli e tenere in vita molti dati per sbaglio.
- Usare `var` nei cicli con callback. Usa `let`.

## Provalo tu stesso

Scrivi `makeGreeter(greeting)` che restituisca una funzione che riceve un nome e restituisce `greeting + ", " + name`. Crea due salutatori e usali.
