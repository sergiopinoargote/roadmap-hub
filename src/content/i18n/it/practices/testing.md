---
title: Test
summary: Scrivi test che trovano bug reali senza rallentarti.
---

I test ti permettono di cambiare il codice senza paura. L'obiettivo non è un numero di copertura, ma la fiducia che il comportamento importante continui a funzionare.

## Testa il comportamento, non l'implementazione

Controlla cosa restituisce una funzione o cosa vede l'utente, non come funziona dentro. I test legati ai dettagli interni si rompono a ogni refactoring, anche quando non c'è alcun problema.

```js
test('adds tax to the total', () => {
  expect(totalWithTax(100, 0.2)).toBe(120);
});
```

## Combina tre tipi di test

- **I test unitari** controllano rapidamente piccole parti di logica. Scrivine molti.
- **I test di integrazione** verificano che le parti funzionino insieme, come una route e il suo database. Scrivine un buon numero.
- **I test end-to-end** guidano un browser reale attraverso flussi chiave come accedere e pagare. Scrivine pochi, perché sono lenti.

## Mantieni i test veloci e indipendenti

Ogni test deve preparare i propri dati e non dipendere dall'esecuzione di un altro prima di lui. Una suite lenta o instabile viene ignorata.

## Per i bug, scrivi prima il test che fallisce

Quando trovi un bug, scrivi un test che lo riproduca, osservalo fallire, poi correggi il codice. Il bug non potrà più tornare in silenzio.

## Dai ai test nomi come frasi

`rejects a password shorter than 8 characters` ti dice cosa si è rotto senza aprire il file.

## Non simulare tutto

Simula ciò che non controlli, come i servizi di pagamento. Se simuli il tuo stesso codice, il test dimostra per lo più che funziona il mock.

## Esegui i test automaticamente

Esegui la suite a ogni pull request. Un test che nessuno esegue non protegge nulla.
