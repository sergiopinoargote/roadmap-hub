---
title: "Test dei componenti"
summary: 'Testa i componenti come li usa una persona: renderizza, trova le cose per ciò che mostrano, clicca e controlla lo schermo.'
---

## Testa ciò che vede l'utente

React Testing Library renderizza un componente e ti lascia trovare elementi per ruolo o testo. Clicchi e scrivi come una persona, poi controlli il risultato.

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
caption: "Un test di componente."
items:
  - label: "Render"
    note: "Metti il componente su una pagina finta."
    icon: code
  - label: "Trova"
    note: "Per ruolo o testo."
    icon: gear
  - label: "Agisci"
    note: "Clicca o scrivi."
    icon: user
  - label: "Controlla"
    note: "Lo schermo è corretto?"
    icon: check
```

```figure
type: compare
caption: "Cosa testare."
columns:
  - title: "Vale la pena testare"
    items:
      - "Ciò che vede l'utente"
      - "Cosa succede dopo un clic"
      - "Stati di errore e vuoto"
  - title: "Non vale la pena"
    items:
      - "Nomi dello stato interno"
      - "Quante volte ha fatto render"
      - "Codice delle librerie"
```

## Errori comuni

- Testare dettagli di implementazione che si rompono quando rifattorizzi.
- Trovare elementi per classe CSS invece che per ruolo o testo.
- Dimenticare `await` con `userEvent` e aggiornamenti asincroni.

## Provalo tu stesso

Scrivi un test per un modulo di login: mostra un errore con l'email vuota e nessun errore dopo averne scritta una valida.
