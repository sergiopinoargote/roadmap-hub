---
title: "Objetos y prototipos"
summary: 'Los objetos agrupan valores y acciones relacionados bajo nombres. Cada objeto también puede heredar de otro a través de su prototipo.'
---

## Valores con nombre, juntos

Un objeto guarda **propiedades**: nombres con valores. Es la mejor forma de describir una cosa, como un usuario o un producto.

```js
const user = {
  name: 'Ana',
  age: 31,
  greet() {
    return 'Hi, I am ' + this.name;
  },
};

console.log(user.name);       // 'Ana'
console.log(user['age']);     // 31
user.city = 'Lima';           // add a property
delete user.age;              // remove one
console.log(Object.keys(user));    // ['name', 'greet', 'city']
```

## Prototipos: objetos que heredan de objetos

Si le pides a un objeto algo que no tiene, JavaScript lo busca en su **prototipo**, luego en el prototipo de ese, y así sucesivamente. Esta cadena es cómo se comparten métodos como `.toString()`.

```figure
type: layers
caption: "La cadena de prototipos, de lo específico a lo general."
items:
  - label: "dog"
    note: "Tiene bark."
    icon: box
  - label: "animal"
    note: "Tiene eat."
    icon: box
  - label: "Object.prototype"
    note: "Tiene toString y más."
    icon: globe
```

```js
const animal = {
  eat() { return 'eating'; },
};

const dog = Object.create(animal);
dog.bark = () => 'woof';

console.log(dog.bark());  // 'woof'
console.log(dog.eat());   // 'eating' (found on the prototype)
```

```figure
type: compare
caption: "Dos formas de leer una propiedad."
columns:
  - title: "Notación con punto"
    items:
      - "user.name"
      - "El nombre está fijo en el código"
      - "La más común"
  - title: "Notación con corchetes"
    items:
      - "user[\"name\"]"
      - "El nombre puede ser una variable"
      - "Necesaria para nombres raros"
```

## Errores comunes

- Comparar objetos con `===`. Dos objetos con el mismo contenido no son iguales.
- Leer una propiedad de `undefined`. Usa `user?.address?.city` para ir seguro.
- Usar una función flecha como método y luego usar `this` dentro.

## Pruébalo tú mismo

Crea un objeto `book` con título, autor y un método `describe()` que devuelva una frase. Añade una propiedad nueva después de crearlo.
