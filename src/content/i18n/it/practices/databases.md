---
title: Database
summary: Modella i dati con cura, interrogali in sicurezza e mantienili veloci man mano che crescono.
---

Il database di solito sopravvive al codice dell'applicazione. Una buona struttura fin dall'inizio evita dolorose migrazioni più avanti.

## Modella prima i dati

Scrivi cosa memorizzi e come è collegato prima di creare le tabelle. Dai a ogni tabella una chiave primaria. Usa le chiavi esterne così il database stesso rifiuta dati che non puntano a nulla.

## Normalizza, poi denormalizza di proposito

Memorizza ogni fatto una sola volta. Se l'indirizzo di un cliente compare in dieci tabelle, ci sono dieci posti che possono diventare obsoleti. Duplica i dati deliberatamente solo quando hai misurato che serve, per esempio per un report lento.

## Scegli con cura i tipi

Usa tipi reali: `timestamp` per le date, `numeric` per il denaro, `boolean` per i flag. Memorizzare tutto come testo rende più difficili validazione e ordinamento.

## Aggiungi indici dove cerchi

Un indice rende veloci le ricerche su una colonna, ma rallenta le scritture e occupa spazio. Indicizza le colonne usate in `WHERE`, `JOIN` e `ORDER BY` nelle query frequenti e verifica con `EXPLAIN` che il database le usi.

```sql
CREATE INDEX orders_customer_id_idx ON orders (customer_id);
```

## Interroga in sicurezza

Usa sempre parametri invece di costruire SQL con le stringhe. Seleziona solo le colonne che ti servono ed evita di eseguire una query per riga in un ciclo. Recupera le righe correlate con un join o con un'unica query raggruppata.

## Usa le transazioni

Raggruppa in una transazione i passaggi che devono riuscire o fallire insieme, come spostare denaro tra conti, così non ti ritrovi mai con mezza modifica.

## Cambia lo schema con le migrazioni

Tieni ogni modifica dello schema in un file di migrazione versionato in Git. Fai le modifiche in passi piccoli e reversibili così puoi distribuire senza downtime.

## Fai backup e testa il ripristino

Un backup che non hai mai ripristinato è solo una speranza. Pianifica i backup ed esercitati a recuperare da essi.
