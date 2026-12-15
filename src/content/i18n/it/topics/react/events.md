---
title: "Gestione degli eventi"
summary: 'Gli eventi permettono al tuo componente di reagire a clic, digitazione e altro. Passi una funzione a props come onClick e onChange.'

---

## Reagisci all'utente

Dai una funzione a una prop di evento. React la chiama quando l'evento accade e le consegna un oggetto evento.

```jsx
function SignupForm() {
  const [name, setName] = useState('');

  function handleSubmit(event) {
    event.preventDefault();          // stop the page reload
    console.log('Hello', name);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <button type="submit">Send</button>
    </form>
  );
}
```

```figure
type: flow
caption: "Dal clic al nuovo schermo."
items:
  - label: "Evento"
    note: "Clic, digitazione, invio."
    icon: user
  - label: "Gestore"
    note: "Viene eseguita la tua funzione."
    icon: code
  - label: "setState"
    note: "I dati cambiano."
    icon: gear
  - label: "Nuovo render"
    note: "Lo schermo si aggiorna."
    icon: check
```

- I nomi sono in camelCase: `onClick`, `onChange`, `onSubmit`.
- Passa la funzione stessa: `onClick={handle}`, non `onClick={handle()}`.
- Usa `event.preventDefault()` per fermare le azioni predefinite del browser, come il ricaricamento di un modulo.

```figure
type: compare
caption: "Due modi di scrivere un gestore."
columns:
  - title: "Funzione con nome"
    items:
      - "function handleClick() {}"
      - "Facile da leggere"
      - "Buona per codice lungo"
  - title: "Freccia inline"
    items:
      - "onClick={() => setCount(1)}"
      - "Breve"
      - "Buona per azioni di una riga"
```

## Errori comuni

- Chiamare il gestore durante il render: `onClick={save()}`.
- Dimenticare `preventDefault()` nell'invio di un modulo.
- Leggere `e.target.value` dopo un `await`. Salva prima il valore.

## Provalo tu stesso

Crea un campo di testo che mostri ciò che scrivi in un paragrafo sotto, e un pulsante che cancelli il testo.
