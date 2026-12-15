---
title: "Design responsive"
summary: 'Il design responsive fa funzionare bene una stessa pagina su telefoni, tablet e computer adattandosi alla larghezza dello schermo.'
---

## Un sito, ogni schermo

Le persone aprono il tuo sito su un telefono, un tablet e un monitor grande. Il **design responsive** fa sì che la stessa pagina si adatti a ogni schermo invece di rompersi.

```figure
type: flow
caption: "Lo stesso HTML, tre impaginazioni diverse."
items:
  - label: Telefono
    note: Una colonna.
    icon: phone
  - label: Tablet
    note: Due colonne.
    icon: browser
  - label: Desktop
    note: Tre colonne e una barra laterale.
    icon: globe
```

## Passo 1: il tag viewport

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
```

Mettilo nell'`head`. Senza, i telefoni fingono di essere larghi e rimpiccioliscono la tua pagina.

## Passo 2: costruisci prima per gli schermi piccoli

Scrivi prima l'impaginazione semplice del telefono. Poi aggiungi regole per gli schermi più grandi. Si chiama **mobile first**.

```css
.cards {
  display: grid;
  gap: 16px;
  grid-template-columns: 1fr;          /* telefono: una colonna */
}

@media (min-width: 600px) {
  .cards { grid-template-columns: 1fr 1fr; }      /* tablet */
}

@media (min-width: 960px) {
  .cards { grid-template-columns: repeat(3, 1fr); } /* desktop */
}
```

Una **media query** applica le sue regole solo quando la condizione è vera. `min-width: 600px` significa "quando lo schermo è largo almeno 600px".

## Passo 3: unità flessibili

```figure
type: compare
caption: "Le dimensioni fisse si rompono. Quelle flessibili si adattano."
columns:
  - title: Fisse
    items:
      - width 800px
      - font-size 14px
      - Scorre di lato su un telefono
  - title: Flessibili
    items:
      - max-width 100%
      - rem e %
      - Entra in qualsiasi schermo
```

```css
img { max-width: 100%; height: auto; }   /* le immagini non straripano mai */
body { font-size: 1rem; }                /* relativo all'impostazione dell'utente */
.container { width: min(100% - 2rem, 70rem); margin-inline: auto; }
```

## Errori comuni

- Dimenticare il tag meta viewport.
- Impostare larghezze fisse in pixel su blocchi grandi.
- Provare solo sul proprio computer. Premi `F12` e usa la barra dei dispositivi per provare le dimensioni del telefono.

## Provalo tu stesso

Prendi una pagina con tre schede. Fai in modo che siano una colonna sui telefoni, due sui tablet e tre sui desktop. Provala con la barra dei dispositivi degli DevTools.
