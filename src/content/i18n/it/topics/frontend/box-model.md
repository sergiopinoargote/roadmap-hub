---
title: "Il box model"
summary: 'Ogni elemento è una scatola fatta di contenuto, padding, bordo e margine. Conoscere i quattro strati rende facile controllare gli spazi.'
---

## Tutto è una scatola

In CSS ogni elemento è un rettangolo. Quel rettangolo ha quattro strati, dall'interno verso l'esterno.

```figure
type: layers
caption: "I quattro strati di ogni scatola."
items:
  - label: Contenuto
    note: Il testo o l'immagine stessa.
    icon: file
  - label: Padding
    note: Spazio interno, tra il contenuto e il bordo.
    icon: box
  - label: Bordo
    note: La linea attorno al padding.
    icon: check
  - label: Margine
    note: Spazio esterno, che allontana le altre scatole.
    icon: globe
```

## Vedere gli strati nel codice

```css
.card {
  width: 300px;
  padding: 20px;
  border: 2px solid #333;
  margin: 16px;
}
```

Questa scheda ha 20px di aria all'interno, una linea di 2px attorno e 16px di spazio tra lei e le vicine.

## Padding contro margin

```figure
type: compare
caption: "Dentro o fuori dal bordo?"
columns:
  - title: Padding
    items:
      - Dentro il bordo
      - Prende il colore di sfondo
      - Fa sembrare la scatola spaziosa
  - title: Margin
    items:
      - Fuori dal bordo
      - Sempre trasparente
      - Separa le scatole tra loro
```

## Scorciatoie

```css
.box { padding: 10px; }              /* tutti e quattro i lati */
.box { padding: 10px 20px; }         /* sopra e sotto, poi sinistra e destra */
.box { padding: 5px 10px 15px 20px; } /* sopra, destra, sotto, sinistra */
```

## La trappola della dimensione

Di default `width: 300px` è solo il contenuto. Padding e bordo si aggiungono sopra, quindi la scatola diventa più larga di 300px. Si risolve con una riga:

```css
*,
*::before,
*::after {
  box-sizing: border-box;
}
```

Ora `width: 300px` indica l'intera scatola, padding e bordo inclusi. La maggior parte degli sviluppatori lo aggiunge a ogni progetto.

## Errori comuni

- Usare margin quando volevi padding e chiedersi perché lo sfondo non cresce.
- Dimenticare che due margini verticali possono fondersi in uno (si chiama collasso dei margini).
- Impostare una larghezza e stupirsi che la scatola straripi.

## Provalo tu stesso

Crea due schede con la classe `.card`. Dai loro padding, bordo e margine, e aggiungi `box-sizing: border-box`. Apri gli DevTools, passa il mouse su una scheda nella scheda Elements e guarda il diagramma colorato del box model.
