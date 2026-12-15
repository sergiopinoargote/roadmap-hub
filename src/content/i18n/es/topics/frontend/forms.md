---
title: "Formularios"
summary: 'Los formularios recogen información de los usuarios. Los buenos formularios usan etiquetas, los tipos de campo correctos y validación sencilla.'
---

## Qué es un formulario

Un formulario permite que la gente te envíe información: un nombre, un correo, un mensaje. Cada campo es un **input**, y cada input necesita una **etiqueta** (label) para que la gente sepa qué escribir.

```figure
type: flow
caption: "Qué pasa cuando alguien envía un formulario."
items:
  - label: El usuario escribe
    note: Rellena los campos.
    icon: user
  - label: El navegador revisa
    note: Campos obligatorios, formato del correo.
    icon: check
  - label: Se envían los datos
    note: A un servidor o a tu JavaScript.
    icon: server
```

## Un formulario pequeño completo

```html
<form id="contact">
  <label for="name">Nombre</label>
  <input id="name" name="name" type="text" required>

  <label for="email">Correo</label>
  <input id="email" name="email" type="email" required>

  <label for="msg">Mensaje</label>
  <textarea id="msg" name="message" rows="4"></textarea>

  <button type="submit">Enviar</button>
</form>
```

- El `for` de la etiqueta debe coincidir con el `id` del input. Así, al hacer clic en la etiqueta se enfoca el campo, y los lectores de pantalla la leen en voz alta.
- `type="email"` te da un teclado de correo en el móvil y una revisión de formato gratis.
- `required` detiene el formulario si el campo está vacío.

## Elige el tipo de input correcto

```figure
type: compare
caption: "El tipo correcto te da revisiones y mejores teclados."
columns:
  - title: Texto simple para todo
    items:
      - type="text" para un correo
      - Sin revisión automática
      - Teclado equivocado en el móvil
  - title: Tipos específicos
    items:
      - type="email", "tel", "number", "date"
      - Validación incluida
      - Aparece el teclado adecuado
```

## Lee los datos con JavaScript

```js
const form = document.querySelector('#contact');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  console.log(data.get('name'), data.get('email'));
});
```

`FormData` recoge todos los campos que tienen `name`.

## Errores comunes

- Usar solo un `placeholder` en lugar de una `label` real. El placeholder desaparece al escribir.
- Olvidar el atributo `name`, y entonces el campo no se envía.
- Confiar solo en las revisiones del navegador. El servidor debe volver a revisar los datos.

## Pruébalo tú mismo

Crea un formulario de registro con nombre, correo y contraseña (`type="password"`). Haz que todos los campos sean obligatorios e imprime el nombre y el correo en la consola al enviar el formulario.
