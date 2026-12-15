---
title: "Accessibilità"
summary: 'I siti accessibili funzionano per tutti, comprese le persone che usano tastiera, screen reader o zoom. Poche abitudini coprono quasi tutto.'
---

## Perché conta

Alcuni visitatori non possono vedere lo schermo, non possono usare il mouse o vedono i colori in modo diverso. Altri sono semplicemente in una strada piena di sole. Un sito **accessibile** funziona per tutti loro, ed è di solito più facile per tutti.

```figure
type: layers
caption: "Quattro abitudini che coprono quasi tutti i casi."
items:
  - label: Elementi veri
    note: button, a, nav, label.
    icon: code
  - label: Alternative testuali
    note: alt sulle immagini, etichette sui campi.
    icon: file
  - label: Accesso da tastiera
    note: Tab, Invio, focus visibile.
    icon: terminal
  - label: Buon contrasto
    note: Il testo si legge facilmente.
    icon: check
```

## 1. Usa l'elemento giusto

```html
<!-- Male: non raggiungibile con la tastiera -->
<div onclick="open()">Menu</div>

<!-- Bene: riceve il focus e funziona con Invio e Spazio -->
<button type="button">Menu</button>
```

## 2. Aggiungi alternative testuali

```html
<img src="chart.png" alt="Le vendite sono cresciute del 20% da gennaio a marzo">
<img src="line.png" alt="">          <!-- solo decorativa: alt vuoto -->

<label for="email">Email</label>
<input id="email" type="email">
```

Uno screen reader legge ad alta voce il testo `alt`. Descrivi ciò che conta. Per un'immagine decorativa usa un `alt` vuoto.

## 3. Mantieni visibile il focus della tastiera

Prova il tuo sito usando solo il tasto `Tab`. Devi sempre vedere dove sei.

```css
/* Non farlo mai senza un sostituto */
button:focus { outline: none; }

/* Fai invece così */
button:focus-visible {
  outline: 3px solid #1d4ed8;
  outline-offset: 2px;
}
```

## 4. Contrasto sufficiente

```figure
type: compare
caption: "Tutti riescono a leggerlo?"
columns:
  - title: Poco contrasto
    items:
      - Grigio chiaro su bianco
      - Difficile da leggere all'aperto
      - Non va bene per molte persone
  - title: Buon contrasto
    items:
      - Testo scuro su sfondo chiaro
      - Rapporto di almeno 4,5 a 1
      - Facile per tutti
```

Non usare solo il colore per dare significato. Aggiungi un'icona o un testo a un errore, non solo il rosso.

## Prova rapida

1. Metti via il mouse e usa solo `Tab`, `Invio` e `Spazio`.
2. Ingrandisci la pagina al 200%.
3. Esegui il controllo di accessibilità di Lighthouse negli DevTools.

## Errori comuni

- Togliere il contorno del focus.
- Usare i titoli solo per la loro dimensione.
- Testo segnaposto al posto delle etichette.
- Link che dicono solo "clicca qui". Di' dove porta il link.

## Provalo tu stesso

Prendi una tua pagina, navigala solo con la tastiera e annota tre cose difficili da raggiungere o da vedere. Sistemale.
