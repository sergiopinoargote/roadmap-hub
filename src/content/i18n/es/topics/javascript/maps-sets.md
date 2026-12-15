---
title: "Map y Set"
summary: 'Map guarda pares clave-valor con cualquier tipo de clave. Set guarda valores únicos. Ambos están pensados para búsquedas rápidas.'
---

## Dos colecciones útiles

Los objetos y arrays normales hacen muchos trabajos, pero `Map` y `Set` hacen mejor dos: buscar por clave y guardar valores únicos.

```figure
type: compare
caption: "Map y Set."
columns:
  - title: "Map"
    items:
      - "Pares clave y valor"
      - "Las claves pueden ser de cualquier tipo"
      - "Recuerda el orden de inserción"
  - title: "Set"
    items:
      - "Solo valores"
      - "Cada valor aparece una vez"
      - "Comprobación has() rápida"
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

## Quita duplicados en una línea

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
caption: "Quitar duplicados de una lista."
items:
  - label: "Array con repetidos"
    note: "js, css, js, css"
    icon: box
  - label: "new Set(array)"
    note: "Conserva solo los únicos."
    icon: gear
  - label: "[...set]"
    note: "De vuelta a array."
    icon: check
```

## Errores comunes

- Usar `map[key]` en un Map. Usa `get` y `set`.
- Usar un objeto como clave en un objeto normal. Se convierte en el texto `[object Object]`.
- Usar `.length` en un Map o Set. Usa `.size`.

## Pruébalo tú mismo

Cuenta cuántas veces aparece cada palabra en `"to be or not to be"` usando un `Map`.
