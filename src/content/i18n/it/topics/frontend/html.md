---
title: "HTML"
summary: 'HTML descrive la struttura e il significato di una pagina con elementi come titoli, elenchi, link e immagini.'
---

## Cos'è HTML

HTML è il linguaggio che dice al browser cosa c'è in una pagina: un titolo, un paragrafo, un'immagine, un link. Non rende le cose belle. Dice cosa **è** ogni parte. I colori e l'impaginazione arrivano dopo, con CSS.

```figure
type: flow
caption: "Tu scrivi HTML. Il browser lo legge e disegna la pagina."
items:
  - label: Scrivi HTML
    note: Un file di testo che finisce in .html.
    icon: file
  - label: Il browser lo legge
    note: Trasforma il testo in un albero di elementi.
    icon: browser
  - label: Vedi la pagina
    note: Titoli, testo, immagini e link.
    icon: globe
```

## Elementi e tag

Un elemento ha un tag di apertura, un contenuto e un tag di chiusura.

```html
<h1>La mia prima pagina</h1>
<p>Ciao! Sto imparando <strong>HTML</strong>.</p>
<a href="https://developer.mozilla.org">Leggi la documentazione</a>
<img src="gatto.jpg" alt="Un gatto grigio che dorme su un divano">
```

- `<h1>` è il titolo principale. Usane uno solo per pagina.
- `<p>` è un paragrafo.
- `<a href="...">` è un link. L'attributo `href` contiene l'indirizzo.
- `<img>` mostra un'immagine. Non ha il tag di chiusura. Il testo `alt` descrive l'immagine a chi non può vederla.

## Elementi dentro elementi

Gli elementi si annidano come scatole. Un elenco è una scatola che contiene scatole più piccole.

```figure
type: layers
caption: "Ogni elemento sta dentro il suo genitore. Chiudi prima quello interno."
items:
  - label: html
    note: Tutta la pagina.
    icon: file
  - label: body
    note: Tutto ciò che vede il visitatore.
    icon: browser
  - label: ul
    note: Un elenco.
    icon: box
  - label: li
    note: Una voce dell'elenco.
    icon: check
```

```html
<ul>
  <li>Imparare HTML</li>
  <li>Imparare CSS</li>
  <li>Imparare JavaScript</li>
</ul>
```

## Lo scheletro di ogni pagina

```html
<!DOCTYPE html>
<html lang="it">
  <head>
    <meta charset="UTF-8">
    <title>La mia pagina</title>
  </head>
  <body>
    <h1>Ciao</h1>
  </body>
</html>
```

L'`head` contiene informazioni sulla pagina, come il titolo della scheda. Il `body` contiene ciò che la gente vede.

## Errori comuni

- Dimenticare di chiudere un tag, come `<p>` senza `</p>`.
- Chiudere i tag nell'ordine sbagliato. Chiudi prima quello interno.
- Lasciare le immagini senza `alt`.
- Usare più `<h1>` nella stessa pagina.

## Provalo tu stesso

Crea un file `index.html` con un titolo, due paragrafi, un elenco di tre hobby e un link al tuo sito preferito. Aprilo nel browser facendo doppio clic sul file.
