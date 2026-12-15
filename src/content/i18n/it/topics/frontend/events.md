---
title: "Eventi"
summary: 'Gli eventi sono cose che accadono in una pagina, come clic e tasti premuti. Li ascolti e esegui codice in risposta.'
---

## Le pagine reagiscono alle persone

Ogni clic, tasto, scorrimento o invio di un modulo è un **evento**. Per reagire aggiungi un **listener di eventi**: una funzione che parte quando l'evento accade.

```figure
type: flow
caption: "Da un clic a un cambiamento nella pagina."
items:
  - label: L'utente clicca
    note: Succede qualcosa.
    icon: user
  - label: Il browser lancia un evento
    note: Crea un evento di clic.
    icon: browser
  - label: Il tuo listener parte
    note: La funzione che hai aggiunto.
    icon: code
  - label: La pagina cambia
    note: Il DOM viene aggiornato.
    icon: check
```

## Il tuo primo listener

```html
<button id="like">Mi piace</button>
<p id="count">0 mi piace</p>
```

```js
const button = document.querySelector('#like');
const count = document.querySelector('#count');
let likes = 0;

button.addEventListener('click', () => {
  likes = likes + 1;
  count.textContent = likes + ' mi piace';
});
```

`addEventListener` riceve il nome dell'evento e la funzione da eseguire.

## Eventi utili

- `click`: un clic del mouse o un tocco.
- `input`: il testo di un campo è cambiato.
- `submit`: un modulo è stato inviato.
- `keydown`: è stato premuto un tasto.
- `change`: un select o una casella è cambiata.

## L'oggetto evento

Il browser passa alla tua funzione un oggetto con dei dettagli.

```js
const field = document.querySelector('#name');

field.addEventListener('input', (event) => {
  console.log('Hai scritto:', event.target.value);
});
```

`event.target` è l'elemento che ha lanciato l'evento.

## Moduli: evita il ricaricamento della pagina

```js
const form = document.querySelector('form');

form.addEventListener('submit', (event) => {
  event.preventDefault(); // non ricaricare la pagina
  console.log('Modulo inviato!');
});
```

## Un listener per tanti elementi

```figure
type: compare
caption: "La delega degli eventi fa risparmiare lavoro."
columns:
  - title: Uno per elemento
    items:
      - 100 pulsanti
      - 100 listener
      - I nuovi pulsanti richiedono nuovi listener
  - title: Uno sul genitore
    items:
      - 100 pulsanti
      - 1 listener
      - I nuovi pulsanti funzionano da soli
```

```js
const list = document.querySelector('ul');

list.addEventListener('click', (event) => {
  if (event.target.matches('li')) {
    event.target.classList.toggle('done');
  }
});
```

## Errori comuni

- Scrivere `addEventListener('click', run())`. Le parentesi chiamano subito la funzione. Scrivi `run` senza.
- Dimenticare `event.preventDefault()` in un modulo.
- Cercare l'elemento prima che esista nella pagina.

## Provalo tu stesso

Costruisci un contatore con pulsanti più e meno. Mostra il numero nella pagina e assicurati che non scenda mai sotto zero.
