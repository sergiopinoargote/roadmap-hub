---
title: "Eventos"
summary: 'Los eventos son cosas que pasan en una página, como clics y teclas. Los escuchas y ejecutas código como respuesta.'
---

## Las páginas reaccionan a las personas

Cada clic, tecla, desplazamiento o envío de formulario es un **evento**. Para reaccionar, añades un **escuchador de eventos**: una función que se ejecuta cuando ocurre el evento.

```figure
type: flow
caption: "De un clic a un cambio en la página."
items:
  - label: El usuario hace clic
    note: Pasa algo.
    icon: user
  - label: El navegador lanza un evento
    note: Crea un evento de clic.
    icon: browser
  - label: Tu escuchador se ejecuta
    note: La función que añadiste.
    icon: code
  - label: La página cambia
    note: Se actualiza el DOM.
    icon: check
```

## Tu primer escuchador

```html
<button id="like">Me gusta</button>
<p id="count">0 me gusta</p>
```

```js
const button = document.querySelector('#like');
const count = document.querySelector('#count');
let likes = 0;

button.addEventListener('click', () => {
  likes = likes + 1;
  count.textContent = likes + ' me gusta';
});
```

`addEventListener` recibe el nombre del evento y la función que se ejecutará.

## Eventos útiles

- `click`: un clic del ratón o un toque.
- `input`: cambió el texto de un campo.
- `submit`: se envió un formulario.
- `keydown`: se pulsó una tecla.
- `change`: cambió un select o una casilla.

## El objeto del evento

El navegador le da a tu función un objeto con detalles.

```js
const field = document.querySelector('#name');

field.addEventListener('input', (event) => {
  console.log('Escribiste:', event.target.value);
});
```

`event.target` es el elemento que lanzó el evento.

## Formularios: evita que se recargue la página

```js
const form = document.querySelector('form');

form.addEventListener('submit', (event) => {
  event.preventDefault(); // no recargues la página
  console.log('¡Formulario enviado!');
});
```

## Un escuchador para muchos elementos

```figure
type: compare
caption: "La delegación de eventos ahorra trabajo."
columns:
  - title: Uno por elemento
    items:
      - 100 botones
      - 100 escuchadores
      - Los botones nuevos necesitan escuchadores nuevos
  - title: Uno en el padre
    items:
      - 100 botones
      - 1 escuchador
      - Los botones nuevos funcionan solos
```

```js
const list = document.querySelector('ul');

list.addEventListener('click', (event) => {
  if (event.target.matches('li')) {
    event.target.classList.toggle('done');
  }
});
```

## Errores comunes

- Escribir `addEventListener('click', run())`. Los paréntesis llaman a la función de inmediato. Escribe `run` sin ellos.
- Olvidar `event.preventDefault()` en un formulario.
- Buscar el elemento antes de que exista en la página.

## Pruébalo tú mismo

Crea un contador con botones de más y menos. Muestra el número en la página y asegúrate de que nunca baje de cero.
