---
title: "Forse non ti serve un effetto"
summary: 'Molti effetti non servono. Calcola i valori durante il render e gestisci le azioni nei gestori di eventi. Il codice diventa più corto e sicuro.'
---

## Gli effetti sono una via di fuga

Un effetto serve a sincronizzare con qualcosa fuori da React. Se trasformi solo dati o reagisci a un clic, non ne hai bisogno.

```jsx
// Not needed: an effect to compute a value
function Bad({ items }) {
  const [count, setCount] = useState(0);
  useEffect(() => setCount(items.length), [items]);
  return <p>{count}</p>;
}

// Better: calculate it while rendering
function Good({ items }) {
  const count = items.length;
  return <p>{count}</p>;
}

// Better: handle it in the event, not in an effect
function Save() {
  function handleClick() {
    sendToServer();
    showToast('Saved');
  }
  return <button onClick={handleClick}>Save</button>;
}
```

```figure
type: compare
caption: "Effetto o no?"
columns:
  - title: "Non serve un effetto"
    items:
      - "Valori che puoi calcolare da props o stato"
      - "Lavoro che parte da un clic"
      - "Azzerare lo stato quando cambia una prop: usa una key"
  - title: "Serve un effetto"
    items:
      - "Timer e sottoscrizioni"
      - "Parlare con un widget non React"
      - "Sincronizzare con il browser, come il titolo"
```

```figure
type: flow
caption: "Chiediti prima di scrivere un effetto."
items:
  - label: "È causato da un'azione dell'utente?"
    note: "Usa un gestore di eventi."
    icon: user
  - label: "Posso calcolarlo?"
    note: "Fallo durante il render."
    icon: code
  - label: "È fuori da React?"
    note: "Ora usa un effetto."
    icon: gear
```

## Errori comuni

- Copiare le props nello stato e poi sincronizzarle con un effetto.
- Catene di effetti in cui uno cambia lo stato che fa partire il successivo.
- Caricare dati senza pulizia, il che può mostrare risposte vecchie.

## Provalo tu stesso

Prendi un componente che salva `fullName` nello stato e lo aggiorna con un effetto da `firstName` e `lastName`. Rimuovi lo stato e l'effetto.
