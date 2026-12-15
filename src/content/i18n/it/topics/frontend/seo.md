---
title: "Nozioni di base sulla SEO"
summary: 'La SEO aiuta i motori di ricerca a capire e mostrare le tue pagine. Buoni titoli, intestazioni chiare, caricamento veloce e contenuti utili fanno quasi tutto il lavoro.'
---

## Farsi trovare dalle persone giuste

**SEO** (ottimizzazione per i motori di ricerca) significa rendere le tue pagine facili da leggere e capire per i motori di ricerca, così possono mostrarle a chi le cerca. Non ci sono trucchi. Una struttura chiara e contenuti utili fanno quasi tutto il lavoro.

```figure
type: flow
caption: "Come una pagina arriva ai risultati di ricerca."
items:
  - label: Scansione
    note: Un robot visita la tua pagina.
    icon: globe
  - label: Comprensione
    note: Legge titoli, intestazioni e testo.
    icon: code
  - label: Indicizzazione
    note: La pagina viene salvata nel suo database.
    icon: database
  - label: Posizionamento
    note: Mostra la corrispondenza migliore per una ricerca.
    icon: check
```

## I tag dell'head che contano

```html
<head>
  <title>Ricette di pane fresco per principianti | La cucina di Ana</title>
  <meta name="description" content="Ricette di pane facili con ingredienti semplici e foto passo dopo passo.">
  <link rel="canonical" href="https://example.com/ricette-pane">
</head>
```

- Il **title** appare come il grande link blu nei risultati. Tienilo sui 60 caratteri circa e descrivi la pagina.
- La **description** è il testo piccolo sotto. Scrivila per le persone, circa 150 caratteri.
- Il link **canonical** dice ai motori di ricerca qual è l'indirizzo principale se la stessa pagina esiste su più URL.

## Usa intestazioni e buon HTML

```html
<main>
  <h1>Ricette di pane per principianti</h1>
  <h2>Pane bianco semplice</h2>
  <p>Ti servono farina, acqua, lievito e sale...</p>
</main>
```

Usa un solo `h1`, poi `h2` e `h3` in ordine. Usa elementi semantici, testi dei link descrittivi e `alt` sulle immagini.

## Condividi bene sui social

```html
<meta property="og:title" content="Ricette di pane per principianti">
<meta property="og:description" content="Pane facile, passo dopo passo.">
<meta property="og:image" content="https://example.com/bread.jpg">
```

## Basi tecniche

```figure
type: layers
caption: "Una base tecnica sana."
items:
  - label: HTTPS
    note: Indirizzo sicuro.
    icon: lock
  - label: Caricamento veloce
    note: Buoni Core Web Vitals.
    icon: gear
  - label: Adatto ai telefoni
    note: Design responsive.
    icon: phone
  - label: Sitemap
    note: Un elenco delle tue pagine.
    icon: file
```

Un file `sitemap.xml` elenca le tue pagine, e un file `robots.txt` dice ai robot dove possono andare.

## Errori comuni

- Lo stesso titolo su ogni pagina.
- Nascondere il testo dentro immagini o dentro contenuti che esistono solo con JavaScript.
- Scrivere per i robot invece che per le persone. Vince il contenuto utile.
- Dimenticare che una pagina compare solo se può essere scansionata.

## Provalo tu stesso

Scegli una tua pagina. Scrivi un titolo e una descrizione unici, controlla che abbia un solo `h1` e provala con la sezione SEO di Lighthouse.
