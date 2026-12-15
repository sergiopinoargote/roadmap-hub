---
title: "TypeScript"
summary: 'TypeScript è JavaScript con i tipi. Trova molti errori mentre scrivi il codice, prima che la pagina venga eseguita.'
---

## JavaScript che si controlla da solo

TypeScript è JavaScript più i **tipi**: etichette che dicono di che genere è un valore. Il tuo editor ti avvisa subito degli errori, come usare un numero dove serve un testo.

```figure
type: flow
caption: "TypeScript viene controllato e poi diventa JavaScript."
items:
  - label: Scrivi TypeScript
    note: Un file .ts con i tipi.
    icon: code
  - label: Il compilatore lo controlla
    note: Trova gli errori presto.
    icon: check
  - label: Produce JavaScript
    note: I tipi vengono rimossi.
    icon: file
  - label: Il browser lo esegue
    note: I browser conoscono solo JavaScript.
    icon: browser
```

## Aggiungi i tipi a variabili e funzioni

```ts
let name: string = 'Ana';
let age: number = 30;
let isStudent: boolean = true;
let hobbies: string[] = ['musica', 'calcio'];

function add(a: number, b: number): number {
  return a + b;
}

add(2, 3);      // va bene
add(2, '3');    // errore: '3' non è un numero
```

L'errore compare nel tuo editor mentre scrivi. In JavaScript normale `2 + '3'` darebbe `'23'` in silenzio.

## Descrivi la forma di un oggetto

```ts
interface User {
  id: number;
  name: string;
  email?: string;   // il ? significa opzionale
}

function greet(user: User): string {
  return 'Ciao, ' + user.name;
}

greet({ id: 1, name: 'Ana' });          // va bene
greet({ id: 2 });                       // errore: manca name
```

## Lascia che TypeScript indovini

```ts
const count = 10;            // TypeScript sa che è un numero
const names = ['Ana', 'Luis']; // string[]
```

Non devi scrivere un tipo dappertutto. Aggiungi i tipi ai parametri delle funzioni e ai dati che arrivano da fuori.

## Un valore che può essere una di più cose

```ts
type Status = 'loading' | 'success' | 'error';

function show(status: Status) {
  if (status === 'loading') return 'Attendi, per favore';
  if (status === 'success') return 'Fatto';
  return 'Qualcosa è andato storto';
}

show('success');   // va bene
show('finished');  // errore: non è uno dei tre
```

```figure
type: compare
caption: "Cosa ti danno i tipi."
columns:
  - title: JavaScript normale
    items:
      - Gli errori emergono in esecuzione
      - Gli errori di battitura nelle proprietà passano
      - Meno aiuto dall'editor
  - title: TypeScript
    items:
      - Gli errori emergono mentre scrivi
      - Gli errori di battitura vengono trovati
      - Ottimo completamento automatico
```

## Inizia a usarlo

```bash
npm install -D typescript
npx tsc --init      # crea tsconfig.json
npx tsc             # controlla e compila i tuoi file
```

Strumenti come Vite eseguono TypeScript per te senza configurazione extra.

## Errori comuni

- Usare `any` dappertutto. Spegne il controllo.
- Pensare che i tipi esistano in esecuzione. Vengono rimossi, quindi non possono controllare da soli i dati che arrivano da un server.
- Litigare con il compilatore invece di leggere il suo messaggio. L'errore di solito indica un problema reale.

## Provalo tu stesso

Crea una `interface Product` con `name`, `price` e una `description` opzionale, e una funzione `formatPrice(product: Product)` che restituisca un testo come `"Libro: 12.5 EUR"`. Prova a passarle un oggetto sbagliato e leggi l'errore.
