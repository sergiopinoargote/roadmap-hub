---
title: "CSS Grid"
summary: 'CSS Grid dispone gli elementi in righe e colonne insieme, ideale per impaginazioni complete e gallerie.'
---

## Impaginazione in due dimensioni

Flexbox lavora su una linea. **Grid** lavora su righe **e** colonne insieme. È perfetto per le impaginazioni e le gallerie di foto.

```figure
type: compare
caption: "Scegli lo strumento in base alla forma del tuo layout."
columns:
  - title: Flexbox
    items:
      - Una linea alla volta
      - Barre di navigazione
      - Il contenuto decide la dimensione
  - title: Grid
    items:
      - Righe e colonne insieme
      - Impaginazioni, gallerie
      - Il layout decide la dimensione
```

## La tua prima griglia

```html
<div class="gallery">
  <div>1</div><div>2</div><div>3</div>
  <div>4</div><div>5</div><div>6</div>
</div>
```

```css
.gallery {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 16px;
}
```

`1fr` significa "una parte dello spazio libero". Tre colonne da `1fr` sono tre colonne uguali.

## Una galleria adattabile in una riga

```css
.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 16px;
}
```

Il browser mette tante colonne da almeno 180px quante ne entrano. Restringi la finestra e le colonne diminuiscono da sole. Non serve nessuna media query.

## Un'impaginazione completa

```css
.page {
  display: grid;
  grid-template-columns: 220px 1fr;
  grid-template-areas:
    "header header"
    "sidebar main"
    "footer footer";
  gap: 16px;
}
header  { grid-area: header; }
aside   { grid-area: sidebar; }
main    { grid-area: main; }
footer  { grid-area: footer; }
```

```figure
type: layers
caption: "Le aree disegnate sopra, dall'alto in basso."
items:
  - label: header
    note: Occupa entrambe le colonne.
    icon: browser
  - label: sidebar + main
    note: Una colonna stretta e una larga.
    icon: box
  - label: footer
    note: Occupa entrambe le colonne.
    icon: file
```

Leggere il testo di `grid-template-areas` è come guardare una mappa della pagina.

## Errori comuni

- Mettere `display: grid` sui figli invece che sul genitore.
- Dimenticare `gap` e poi aggiungere margini a ogni elemento.
- Usare Grid per una semplice riga singola, dove Flexbox è più facile.

## Provalo tu stesso

Crea una galleria di sei scatole con `repeat(auto-fill, minmax(150px, 1fr))`. Ridimensiona la finestra del browser e guarda come cambia il numero di colonne.
