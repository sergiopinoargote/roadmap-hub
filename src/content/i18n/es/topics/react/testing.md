---
title: "Pruebas de componentes"
summary: 'Prueba los componentes como los usa una persona: renderiza, busca cosas por lo que muestran, haz clic y comprueba la pantalla.'
---

## Prueba lo que ve el usuario

React Testing Library renderiza un componente y te deja buscar elementos por rol o texto. Haces clic y escribes como una persona y luego compruebas el resultado.

```jsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test } from 'vitest';
import Counter from './Counter';

test('adds one when the button is clicked', async () => {
  render(<Counter />);

  expect(screen.getByText('Count: 0')).toBeInTheDocument();

  await userEvent.click(screen.getByRole('button', { name: /add/i }));

  expect(screen.getByText('Count: 1')).toBeInTheDocument();
});
```

```figure
type: flow
caption: "Un test de componente."
items:
  - label: "Render"
    note: "Pon el componente en una página falsa."
    icon: code
  - label: "Busca"
    note: "Por rol o texto."
    icon: gear
  - label: "Actúa"
    note: "Haz clic o escribe."
    icon: user
  - label: "Comprueba"
    note: "¿Es correcta la pantalla?"
    icon: check
```

```figure
type: compare
caption: "Qué probar."
columns:
  - title: "Vale la pena probar"
    items:
      - "Lo que ve el usuario"
      - "Lo que pasa tras un clic"
      - "Estados de error y vacío"
  - title: "No vale la pena"
    items:
      - "Nombres del estado interno"
      - "Cuántas veces se renderizó"
      - "Código de librerías"
```

## Errores comunes

- Probar detalles de implementación que se rompen al refactorizar.
- Buscar elementos por clase CSS en lugar de rol o texto.
- Olvidar `await` con `userEvent` y actualizaciones asíncronas.

## Pruébalo tú mismo

Escribe un test para un formulario de login: muestra un error con el email vacío y ningún error después de escribir uno válido.
