---
title: "CSS"
summary: 'CSS controlla l''aspetto dell''HTML: colori, caratteri, spazi e impaginazione. Selezioni elementi e dai loro delle regole.'
---

## Cos'è CSS

L'HTML dice cosa c'è nella pagina. **CSS** dice che aspetto ha. Con CSS cambi colori, caratteri, spazi e la posizione delle cose.

```figure
type: flow
caption: "Una regola CSS sceglie degli elementi e ne cambia l'aspetto."
items:
  - label: Selettore
    note: Quali elementi? Per esempio tutti i p.
    icon: code
  - label: Proprietà
    note: Cosa cambiare? Per esempio color.
    icon: gear
  - label: Valore
    note: In cosa? Per esempio blu.
    icon: check
```

## La tua prima regola

```css
p {
  color: darkblue;
  font-size: 18px;
}
```

`p` è il selettore. Tutto ciò che sta tra `{ }` è l'elenco delle dichiarazioni. Ognuna ha una proprietà, i due punti, un valore e un punto e virgola.

## Tre modi per scegliere gli elementi

```css
/* per tag: tutti i paragrafi */
p { margin: 0 0 1rem; }

/* per classe: elementi con class="card" */
.card { padding: 1rem; border: 1px solid #ccc; }

/* per id: l'unico elemento con id="title" */
#title { font-size: 2rem; }
```

```html
<h1 id="title">Il mio sito</h1>
<div class="card">Una scheda</div>
<div class="card">Un'altra scheda</div>
```

Usa quasi sempre le classi. Un id deve essere unico nella pagina.

## Aggiungi CSS a una pagina

```html
<head>
  <link rel="stylesheet" href="styles.css">
</head>
```

Metti le regole in `styles.css` e collegalo dall'`head`. Un solo file può dare stile a molte pagine.

## Quando due regole litigano

```figure
type: compare
caption: "Vince la regola più specifica o quella scritta dopo."
columns:
  - title: Perde
    items:
      - 'p { color: red; }'
      - Scritta per prima
  - title: Vince
    items:
      - '.intro { color: green; }'
      - La classe è più specifica del tag
```

Il browser preferisce il selettore più specifico. Se sono ugualmente specifici, vince quello scritto per ultimo.

## Errori comuni

- Dimenticare il punto e virgola alla fine di una dichiarazione.
- Sbagliare il nome di una proprietà, come `colour` invece di `color`.
- Usare il selettore di id `#` quando volevi quello di classe `.`.
- Dimenticare di collegare il foglio di stile.

## Provalo tu stesso

Crea `styles.css`. Rendi rossi tutti gli `h1`, dai alla classe `.card` un bordo grigio e un po' di spazio interno, e collega il file alla tua pagina HTML.
