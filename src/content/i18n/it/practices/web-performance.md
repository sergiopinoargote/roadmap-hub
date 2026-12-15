---
title: Prestazioni web
summary: Fai caricare le pagine in fretta e rispondere con prontezza, partendo dalle modifiche che contano di più.
---

Le pagine veloci tengono le persone a leggere e ad acquistare. Misura prima, poi risolvi il problema più grande, perché andare a tentoni fa perdere tempo.

## Misura prima di cambiare qualsiasi cosa

Esegui Lighthouse negli strumenti per sviluppatori di Chrome e annota tre numeri: Largest Contentful Paint (quando compare il contenuto principale), Interaction to Next Paint (quanto in fretta reagisce la pagina) e Cumulative Layout Shift (quanto gli elementi si spostano). Testa con un profilo mobile limitato, perché la maggior parte dei tuoi visitatori non ha il tuo portatile.

## Invia meno

- Comprimi le immagini e servi formati moderni come WebP o AVIF. Dai a ogni immagine `width` e `height` così il layout non salta.
- Carica in modo differito le immagini sotto la prima schermata con `loading="lazy"`.
- Rimuovi il JavaScript non usato. Ogni libreria che aggiungi è codice che il browser deve scaricare, analizzare ed eseguire.

```html
<img
  src="/team.avif"
  width="800"
  height="450"
  alt="Il team al lavoro"
  loading="lazy"
/>
```

## Carica in modo più intelligente

Metti per primo il CSS critico e rimanda tutto ciò che la prima schermata non richiede. Usa `defer` sugli script così non bloccano il rendering. Precarica l'unico file di font usato dal tuo titolo e limitati a due famiglie di caratteri.

## Usa la cache in modo deciso

I file con un hash nel nome, come `app.3f9a1c.js`, possono essere messi in cache per un anno. Invia `Cache-Control: public, max-age=31536000, immutable` per questi e una cache breve o nulla per l'HTML che li richiama.

## Cosa non fare

- Non pubblicare un'immagine hero da 2 MB perché sul tuo monitor appare nitida.
- Non bloccare il rendering con grandi script sincroni nel `<head>`.
- Non ottimizzare qualcosa che non hai misurato.

## Lista di controllo rapida

Immagini dimensionate e compresse, script differiti, font limitati, risorse statiche in cache e un'esecuzione di Lighthouse prima e dopo ogni modifica.
