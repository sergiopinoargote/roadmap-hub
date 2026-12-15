---
title: "JavaScript"
summary: 'JavaScript è il linguaggio che fa reagire le pagine web: conserva valori, prende decisioni e cambia la pagina quando l''utente agisce.'
---

## Cosa fa JavaScript

L'HTML dà la struttura e il CSS dà lo stile. **JavaScript** dà il comportamento: un menu che si apre, un modulo che controlla ciò che scrivi, un contatore che sale quando clicchi.

```figure
type: layers
caption: "I tre linguaggi del web."
items:
  - label: JavaScript
    note: Cosa succede quando clicchi.
    icon: gear
  - label: CSS
    note: Che aspetto ha.
    icon: browser
  - label: HTML
    note: Cosa c'è nella pagina.
    icon: file
```

## Variabili: scatole con un nome

```js
const name = 'Ana';       // non si può riassegnare
let score = 0;            // può cambiare dopo

score = score + 10;
console.log(name, score); // Ana 10
```

Usa `const` di default. Usa `let` solo quando il valore deve cambiare. `console.log` scrive nella console (premi `F12` per aprirla).

## Valori che userai ogni giorno

```js
const age = 30;                 // numero
const city = 'Roma';            // string (testo)
const isStudent = true;         // booleano (true o false)
const hobbies = ['musica', 'calcio']; // array (un elenco)
const user = { name: 'Ana', age: 30 }; // oggetto (valori con nome)

console.log(hobbies[0]);   // musica
console.log(user.name);    // Ana
```

## Prendere decisioni

```js
const hour = 15;

if (hour < 12) {
  console.log('Buongiorno');
} else {
  console.log('Buon pomeriggio');
}
```

## Funzioni: ricette riutilizzabili

```figure
type: flow
caption: "Una funzione riceve dati, lavora e restituisce un risultato."
items:
  - label: Ingresso
    note: I valori che le dai.
    icon: user
  - label: Funzione
    note: I passi che segue.
    icon: gear
  - label: Uscita
    note: Il valore che restituisce.
    icon: check
```

```js
function add(a, b) {
  return a + b;
}

const total = add(2, 3);
console.log(total); // 5
```

## Cicli: ripetere senza copiare

```js
const fruits = ['mela', 'pera', 'prugna'];

for (const fruit of fruits) {
  console.log('Mi piace la ' + fruit);
}
```

## Errori comuni

- Usare `=` quando volevi `===` per confrontare due valori.
- Dimenticare che gli array partono dalla posizione `0`.
- Cambiare il valore di una `const`.
- Sbagliare il nome di una variabile. JavaScript vede `Name` e `name` come diversi.

## Provalo tu stesso

Apri la console del browser con `F12`. Crea una `const` con il tuo nome e una funzione `greet(name)` che restituisca `'Ciao, ' + name`. Chiamala e stampa il risultato.
