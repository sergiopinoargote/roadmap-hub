---
title: "TypeScript"
summary: 'TypeScript è JavaScript con i tipi. Trova gli errori mentre scrivi, prima che il codice venga eseguito.'
---

## JavaScript più tipi

Aggiungi **tipi** a variabili, parametri e risultati. L'editor ti avvisa quando un valore è del tipo sbagliato.

```ts
function greet(name: string, times: number = 1): string {
  return ('Hello, ' + name + '! ').repeat(times);
}

greet('Ana');        // ok
// greet(42);        // Error: number is not a string

interface User {
  id: number;
  name: string;
  email?: string;    // optional
}

const user: User = { id: 1, name: 'Ana' };

type Status = 'idle' | 'loading' | 'done';
let status: Status = 'idle';
// status = 'broken';  // Error: not an allowed value
```

```figure
type: flow
caption: "Da TypeScript al browser."
items:
  - label: "File .ts"
    note: "Scrivi i tipi."
    icon: file
  - label: "Compilatore"
    note: "Controlla e rimuove i tipi."
    icon: gear
  - label: "File .js"
    note: "Viene eseguito JavaScript normale."
    icon: browser
```

```figure
type: compare
caption: "Lo stesso bug, due mondi."
columns:
  - title: "JavaScript"
    items:
      - "L'errore appare durante l'esecuzione"
      - "Può vederlo un utente"
      - "Bug trovato tardi"
  - title: "TypeScript"
    items:
      - "L'errore appare nell'editor"
      - "Corretto prima del rilascio"
      - "Bug trovato presto"
```

## Consigli per iniziare

- Lascia che TypeScript deduca i tipi quando può. Scrivili su input e output delle funzioni.
- Usa `interface` o `type` per descrivere gli oggetti.
- Evita `any`. Spegne i controlli.

## Errori comuni

- Usare `any` dappertutto per zittire gli errori.
- Pensare che i tipi esistano a runtime. Vengono rimossi alla compilazione.
- Tipizzare troppo. Il codice semplice ha bisogno di poche annotazioni.

## Provalo tu stesso

Descrivi un `Product` con id, nome e prezzo. Scrivi `totalPrice(products: Product[]): number` e chiamala con un valore sbagliato per vedere l'errore.
