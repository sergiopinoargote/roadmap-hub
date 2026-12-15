---
title: "DevTools del browser"
summary: 'Gli DevTools sono strumenti del browser per ispezionare una pagina, provare il CSS, leggere gli errori e vedere le richieste di rete.'
---

## Il tuo browser ha un'officina

Ogni browser moderno include gli **DevTools**. Puoi guardare dentro qualsiasi pagina, cambiarla dal vivo e trovare i bug. Niente di ciò che cambi lì viene salvato sul sito vero, quindi è sicuro sperimentare.

Aprili con `F12`, oppure clicca con il tasto destro su qualsiasi cosa nella pagina e scegli **Ispeziona**.

```figure
type: layers
caption: "I quattro pannelli che userai di più."
items:
  - label: Elements
    note: Vedere e modificare HTML e CSS.
    icon: code
  - label: Console
    note: Leggere gli errori, eseguire JavaScript.
    icon: terminal
  - label: Network
    note: Vedere ogni richiesta.
    icon: globe
  - label: Application
    note: Guardare lo storage e i cookie.
    icon: database
```

## Elements: prova il tuo CSS dal vivo

1. Clicca con il tasto destro su un titolo e scegli **Ispeziona**.
2. A destra trova il pannello **Styles**.
3. Clicca su un valore, come un colore, e cambialo. La pagina si aggiorna subito.
4. Spunta o togli la spunta a una proprietà per attivarla o disattivarla.

Passa il mouse su un elemento dell'HTML per evidenziarlo nella pagina. Il diagramma colorato mostra margine, bordo e padding.

## Console: errori ed esperimenti

```js
// Scrivi questo nella Console e premi Invio
document.title
document.querySelectorAll('a').length
```

I messaggi rossi sono errori. Clicca sul link del file accanto a uno per andare alla riga che l'ha causato. Nel tuo codice, `console.log(value)` stampa un valore qui.

```js
const user = { name: 'Ana' };
console.log(user);       // guarda dentro un oggetto
console.table([user]);   // bella tabella
```

## Network: guarda ogni richiesta

Ricarica la pagina con la scheda Network aperta. Vedi ogni file che il browser carica, il suo codice di stato, dimensione e tempo.

```figure
type: compare
caption: "Cosa cercare nella scheda Network."
columns:
  - title: Problemi
    items:
      - Righe rosse con 404 o 500
      - Immagini molto grandi
      - Richieste lente
  - title: Buoni segnali
    items:
      - Stato 200
      - File piccoli
      - Tempi di caricamento rapidi
```

## Modalità responsive

Clicca sulla piccola icona di telefono e tablet nella barra per provare il tuo sito con le dimensioni di un telefono.

## Errori comuni

- Modificare negli DevTools e dimenticare che i cambiamenti spariscono al ricaricamento. Copia la modifica buona nel tuo codice.
- Ignorare gli errori rossi della console.
- Provare solo su schermo grande.

## Provalo tu stesso

Apri un sito qualsiasi, cambia il colore di sfondo della pagina in Elements, trova una richiesta in Network e leggi il suo codice di stato, ed esegui `document.title` nella Console.
