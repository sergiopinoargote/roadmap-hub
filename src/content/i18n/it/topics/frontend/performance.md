---
title: "Prestazioni web"
summary: 'I siti veloci trattengono i visitatori. Rendi una pagina più veloce inviando meno, caricandola con intelligenza ed evitando lavoro che blocca lo schermo.'
---

## La velocità è una funzione

Le persone abbandonano le pagine lente. Un sito veloce si usa meglio, si posiziona meglio nelle ricerche e funziona sui telefoni lenti. L'idea principale è semplice: **invia meno, e invialo più tardi se non serve ancora.**

```figure
type: layers
caption: "Da dove viene di solito la velocità."
items:
  - label: Immagini più piccole
    note: Spesso il miglioramento più grande.
    icon: file
  - label: Meno JavaScript
    note: Ogni kilobyte va analizzato ed eseguito.
    icon: code
  - label: Caricamento intelligente
    note: Carica in modo differito ciò che è fuori schermo.
    icon: cloud
  - label: Cache
    note: Non scaricare due volte.
    icon: database
```

## 1. Sistema le tue immagini

```html
<img
  src="photo-800.webp"
  srcset="photo-400.webp 400w, photo-800.webp 800w, photo-1600.webp 1600w"
  sizes="(max-width: 600px) 100vw, 800px"
  width="800" height="533"
  loading="lazy"
  alt="Un lago di montagna all'alba">
```

- Usa formati moderni come **WebP** o **AVIF**.
- `srcset` permette ai telefoni di scaricare un file più piccolo.
- `loading="lazy"` aspetta a caricare le immagini finché l'utente non si avvicina scorrendo. Non usarlo sulla prima grande immagine in alto.
- `width` e `height` evitano che la pagina salti quando compare l'immagine.

## 2. Carica meno JavaScript

```js
// Carica una libreria pesante solo quando l'utente ne ha bisogno
button.addEventListener('click', async () => {
  const { Chart } = await import('./chart.js');
  new Chart(canvas);
});
```

Rimuovi anche i pacchetti che non usi e preferisci le librerie piccole.

## 3. Misura prima

```figure
type: flow
caption: "Non indovinare mai. Misura, correggi, misura di nuovo."
items:
  - label: Misura
    note: Lighthouse negli DevTools.
    icon: gear
  - label: Trova il problema più grande
    note: Leggi il report.
    icon: warning
  - label: Correggi una cosa
    note: Per esempio ridimensiona un'immagine.
    icon: code
  - label: Misura di nuovo
    note: È migliorato?
    icon: check
```

Apri gli DevTools, scegli la scheda **Lighthouse** ed esegui un report. Guarda i tre Core Web Vitals:

- **LCP**: quanto velocemente appare il contenuto principale.
- **INP**: quanto velocemente reagisce la pagina quando clicchi.
- **CLS**: quanto le cose si spostano durante il caricamento.

## 4. Lascia che il browser salvi i file in cache

Gli hosting possono dire al browser di conservare i file per le visite successive. I file statici con un hash nel nome, come `app.4f3a9.js`, si possono mettere in cache a lungo senza rischi.

## Errori comuni

- Caricare una foto da 5 MB direttamente dalla fotocamera.
- Caricare in modo differito l'immagine principale in alto nella pagina.
- Aggiungere una libreria enorme per usare una sola piccola funzione.
- Ottimizzare senza misurare.

## Provalo tu stesso

Esegui Lighthouse su una tua pagina. Annota i tre suggerimenti più grandi, correggi il più facile ed eseguilo di nuovo.
