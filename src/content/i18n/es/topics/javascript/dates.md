---
title: "Fechas y hora"
summary: 'Las fechas en JavaScript tienen algunas trampas: los meses empiezan en 0 y las zonas horarias importan. Aprende la forma segura de crearlas, compararlas y mostrarlas.'
---

## Crear y usar fechas

`new Date()` da el momento actual. Restar dos fechas da los milisegundos entre ellas.

```js
const now = new Date();
const birthday = new Date('2000-05-17T00:00:00Z');   // ISO string

console.log(now.getFullYear());        // e.g. 2026
console.log(now.getMonth());           // 0 to 11 (0 = January!)
console.log(birthday.toISOString());   // '2000-05-17T00:00:00.000Z'

const tomorrow = new Date(now);
tomorrow.setDate(now.getDate() + 1);

const diffMs = tomorrow - now;
console.log(diffMs / (1000 * 60 * 60 * 24)); // about 1 (days)
```

```figure
type: flow
caption: "Una fecha va del almacenamiento a la pantalla."
items:
  - label: "Guardar"
    note: "Texto ISO, en UTC."
    icon: database
  - label: "Objeto Date"
    note: "Analizar y comparar."
    icon: code
  - label: "Mostrar"
    note: "Dar formato al usuario."
    icon: browser
```

## Muestra fechas para personas

Deja que `Intl` formatee las fechas en el idioma y la zona horaria del lector. No necesitas escribir el formato a mano.

```js
const date = new Date('2026-12-15T10:30:00Z');

console.log(date.toLocaleDateString('es-ES'));   // 15/12/2026
console.log(date.toLocaleDateString('en-US'));   // 12/15/2026

const fmt = new Intl.DateTimeFormat('it-IT', {
  dateStyle: 'full',
  timeZone: 'Europe/Rome',
});
console.log(fmt.format(date));   // martedì 15 dicembre 2026
```

```figure
type: compare
caption: "¿Seguro o arriesgado?"
columns:
  - title: "Hábitos seguros"
    items:
      - "Guardar texto ISO en UTC"
      - "Formatear con Intl"
      - "Comparar con getTime()"
  - title: "Hábitos arriesgados"
    items:
      - "Analizar formatos de texto propios"
      - "Olvidar que los meses empiezan en 0"
      - "Ignorar las zonas horarias"
```

## Errores comunes

- Pensar que `getMonth()` devuelve 1 para enero. Devuelve 0.
- Analizar textos como `"12/15/2026"` que los navegadores leen distinto.
- Usar `setDate` en el mismo objeto que aún necesitas. Haz una copia antes.

## Pruébalo tú mismo

Escribe una función `daysUntil(dateText)` que devuelva cuántos días faltan hasta una fecha, usando texto ISO como `"2027-01-01"`.
