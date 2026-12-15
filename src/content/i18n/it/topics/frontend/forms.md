---
title: "Moduli"
summary: 'I moduli raccolgono informazioni dagli utenti. I buoni moduli usano etichette, i tipi di campo giusti e una validazione semplice.'
---

## Cos'è un modulo

Un modulo permette alle persone di inviarti informazioni: un nome, un'email, un messaggio. Ogni campo è un **input**, e ogni input ha bisogno di una **etichetta** (label) perché si sappia cosa scrivere.

```figure
type: flow
caption: "Cosa succede quando qualcuno invia un modulo."
items:
  - label: L'utente scrive
    note: Compila i campi.
    icon: user
  - label: Il browser controlla
    note: Campi obbligatori, formato dell'email.
    icon: check
  - label: I dati vengono inviati
    note: A un server o al tuo JavaScript.
    icon: server
```

## Un piccolo modulo completo

```html
<form id="contact">
  <label for="name">Nome</label>
  <input id="name" name="name" type="text" required>

  <label for="email">Email</label>
  <input id="email" name="email" type="email" required>

  <label for="msg">Messaggio</label>
  <textarea id="msg" name="message" rows="4"></textarea>

  <button type="submit">Invia</button>
</form>
```

- Il `for` dell'etichetta deve corrispondere all'`id` dell'input. Così cliccando sull'etichetta si seleziona il campo, e gli screen reader la leggono ad alta voce.
- `type="email"` ti dà una tastiera per email sul telefono e un controllo di formato gratis.
- `required` blocca il modulo se il campo è vuoto.

## Scegli il tipo di input giusto

```figure
type: compare
caption: "Il tipo giusto ti dà controlli e tastiere migliori."
columns:
  - title: Testo semplice per tutto
    items:
      - type="text" per un'email
      - Nessun controllo automatico
      - Tastiera sbagliata sul telefono
  - title: Tipi specifici
    items:
      - type="email", "tel", "number", "date"
      - Validazione inclusa
      - Appare la tastiera giusta
```

## Leggi i dati con JavaScript

```js
const form = document.querySelector('#contact');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  console.log(data.get('name'), data.get('email'));
});
```

`FormData` raccoglie tutti i campi che hanno un `name`.

## Errori comuni

- Usare solo un `placeholder` invece di una vera `label`. Il placeholder sparisce mentre scrivi.
- Dimenticare l'attributo `name`, così il campo non viene inviato.
- Fidarsi solo dei controlli del browser. Il server deve ricontrollare i dati.

## Provalo tu stesso

Crea un modulo di registrazione con nome, email e password (`type="password"`). Rendi tutti i campi obbligatori e stampa nome ed email nella console quando il modulo viene inviato.
