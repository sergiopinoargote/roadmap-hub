---
title: "HTML semantico"
summary: 'L''HTML semantico usa elementi che descrivono il loro significato, come header, nav e main, così persone e macchine capiscono la pagina.'
---

## Perché il significato conta

Puoi costruire un'intera pagina con scatole `<div>`. Sembrerà a posto, ma uno screen reader e un motore di ricerca vedranno un mucchio di scatole senza significato. Gli elementi **semantici** dicono cos'è ogni parte.

```figure
type: compare
caption: "Stesso aspetto, significato molto diverso."
columns:
  - title: Solo div
    items:
      - div class="top"
      - div class="menu"
      - div class="content"
  - title: Semantico
    items:
      - header
      - nav
      - main
```

## I principali elementi di una pagina

```html
<header>
  <h1>Il mio blog</h1>
  <nav>
    <a href="/">Home</a>
    <a href="/about">Chi sono</a>
  </nav>
</header>

<main>
  <article>
    <h2>Il mio primo articolo</h2>
    <p>Benvenuto nel mio blog.</p>
  </article>
  <aside>Link che mi piacciono</aside>
</main>

<footer>Fatto da Ana</footer>
```

```figure
type: layers
caption: "Una pagina tipica, dall'alto in basso."
items:
  - label: header
    note: Logo e titolo.
    icon: browser
  - label: nav
    note: Link ad altre pagine.
    icon: globe
  - label: main
    note: L'unico contenuto principale della pagina.
    icon: file
  - label: footer
    note: Contatti, diritti d'autore.
    icon: box
```

- `<header>` è la parte alta della pagina o di una sezione.
- `<nav>` contiene i link principali.
- `<main>` contiene il contenuto unico. Usalo una volta sola.
- `<article>` è un contenuto che ha senso da solo, come un articolo.
- `<section>` raggruppa contenuti collegati sotto un titolo.
- `<aside>` è un contenuto laterale.
- `<footer>` è la parte bassa.

## Usa l'elemento giusto per ogni lavoro

```html
<!-- Sbagliato: un div che finge di essere un pulsante -->
<div class="btn" onclick="save()">Salva</div>

<!-- Giusto: un vero pulsante funziona con la tastiera senza fatica -->
<button type="button">Salva</button>
```

Un vero `<button>` si raggiunge con il tasto Tab e si preme con Invio. Un `div` no.

## Errori comuni

- Usare `<h3>` solo perché appare più piccolo. Scegli i titoli in base all'ordine e poi dai loro stile con CSS.
- Avvolgere tutto in `<div>` quando esiste un elemento semantico.
- Usare `<br>` per creare spazio. Usa i margini CSS.

## Provalo tu stesso

Riscrivi una pagina fatta solo di scatole `div` usando `header`, `nav`, `main`, `article` e `footer`. Deve avere lo stesso aspetto, ma essere molto più chiara da leggere.
