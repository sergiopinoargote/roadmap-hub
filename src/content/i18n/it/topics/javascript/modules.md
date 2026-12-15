---
title: "Moduli"
summary: 'I moduli dividono il codice in file che condividono solo ciò che scelgono di esportare. Così il codice resta ordinato e riutilizzabile.'
---

## Un file, uno scopo

Con i moduli ES, ogni file ha il proprio ambito. Ciò che fai `export` può essere importato da altri file.

```js
// math.js
export const PI = 3.14159;
export function area(r) {
  return PI * r * r;
}
export default function greet(name) {
  return 'Hello, ' + name;
}

// app.js
import greet, { area, PI } from './math.js';
import * as math from './math.js';

console.log(greet('Ana'), area(2), math.PI);
```

```figure
type: flow
caption: "Condividere codice tra file."
items:
  - label: "math.js"
    note: "Esporta area e PI."
    icon: file
  - label: "import"
    note: "Nomina ciò che ti serve."
    icon: code
  - label: "app.js"
    note: "Li usa."
    icon: check
```

```figure
type: compare
caption: "Export con nome o predefinito?"
columns:
  - title: "Export con nome"
    items:
      - "export const x"
      - "Si importa con { x }"
      - "Più di uno per file"
  - title: "Export predefinito"
    items:
      - "export default"
      - "Si importa con qualsiasi nome"
      - "Uno per file"
```

## Carica il codice quando serve

```js
// Load code only when needed
button.addEventListener('click', async () => {
  const { drawChart } = await import('./chart.js');
  drawChart();
});
```

In una pagina web, carica il file di ingresso con il tag `script` e l'attributo `type="module"`.

## Errori comuni

- Dimenticare l'estensione del file negli import del browser, come `./math.js`.
- Confondere `{ name }` per gli import con nome e `name` semplice per quelli predefiniti.
- Import circolari, in cui due file si importano a vicenda.

## Provalo tu stesso

Dividi un piccolo script in due file: uno che esporti una funzione `formatPrice` e uno che la importi e la usi.
