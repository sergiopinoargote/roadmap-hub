---
title: "TypeScript"
summary: 'TypeScript es JavaScript con tipos. Detecta muchos errores mientras escribes el código, antes de que la página llegue a ejecutarse.'
---

## JavaScript que se revisa solo

TypeScript es JavaScript más **tipos**: etiquetas que dicen qué clase de valor es algo. Tu editor te avisa enseguida de los errores, como usar un número donde hace falta texto.

```figure
type: flow
caption: "TypeScript se revisa y luego se convierte en JavaScript."
items:
  - label: Escribes TypeScript
    note: Un archivo .ts con tipos.
    icon: code
  - label: El compilador lo revisa
    note: Encuentra errores pronto.
    icon: check
  - label: Produce JavaScript
    note: Se quitan los tipos.
    icon: file
  - label: El navegador lo ejecuta
    note: Los navegadores solo conocen JavaScript.
    icon: browser
```

## Añade tipos a variables y funciones

```ts
let name: string = 'Ana';
let age: number = 30;
let isStudent: boolean = true;
let hobbies: string[] = ['música', 'fútbol'];

function add(a: number, b: number): number {
  return a + b;
}

add(2, 3);      // bien
add(2, '3');    // error: '3' no es un número
```

El error aparece en tu editor mientras escribes. En JavaScript normal, `2 + '3'` daría `'23'` en silencio.

## Describe la forma de un objeto

```ts
interface User {
  id: number;
  name: string;
  email?: string;   // el ? significa opcional
}

function greet(user: User): string {
  return 'Hola, ' + user.name;
}

greet({ id: 1, name: 'Ana' });          // bien
greet({ id: 2 });                       // error: falta name
```

## Deja que TypeScript adivine

```ts
const count = 10;            // TypeScript sabe que es un número
const names = ['Ana', 'Luis']; // string[]
```

No necesitas escribir un tipo en todas partes. Añade tipos a los parámetros de las funciones y a los datos que vienen de fuera.

## Un valor que puede ser una de varias cosas

```ts
type Status = 'loading' | 'success' | 'error';

function show(status: Status) {
  if (status === 'loading') return 'Espera, por favor';
  if (status === 'success') return 'Listo';
  return 'Algo salió mal';
}

show('success');   // bien
show('finished');  // error: no es uno de los tres
```

```figure
type: compare
caption: "Lo que te dan los tipos."
columns:
  - title: JavaScript normal
    items:
      - Los errores salen al ejecutar
      - Los errores de escritura en propiedades pasan
      - Menos ayuda del editor
  - title: TypeScript
    items:
      - Los errores salen mientras escribes
      - Se detectan los errores de escritura
      - Muy buen autocompletado
```

## Empieza a usarlo

```bash
npm install -D typescript
npx tsc --init      # crea tsconfig.json
npx tsc             # revisa y compila tus archivos
```

Herramientas como Vite ejecutan TypeScript por ti sin configuración extra.

## Errores comunes

- Usar `any` en todas partes. Apaga la revisión.
- Pensar que los tipos existen al ejecutar. Se quitan, así que no pueden revisar por sí solos los datos que llegan de un servidor.
- Pelear con el compilador en lugar de leer su mensaje. El error suele señalar un problema real.

## Pruébalo tú mismo

Crea una `interface Product` con `name`, `price` y una `description` opcional, y una función `formatPrice(product: Product)` que devuelva un texto como `"Libro: 12.5 EUR"`. Prueba pasarle un objeto incorrecto y lee el error.
