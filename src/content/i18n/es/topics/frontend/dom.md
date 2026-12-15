---
title: "El DOM"
summary: 'El DOM es el árbol vivo de elementos que el navegador construye a partir de tu HTML. JavaScript puede leerlo y cambiarlo.'
---

## La página como un árbol

Cuando el navegador lee tu HTML, construye en memoria un árbol de objetos. Ese árbol es el **DOM** (Document Object Model). JavaScript puede encontrar cualquier rama del árbol y cambiarla, y la página se actualiza al instante.

```figure
type: flow
caption: "El HTML se convierte en un árbol DOM. JavaScript edita el árbol."
items:
  - label: Texto HTML
    note: Lo que escribiste.
    icon: file
  - label: Árbol DOM
    note: Objetos que el navegador guarda en memoria.
    icon: box
  - label: JavaScript lo cambia
    note: Añade, quita o edita elementos.
    icon: code
  - label: La pantalla se actualiza
    note: Tú ves el cambio.
    icon: browser
```

## Encontrar un elemento

```html
<h1 id="title">Hola</h1>
<button class="btn">Cambiar</button>
```

```js
const title = document.querySelector('#title');
const button = document.querySelector('.btn');
```

`querySelector` usa los mismos selectores que CSS. Devuelve la primera coincidencia. Usa `querySelectorAll` para obtener todas.

## Cambiar un elemento

```js
title.textContent = '¡Hola, Ana!';    // cambia el texto
title.classList.add('highlight');     // añade una clase CSS
title.style.color = 'tomato';         // cambia un estilo
```

Es mejor usar `classList` y clases CSS que poner estilos uno por uno.

## Crear y añadir elementos

```js
const list = document.querySelector('ul');

const item = document.createElement('li');
item.textContent = 'Aprender el DOM';

list.append(item);
```

```figure
type: layers
caption: "Tres pasos para añadir algo nuevo."
items:
  - label: Crear
    note: document.createElement('li')
    icon: box
  - label: Rellenar
    note: Pon su texto o atributos.
    icon: gear
  - label: Insertar
    note: Añádelo a un padre con append.
    icon: check
```

## Cuidado con innerHTML

```js
// Arriesgado si el texto viene de un usuario:
box.innerHTML = userText;

// Seguro: el texto nunca se trata como HTML
box.textContent = userText;
```

Poner texto de un usuario en `innerHTML` puede permitir que un atacante ejecute su propio código. Usa `textContent` para texto simple.

## Errores comunes

- Ejecutar el script antes de que exista el elemento. Pon la etiqueta `script` al final del `body` o usa el atributo `defer`.
- Obtener `null` porque el selector tiene un error y luego llamar `.textContent` sobre él.
- Usar `innerHTML` con datos del usuario.

## Pruébalo tú mismo

Haz una página con un `<ul>` vacío y un botón. Escribe JavaScript que encuentre la lista y, cada vez que se haga clic en el botón, añada un nuevo `<li>`. (Aprenderás los clics en la próxima lección.)
