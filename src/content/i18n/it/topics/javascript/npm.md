---
title: "npm e strumenti"
summary: 'npm installa librerie create da altre persone ed esegue gli script del progetto. package.json è il file che descrive tutto.'
---

## Un negozio di codice già pronto

npm è il gestore di pacchetti di Node. Puoi aggiungere una libreria con un comando invece di scrivere tutto tu.

```bash
npm init -y              # create package.json
npm install dayjs        # add a library
npm install -D vitest    # add a tool for development only
npm run dev              # run a script from package.json
npm test                 # shortcut for the test script
```

```figure
type: flow
caption: "Cosa fa `npm install`."
items:
  - label: "package.json"
    note: "Elenca ciò che ti serve."
    icon: file
  - label: "npm install"
    note: "Lo scarica."
    icon: cloud
  - label: "node_modules"
    note: "Contiene le librerie."
    icon: box
```

## package.json

```json
{
  "name": "my-app",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "node index.js",
    "test": "vitest run"
  },
  "dependencies": {
    "dayjs": "^1.11.0"
  },
  "devDependencies": {
    "vitest": "^2.0.0"
  }
}
```

```figure
type: compare
caption: "Due tipi di dipendenza."
columns:
  - title: "dependencies"
    items:
      - "Servono quando l'app gira"
      - "npm install nome"
      - "Esempio: dayjs"
  - title: "devDependencies"
    items:
      - "Servono solo durante lo sviluppo"
      - "npm install -D nome"
      - "Esempio: vitest"
```

Il `^` prima di una versione significa "questa versione o una più recente compatibile". Il file lock registra le versioni esatte installate.

## Errori comuni

- Committare `node_modules` in Git. Aggiungilo a `.gitignore`.
- Cancellare il file lock. Tiene tutti sulle stesse versioni.
- Installare pacchetti che non conosci. Controllali prima.

## Provalo tu stesso

Crea una nuova cartella, esegui `npm init -y`, installa `dayjs` e stampa la data di oggi formattata con essa.
