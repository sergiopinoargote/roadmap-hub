---
title: "Clases"
summary: 'Una clase es una plantilla para crear muchos objetos parecidos. Junta datos y las funciones que trabajan con ellos.'
---

## Una plantilla para objetos

Si necesitas muchos usuarios, muchos perros o muchos productos, una **clase** te permite describirlos una vez y crear tantos objetos como quieras con `new`.

```figure
type: flow
caption: "De la clase al objeto."
items:
  - label: "class Dog"
    note: "El plano."
    icon: file
  - label: "new Dog(\"Rex\")"
    note: "Construye un objeto."
    icon: gear
  - label: "rex"
    note: "Un objeto con sus propios datos."
    icon: check
```

```js
class Animal {
  constructor(name) {
    this.name = name;
  }

  speak() {
    return this.name + ' makes a sound';
  }
}

class Dog extends Animal {
  speak() {
    return this.name + ' barks';
  }
}

const rex = new Dog('Rex');
console.log(rex.speak());   // 'Rex barks'
```

- `constructor` se ejecuta al usar `new`. Prepara aquí los datos.
- `extends` hace que una clase herede de otra.
- `this` es el objeto con el que se trabaja.

## Campos privados y métodos estáticos

```js
class Counter {
  #value = 0;              // private field

  increment() {
    this.#value += 1;
    return this.#value;
  }

  static from(n) {         // called on the class itself
    const c = new Counter();
    for (let i = 0; i < n; i++) c.increment();
    return c;
  }
}

const c = new Counter();
c.increment();
// c.#value;  // Error: private
```

```figure
type: compare
caption: "¿De instancia o estático?"
columns:
  - title: "Método de instancia"
    items:
      - "Se llama en un objeto: rex.speak()"
      - "Usa this"
      - "Uno por objeto"
  - title: "Método estático"
    items:
      - "Se llama en la clase: Counter.from(3)"
      - "No hace falta un objeto"
      - "Ayudantes y fábricas"
```

## Errores comunes

- Olvidar `new`. La clase no se puede llamar como una función normal.
- Olvidar `super(...)` en el constructor de una clase hija que tiene su propio constructor.
- Usar herencia en todas partes. Una función u objeto simple suele bastar.

## Pruébalo tú mismo

Crea una clase `BankAccount` con un saldo privado, `deposit(amount)` y `getBalance()`. Haz que `deposit` ignore los números negativos.
