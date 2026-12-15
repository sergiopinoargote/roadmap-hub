---
title: 'JSX'
summary: 'JSX permite escribir marcado dentro de JavaScript. Se parece a HTML pero sigue unas pocas reglas, como cerrar todas las etiquetas y usar className.'
figure:
  type: flow
  caption: 'Qué le pasa al JSX que escribes antes de llegar a la pantalla.'
  items:
    - label: 'Escribes JSX'
      note: 'Marcado que vive dentro de una función de JavaScript.'
    - label: 'La herramienta de compilación lo convierte'
      note: 'Vite, Babel o SWC transforman cada etiqueta en una llamada a función.'
    - label: 'React crea elementos'
      note: 'Objetos simples que describen lo que debe mostrar la pantalla.'
    - label: 'React actualiza la página'
      note: 'Cambia solo las partes del DOM que son diferentes.'
---

## Qué es JSX

Un componente de React es una función de JavaScript que devuelve lo que debe aparecer en pantalla. JSX es la sintaxis que te permite escribir ese resultado como marcado, junto a la lógica que lo decide. Los navegadores no entienden JSX, así que una herramienta de compilación lo convierte en JavaScript normal antes de ejecutar la página.

La idea clave: el marcado y la lógica que lo controla van juntos porque cambian juntos. Un botón y el código que gestiona su clic viven en el mismo lugar.

## Las reglas

JSX se parece a HTML, pero es más estricto:

1. **Devuelve un solo elemento raíz.** Envuelve los hermanos en un padre o en un fragmento vacío `<>...</>`.
2. **Cierra todas las etiquetas.** Escribe `<img />` y `<br />`, no `<img>`.
3. **Usa nombres en camelCase.** `className` en lugar de `class`, `onClick` en lugar de `onclick`, `htmlFor` en lugar de `for`.
4. **Usa llaves para JavaScript.** Todo lo que va dentro de `{ }` es una expresión que React evalúa.

## Ejemplo 1: mostrar valores

```jsx
function Greeting({ name }) {
  const hour = new Date().getHours();
  const moment = hour < 12 ? 'mañana' : 'día';

  return (
    <h1 className="title">
      Buen {moment}, {name}.
    </h1>
  );
}

// <Greeting name="Ana" /> muestra: Buen mañana, Ana.
```

Dentro de las llaves puedes poner variables, llamadas a funciones y condiciones como el ternario `a ? b : c`. No puedes poner sentencias como `if` o `for` directamente dentro del marcado.

## Ejemplo 2: mostrar una lista

```jsx
const topics = [
  { id: 'html', name: 'HTML' },
  { id: 'css', name: 'CSS' },
  { id: 'js', name: 'JavaScript' },
];

function TopicList() {
  return (
    <ul>
      {topics.map((topic) => (
        <li key={topic.id}>{topic.name}</li>
      ))}
    </ul>
  );
}
```

`map` convierte cada elemento del arreglo en un `<li>`. La `key` le dice a React qué elemento es cuál, para actualizar la lista sin rehacerla entera. Usa un id estable, no la posición en el arreglo.

## Errores comunes

- Escribir `class="box"`. Debe ser `className="box"`.
- Olvidar la `key` al mostrar una lista. React muestra un aviso en la consola.
- Devolver dos elementos juntos sin un padre.
- Poner un objeto dentro de las llaves como hijo, como `{user}`. Muestra un campo: `{user.name}`.

## Pruébalo tú mismo

Crea un componente `Profile` que reciba `name` y `skills` (un arreglo de textos). Muestra el nombre en un `<h2>` y las habilidades en una lista. Si el arreglo está vacío, muestra el texto "Aún no hay habilidades" en lugar de una lista vacía.
