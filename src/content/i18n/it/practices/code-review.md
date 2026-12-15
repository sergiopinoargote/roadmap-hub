---
title: Code review
summary: Dai e ricevi revisioni che migliorano il codice e mantengono il team in armonia.
---

La code review trova bug, diffonde conoscenza e mantiene coerente il codice. Funziona meglio quando è rapida, specifica e gentile.

## Come autore

- Tieni la modifica piccola e mirata. I revisori perdono concentrazione dopo poche centinaia di righe.
- Spiega il perché nella descrizione, collega la issue e di' come hai testato.
- Rivedi prima il tuo diff e togli il rumore.
- Considera i commenti come feedback sul codice, non su di te.

## Come revisore

Inizia capendo cosa dovrebbe fare la modifica. Poi guarda, in quest'ordine:

1. **Correttezza.** Funziona, compresi casi limite e guasti?
2. **Progettazione.** Si adatta al sistema ed evita complessità inutile?
3. **Sicurezza.** Ci sono rischi di sicurezza, prestazioni o dati?
4. **Test.** Coprono il nuovo comportamento?
5. **Leggibilità.** La prossima persona potrebbe capirlo?

Lascia le discussioni di stile a un formatter e a un linter, così le persone dedicano il tempo a ciò che conta.

## Scrivi commenti utili

Di' cosa vedi, perché conta e cosa suggerisci. Fai domande invece di dare ordini.

```text
Bene: This loop queries the database once per item. Could we fetch them
      in one query? With 1,000 users this will get slow.
Male: This is wrong.
```

Segna le piccole preferenze come facoltative, per esempio con "nit:", così l'autore sa cosa deve cambiare.

## Sii rapido

Rispondi entro un giorno lavorativo. Una pull request che aspetta giorni blocca l'autore e invecchia.

## Approva quando è abbastanza buono

Il codice non deve essere perfetto. Se migliora la base di codice e non ha problemi seri, approvalo e vai avanti.
