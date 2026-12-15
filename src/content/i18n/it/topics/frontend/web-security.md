---
title: "Sicurezza web"
summary: 'La sicurezza web protegge i tuoi utenti e i loro dati. Impara gli attacchi comuni, XSS e CSRF, e le abitudini che li fermano.'
---

## Pensa come un ospite attento

Ogni sito su internet viene messo alla prova dagli attaccanti. Non devi essere un esperto per evitare i problemi più comuni. Poche abitudini fermano la maggior parte degli attacchi.

```figure
type: layers
caption: "Le tue difese, dal browser al server."
items:
  - label: HTTPS
    note: Cifra la connessione.
    icon: lock
  - label: Output sicuro
    note: Non trattare mai il testo dell'utente come codice.
    icon: code
  - label: Controlli sul server
    note: Valida e autorizza ogni richiesta.
    icon: server
  - label: Segreti segreti
    note: Password e chiavi restano sul server.
    icon: warning
```

## XSS: il codice di qualcun altro sulla tua pagina

Il **cross-site scripting** avviene quando un sito mette il testo dell'utente nella pagina come HTML. Un attaccante scrive uno script al posto di un commento, e viene eseguito nei browser di altre persone.

```js
// Pericoloso: il testo viene letto come HTML
comment.innerHTML = userText;

// Sicuro: il testo è solo testo
comment.textContent = userText;
```

Framework come React fanno l'escape del testo di default. Il pericolo ritorna quando li aggiri, per esempio con `dangerouslySetInnerHTML`.

Un header **Content Security Policy** aggiunge un secondo livello: dice al browser quali script possono essere eseguiti.

## CSRF: una richiesta che non volevi inviare

La **falsificazione di richiesta tra siti** (CSRF) inganna il tuo browser perché invii una richiesta, come "trasferisci denaro", a un sito dove hai fatto l'accesso.

```figure
type: compare
caption: "Due attacchi, due difese principali."
columns:
  - title: XSS
    items:
      - Il codice dell'attaccante gira sulla tua pagina
      - Fai l'escape dell'output
      - Usa una Content Security Policy
  - title: CSRF
    items:
      - Una richiesta nascosta usa il tuo accesso
      - Cookie SameSite
      - Token CSRF nei moduli
```

```http
Set-Cookie: session=abc123; HttpOnly; Secure; SameSite=Lax
```

- `HttpOnly` nasconde il cookie a JavaScript.
- `Secure` lo invia solo su HTTPS.
- `SameSite=Lax` impedisce alla maggior parte delle richieste tra siti di portarlo con sé.

## Non fidarti mai del browser

Chiunque può cambiare ciò che il browser invia. I controlli nel tuo JavaScript aiutano l'utente, ma non sono sicurezza.

```figure
type: flow
caption: "Ogni richiesta va controllata sul server."
items:
  - label: Arriva la richiesta
    note: Può venire da chiunque.
    icon: globe
  - label: L'utente ha fatto l'accesso?
    note: Autenticazione.
    icon: user
  - label: Ha il permesso?
    note: Autorizzazione.
    icon: lock
  - label: I dati sono validi?
    note: Validazione.
    icon: check
```

## Password e segreti

- Non salvare mai le password in chiaro. Usa un hash lento come bcrypt o argon2.
- Non mettere mai chiavi API o segreti nel codice front-end o in Git. Chiunque può leggerli.
- Tieni aggiornate le dipendenze: `npm audit` mostra i problemi noti.

## Errori comuni

- Usare `innerHTML` con testo dell'utente.
- Mettere chiavi segrete in JavaScript che gira nel browser.
- Controllare i permessi solo nel front-end.
- Usare HTTP invece di HTTPS.

## Provalo tu stesso

Crea un piccolo modulo di commenti. Prima mostra i commenti con `innerHTML` e scrivi `<b>grassetto</b>` per vedere che diventa HTML. Poi passa a `textContent` e guarda la differenza.
