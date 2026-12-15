---
title: "Flexbox"
summary: 'Flexbox allinea gli elementi in una riga o in una colonna e controlla spazi e allineamento con poche proprietà semplici.'
---

## Impaginazione in una dimensione

Flexbox è fatto per mettere gli elementi su **una linea**: una riga di pulsanti, una barra di navigazione, una scheda con un'icona accanto al testo. Lo attivi sul genitore e i figli lo seguono.

```figure
type: flow
caption: "Flexbox dispone i figli lungo un asse principale."
items:
  - label: Elemento 1
    icon: box
  - label: Elemento 2
    icon: box
  - label: Elemento 3
    icon: box
```

## Attivalo

```html
<div class="row">
  <div>Uno</div>
  <div>Due</div>
  <div>Tre</div>
</div>
```

```css
.row {
  display: flex;
  gap: 16px;
}
```

Basta questo per mettere le tre scatole una accanto all'altra con 16px tra loro.

## Direzione

```css
.row    { display: flex; flex-direction: row; }    /* da sinistra a destra (default) */
.column { display: flex; flex-direction: column; } /* dall'alto in basso */
```

## Spazio e allineamento

Due proprietà fanno quasi tutto il lavoro.

```figure
type: compare
caption: "Asse principale contro asse trasversale."
columns:
  - title: justify-content
    items:
      - Agisce sull'asse principale
      - In una riga è quello orizzontale
      - flex-start, center, space-between
  - title: align-items
    items:
      - Agisce sull'asse trasversale
      - In una riga è quello verticale
      - flex-start, center, stretch
```

```css
.navbar {
  display: flex;
  justify-content: space-between; /* logo a sinistra, link a destra */
  align-items: center;            /* centrato in verticale */
}
```

## Lascia crescere gli elementi

```css
.sidebar { width: 200px; }
.content { flex: 1; }   /* occupa tutto lo spazio rimasto */
```

## Andare a capo

```css
.cards {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
.cards > * { flex: 1 1 200px; }
```

Ogni scheda è larga almeno circa 200px e passa alla riga successiva quando non c'è spazio.

## Errori comuni

- Mettere `display: flex` sul figlio invece che sul genitore.
- Confondere `justify-content` e `align-items` quando la direzione è `column`. Gli assi si scambiano.
- Usare i margini per separare quando `gap` è più semplice.

## Provalo tu stesso

Costruisci una barra di navigazione: un logo a sinistra e tre link a destra, tutto centrato in verticale. Poi crea una riga di schede che vada a capo sugli schermi piccoli.
