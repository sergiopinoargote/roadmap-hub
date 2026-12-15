---
title: "Map e Set"
summary: 'Map conserva coppie chiave-valore con qualsiasi tipo di chiave. Set conserva valori unici. Entrambi sono pensati per ricerche veloci.'
---

## Due collezioni utili

Gli oggetti e gli array normali fanno molti lavori, ma `Map` e `Set` ne fanno meglio due: cercare per chiave e conservare valori unici.

```figure
type: compare
caption: "Map e Set."
columns:
  - title: "Map"
    items:
      - "Coppie chiave e valore"
      - "Le chiavi possono essere di qualsiasi tipo"
      - "Ricorda l'ordine di inserimento"
  - title: "Set"
    items:
      - "Solo valori"
      - "Ogni valore compare una volta"
      - "Controllo has() veloce"
```

```js
const ages = new Map();
ages.set('Ana', 31);
ages.set('Luis', 17);

console.log(ages.get('Ana'));   // 31
console.log(ages.has('Eva'));   // false
console.log(ages.size);         // 2

for (const [name, age] of ages) {
  console.log(name, age);
}
```

## Rimuovi i duplicati in una riga

```js
const tags = ['js', 'css', 'js', 'html', 'css'];
const unique = [...new Set(tags)];
console.log(unique);            // ['js', 'css', 'html']

const seen = new Set();
seen.add(1).add(2).add(1);
console.log(seen.size);         // 2
console.log(seen.has(2));       // true
```

```figure
type: flow
caption: "Eliminare i duplicati da un elenco."
items:
  - label: "Array con ripetizioni"
    note: "js, css, js, css"
    icon: box
  - label: "new Set(array)"
    note: "Tiene solo i valori unici."
    icon: gear
  - label: "[...set]"
    note: "Di nuovo un array."
    icon: check
```

## Errori comuni

- Usare `map[key]` su una Map. Usa `get` e `set`.
- Usare un oggetto come chiave in un oggetto normale. Diventa il testo `[object Object]`.
- Usare `.length` su una Map o Set. Usa `.size`.

## Provalo tu stesso

Conta quante volte compare ogni parola in `"to be or not to be"` usando una `Map`.
