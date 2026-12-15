---
title: "Il DOM"
summary: 'Il DOM è l''albero vivo di elementi che il browser costruisce dal tuo HTML. JavaScript può leggerlo e modificarlo.'
---

## La pagina come un albero

Quando il browser legge il tuo HTML, costruisce in memoria un albero di oggetti. Quell'albero è il **DOM** (Document Object Model). JavaScript può trovare qualsiasi ramo dell'albero e cambiarlo, e la pagina si aggiorna subito.

```figure
type: flow
caption: "L'HTML diventa un albero DOM. JavaScript modifica l'albero."
items:
  - label: Testo HTML
    note: Quello che hai scritto.
    icon: file
  - label: Albero DOM
    note: Oggetti che il browser tiene in memoria.
    icon: box
  - label: JavaScript lo cambia
    note: Aggiunge, toglie o modifica elementi.
    icon: code
  - label: Lo schermo si aggiorna
    note: Tu vedi il cambiamento.
    icon: browser
```

## Trovare un elemento

```html
<h1 id="title">Ciao</h1>
<button class="btn">Cambia</button>
```

```js
const title = document.querySelector('#title');
const button = document.querySelector('.btn');
```

`querySelector` usa gli stessi selettori del CSS. Restituisce la prima corrispondenza. Usa `querySelectorAll` per ottenerle tutte.

## Cambiare un elemento

```js
title.textContent = 'Ciao, Ana!';     // cambia il testo
title.classList.add('highlight');     // aggiunge una classe CSS
title.style.color = 'tomato';         // cambia uno stile
```

Meglio usare `classList` e le classi CSS che impostare gli stili uno per uno.

## Creare e aggiungere elementi

```js
const list = document.querySelector('ul');

const item = document.createElement('li');
item.textContent = 'Imparare il DOM';

list.append(item);
```

```figure
type: layers
caption: "Tre passi per aggiungere qualcosa di nuovo."
items:
  - label: Crea
    note: document.createElement('li')
    icon: box
  - label: Riempi
    note: Imposta il testo o gli attributi.
    icon: gear
  - label: Inserisci
    note: Aggiungilo a un genitore con append.
    icon: check
```

## Attenzione a innerHTML

```js
// Rischioso se il testo arriva da un utente:
box.innerHTML = userText;

// Sicuro: il testo non viene mai trattato come HTML
box.textContent = userText;
```

Mettere testo dell'utente in `innerHTML` può permettere a un attaccante di eseguire il suo codice. Usa `textContent` per il testo semplice.

## Errori comuni

- Eseguire lo script prima che l'elemento esista. Metti il tag `script` alla fine del `body` o usa l'attributo `defer`.
- Ottenere `null` perché il selettore ha un errore e poi chiamare `.textContent` su di esso.
- Usare `innerHTML` con dati dell'utente.

## Provalo tu stesso

Crea una pagina con un `<ul>` vuoto e un pulsante. Scrivi JavaScript che trovi l'elenco e, a ogni clic sul pulsante, aggiunga un nuovo `<li>`. (I clic li imparerai nella prossima lezione.)
