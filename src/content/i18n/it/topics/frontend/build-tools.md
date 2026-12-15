---
title: "Strumenti di build"
summary: 'Gli strumenti di build trasformano il codice che scrivi in file veloci che i browser possono caricare, e ti danno un server di sviluppo con aggiornamenti immediati.'
---

## Perché ne abbiamo bisogno

I progetti moderni usano molti file, moduli, TypeScript e framework. I browser non possono caricare tutto direttamente. Uno **strumento di build** legge il tuo progetto, unisce e riduce i file, e dà al browser qualcosa di veloce da caricare.

```figure
type: flow
caption: "Dal tuo codice sorgente a un sito pronto da pubblicare."
items:
  - label: Il tuo codice sorgente
    note: Molti file, moduli, TypeScript.
    icon: code
  - label: Strumento di build
    note: Vite, webpack, esbuild.
    icon: gear
  - label: File raggruppati
    note: Pochi, piccoli, ottimizzati.
    icon: box
  - label: Il browser li carica
    note: Veloce.
    icon: browser
```

## Cosa fa uno strumento di build

- **Raggruppa** molti moduli in pochi file.
- **Minifica** il codice togliendo spazi e accorciando i nomi, così i file pesano meno.
- **Trasforma** la sintassi nuova o TypeScript in codice che i browser capiscono.
- **Serve** il tuo progetto in locale e aggiorna la pagina quando salvi.

## Inizia un progetto con Vite

```bash
npm create vite@latest my-app
cd my-app
npm install
npm run dev
```

Apri l'indirizzo che stampa, di solito `http://localhost:5173`. Modifica un file e salva: il browser si aggiorna da solo.

## I due comandi che userai

```figure
type: compare
caption: "Sviluppo contro produzione."
columns:
  - title: npm run dev
    items:
      - Server locale
      - Aggiornamenti immediati mentre programmi
      - Non ottimizzato nelle dimensioni
  - title: npm run build
    items:
      - Crea una cartella dist
      - Minificato e raggruppato
      - Ciò che carichi su un hosting
```

```bash
npm run build     # crea la cartella dist/
npm run preview   # prova in locale il sito già costruito
```

## Quale scegliere?

Vite è la scelta amichevole di default per la maggior parte dei nuovi progetti. Next.js, Astro e altri framework includono già il loro passo di build, quindi non lo configuri tu.

## Errori comuni

- Caricare la cartella `src` invece della cartella `dist`.
- Modificare i file dentro `dist`. Vengono sovrascritti a ogni build.
- Dimenticare che le variabili d'ambiente devono seguire le regole di nome dello strumento.

## Provalo tu stesso

Crea un progetto Vite, cambia il testo del titolo e guarda il browser aggiornarsi. Poi esegui `npm run build` e apri la cartella `dist` per vedere il risultato.
