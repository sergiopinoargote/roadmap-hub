---
title: Progettazione delle API
summary: Progetta API HTTP prevedibili, sicure da modificare e facili da usare.
---

Un'API è una promessa per chi ci costruisce sopra. Nomi prevedibili ed errori chiari fanno risparmiare molto tempo a loro e a te.

## Dai un nome alle risorse, non alle azioni

Usa sostantivi per gli URL e lascia che sia il metodo HTTP a dire cosa succede.

```text
GET    /orders          elenca gli ordini
POST   /orders          crea un ordine
GET    /orders/42       leggi un ordine
PATCH  /orders/42       aggiorna una parte
DELETE /orders/42       rimuovilo
```

## Usa correttamente i codici di stato

Restituisci 200 o 201 in caso di successo, 400 quando la richiesta è sbagliata, 401 quando chi chiama non ha effettuato l'accesso, 403 quando non è autorizzato, 404 quando la risorsa non esiste e 500 solo per i tuoi guasti. Non restituire 200 con un errore nascosto nel corpo.

## Rendi utili gli errori

Restituisci una struttura coerente con un codice stabile e un messaggio su cui uno sviluppatore possa agire.

```json
{ "error": { "code": "invalid_email", "message": "Email must contain an @" } }
```

## Pianifica le liste

Aggiungi la paginazione fin dall'inizio, con un limite e un cursore o una pagina. Lascia che i client filtrino e ordinino con parametri di query invece di inventare un endpoint nuovo per ogni esigenza.

## Versiona e non rompere

Aggiungere un campo è sicuro. Rinominarne o rimuoverne uno rompe i client. Quando devi fare una modifica incompatibile, metti la versione nell'URL o in un header e tieni attiva la vecchia per un po'.

## Mettila in sicurezza

Autentica ogni richiesta, controlla i permessi sul server, limita la frequenza dei chiamanti e valida tutto l'input.

## Documentala

Pubblica una descrizione OpenAPI con esempi di richieste e risposte. Se non è documentata, le persone andranno a tentoni.
