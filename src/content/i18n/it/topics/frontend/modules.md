---
title: "Moduli ES"
summary: 'I moduli dividono il codice JavaScript in piccoli file. Ogni file esporta ciò che condivide e importa ciò che gli serve.'
---

## Un file enorme è difficile

Quando tutto il tuo codice sta in un solo file, diventa lungo e disordinato. I **moduli** ti permettono di dividerlo in piccoli file, ognuno con un compito, e di collegarli con `export` e `import`.

```figure
type: flow
caption: "Un file condivide, un altro file usa."
items:
  - label: math.js
    note: Definisce ed esporta funzioni.
    icon: file
  - label: export
    note: Rende pubblica una funzione.
    icon: box
  - label: import
    note: La porta in un altro file.
    icon: code
  - label: main.js
    note: Usa la funzione.
    icon: check
```

## Esportare da un file

```js
// math.js
export function add(a, b) {
  return a + b;
}

export const PI = 3.14159;
```

## Importare in un altro file

```js
// main.js
import { add, PI } from './math.js';

console.log(add(2, 3)); // 5
console.log(PI);        // 3.14159
```

Il percorso inizia con `./` per un file nella stessa cartella.

## Esportazione predefinita

Un file può avere una cosa principale da condividere.

```js
// greet.js
export default function greet(name) {
  return 'Ciao, ' + name;
}
```

```js
// main.js
import greet from './greet.js';   // senza graffe

console.log(greet('Ana'));
```

```figure
type: compare
caption: "Due tipi di esportazione."
columns:
  - title: Esportazione con nome
    items:
      - export function add() {}
      - import { add } from './math.js'
      - Molte per file
  - title: Esportazione predefinita
    items:
      - export default greet
      - import greet from './greet.js'
      - Una per file
```

## Usare i moduli nel browser

Aggiungi `type="module"` al tag `script` che carica il tuo file, per esempio con `src="main.js"`.

Con `type="module"` il browser capisce `import` ed `export`. Il codice di un modulo è anche privato di default: le variabili non si propagano agli altri file.

## Errori comuni

- Dimenticare il `.js` nel percorso quando importi nel browser.
- Usare le graffe per un'importazione predefinita, o ometterle per un'importazione con nome.
- Aprire la pagina con un doppio clic sul file. I moduli richiedono un server locale, come quello che ti dà Vite.

## Provalo tu stesso

Crea `utils.js` con due funzioni esportate e importale entrambe in `main.js`. Carica `main.js` con `type="module"` usando un server locale.
