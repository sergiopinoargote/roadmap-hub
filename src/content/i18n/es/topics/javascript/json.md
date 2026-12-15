---
title: "JSON"
summary: 'JSON es un formato de texto simple para guardar y enviar datos. JavaScript convierte objetos a texto JSON y de vuelta con dos funciones.'
---

## Datos como texto

Los servidores y archivos no pueden guardar objetos de JavaScript directamente. Usan **JSON**: texto plano que parece un objeto, con comillas dobles en cada clave.

```figure
type: flow
caption: "Los objetos viajan como texto."
items:
  - label: "Objeto"
    note: "Vive en tu código."
    icon: box
  - label: "JSON.stringify"
    note: "Lo convierte en texto."
    icon: gear
  - label: "Texto"
    note: "Guardado o enviado."
    icon: file
  - label: "JSON.parse"
    note: "Lo convierte de vuelta."
    icon: check
```

```js
const user = { name: 'Ana', age: 31, tags: ['dev', 'it'] };

const text = JSON.stringify(user);
console.log(text);   // '{"name":"Ana","age":31,"tags":["dev","it"]}'

const back = JSON.parse(text);
console.log(back.name);   // 'Ana'

console.log(JSON.stringify(user, null, 2));  // pretty, 2 spaces
```

## Maneja entradas incorrectas

`JSON.parse` lanza un error cuando el texto no es JSON válido. Protégelo siempre cuando el texto viene de fuera.

```js
function safeParse(text, fallback = null) {
  try {
    return JSON.parse(text);
  } catch {
    return fallback;
  }
}

console.log(safeParse('{"ok": true}'));   // { ok: true }
console.log(safeParse('oops', {}));       // {}

const copy = JSON.parse(JSON.stringify({ a: 1, d: new Date() }));
console.log(typeof copy.d);   // 'string' (dates become text)
```

```figure
type: compare
caption: "JSON no es exactamente JavaScript."
columns:
  - title: "Objeto de JavaScript"
    items:
      - "Las claves pueden no llevar comillas"
      - "Puede tener funciones y fechas"
      - "Se permiten comillas simples"
  - title: "JSON"
    items:
      - "Las claves necesitan comillas dobles"
      - "Solo texto, números, booleanos, null, arrays y objetos"
      - "Sin comentarios ni comas finales"
```

## Errores comunes

- Usar comillas simples dentro del texto JSON.
- Hacer parse sin `try...catch`.
- Esperar que fechas, funciones o `undefined` sobrevivan a `stringify`.

## Pruébalo tú mismo

Guarda una pequeña lista de tareas en `localStorage` como JSON, léela de nuevo e imprime el número de tareas.
