---
title: "Framework per React"
summary: 'React è una libreria per costruire schermate. Un framework aggiunge routing, caricamento dati e rendering lato server. Scegli in base a ciò che serve al progetto.'
---

## Libreria o framework?

React da solo ti dà componenti e stato. Le app reali hanno bisogno anche di routing, caricamento dati, build e spesso rendering lato server. Un **framework** ti dà questi pezzi insieme.

```bash
npm create vite@latest my-app -- --template react
cd my-app
npm install
npm run dev
```

```figure
type: compare
caption: "Scelte comuni."
columns:
  - title: "Vite + React"
    items:
      - "Inizio veloce e semplice"
      - "Aggiungi tu routing e dati"
      - "Buono per imparare e app a pagina singola"
  - title: "Next.js o Remix"
    items:
      - "Routing e rendering lato server inclusi"
      - "Caricamento dati integrato"
      - "Buono per siti che richiedono SEO"
```

```figure
type: layers
caption: "Cosa aggiunge un framework."
items:
  - label: "Routing"
    note: "Pagine dalle cartelle."
    icon: globe
  - label: "Rendering lato server"
    note: "HTML pronto per i motori di ricerca."
    icon: server
  - label: "Caricamento dati"
    note: "Carica prima di mostrare la pagina."
    icon: database
  - label: "Build e deploy"
    note: "Output ottimizzato."
    icon: cloud
```

Inizia con Vite per imparare React stesso. Passa a un framework quando ti servono SEO, rendering lato server o routing basato sui file.

## Errori comuni

- Scegliere un framework prima di sapere perché ti serve.
- Mescolare codice che gira solo sul server con codice solo del browser.
- Confrontare gli strumenti per moda invece che per le esigenze del progetto.

## Provalo tu stesso

Crea un progetto React con Vite, eseguilo e cambia il testo in `App.jsx`. Poi leggi la prima pagina del tutorial di Next.js ed elenca tre cose che aggiunge.
