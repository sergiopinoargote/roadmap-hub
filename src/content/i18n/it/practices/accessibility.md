---
title: Accessibilità
summary: Crea pagine utilizzabili con la tastiera, con uno screen reader o con scarsa capacità visiva.
---

Accessibilità significa che tutti possono usare ciò che costruisci, comprese le persone che navigano con la tastiera, usano uno screen reader, hanno una vista ridotta o sono con uno schermo di telefono sotto il sole. Gran parte si ottiene usando bene l'HTML.

## Usa l'elemento giusto

Un pulsante deve essere un `<button>`, un link deve essere un `<a href>` e una pagina ha bisogno di veri titoli in ordine. Gli elementi nativi offrono supporto da tastiera e il significato corretto per le tecnologie assistive.

```html
<!-- Fai così -->
<button type="button" onclick="save()">Salva</button>

<!-- Non fare così -->
<div class="btn" onclick="save()">Salva</div>
```

## Rendi tutto raggiungibile con la tastiera

Scorri la tua pagina con il tasto Tab. Dovresti raggiungere ogni controllo in un ordine logico e vedere sempre dove si trova il focus. Non rimuovere mai il contorno del focus senza sostituirlo con qualcosa di altrettanto visibile.

## Descrivi immagini e campi

- Dai alle immagini significative un `alt` che dica cosa mostrano. Usa `alt=""` per quelle decorative.
- Collega ogni campo a un `<label>`. Un placeholder non è un'etichetta, perché sparisce mentre si scrive.
- In un messaggio di errore di' cosa è andato storto e come risolvere.

## Controlla colore e dimensione

Il testo normale richiede un rapporto di contrasto di almeno 4,5:1 con lo sfondo. Non usare il colore come unico segnale: aggiungi un'icona o del testo a un errore mostrato in rosso. Lascia che il testo si ingrandisca al 200% senza rompere il layout.

## Usa ARIA con parsimonia

ARIA colma lacune che l'HTML non può. La prima regola è usare un elemento nativo se esiste. Un ARIA sbagliato è peggio di nessun ARIA.

## Testalo

Scorri con Tab ogni pagina, ingrandisci al 200% e prova uno screen reader come VoiceOver o NVDA sul flusso principale. Esegui un controllo automatico come axe, ma ricorda che trova solo una parte dei problemi.
