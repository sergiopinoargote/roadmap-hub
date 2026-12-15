---
title: "Gestori di pacchetti"
summary: 'Un gestore di pacchetti come npm scarica e aggiorna librerie di codice per il tuo progetto e registra quali versioni usi.'
---

## Non scrivere tutto tu

Altri sviluppatori condividono codice utile sotto forma di **pacchetti**: aiuti per le date, librerie di interfaccia, strumenti di build. Un **gestore di pacchetti** li scarica per te e ne tiene traccia. Il più comune è **npm**, che arriva con Node.js.

```figure
type: flow
caption: "Come un pacchetto arriva nel tuo progetto."
items:
  - label: Esegui npm install
    note: Con il nome del pacchetto che vuoi.
    icon: terminal
  - label: npm interroga il registro
    note: Una gigantesca biblioteca online.
    icon: cloud
  - label: I file vengono scaricati
    note: Nella cartella node_modules.
    icon: box
  - label: Lo importi
    note: E lo usi nel tuo codice.
    icon: code
```

## Inizia un progetto

```bash
npm init -y                 # crea package.json
npm install dayjs           # aggiunge un pacchetto
```

```js
import dayjs from 'dayjs';

console.log(dayjs().format('YYYY-MM-DD'));
```

## I file importanti

```figure
type: layers
caption: "Cosa crea npm nel tuo progetto."
items:
  - label: package.json
    note: Nome, script e dipendenze.
    icon: file
  - label: package-lock.json
    note: Le versioni esatte installate.
    icon: lock
  - label: node_modules
    note: Il codice scaricato. Enorme. Non committarlo mai.
    icon: box
```

`package.json` può avere questo aspetto:

```json
{
  "name": "my-app",
  "scripts": {
    "dev": "vite",
    "build": "vite build"
  },
  "dependencies": {
    "dayjs": "^1.11.0"
  },
  "devDependencies": {
    "vite": "^5.0.0"
  }
}
```

- `dependencies` servono quando il sito funziona.
- `devDependencies` sono strumenti necessari solo durante la build.
- `scripts` sono scorciatoie: `npm run dev`.

## Comandi di ogni giorno

```bash
npm install                 # installa tutto ciò che è in package.json
npm install lodash          # aggiunge un pacchetto
npm install -D vitest       # aggiunge uno strumento di sviluppo
npm uninstall lodash        # rimuove un pacchetto
npm run build               # esegue uno script
```

## Errori comuni

- Committare la cartella `node_modules`. Aggiungila a `.gitignore`.
- Cancellare `package-lock.json` e ottenere versioni diverse su un altro computer.
- Installare un pacchetto che non conosci. Controlla prima nome, download e origine.

## Provalo tu stesso

Crea un progetto con `npm init -y`, installa `dayjs` e stampa la data di oggi in un file Node con `node index.js`.
