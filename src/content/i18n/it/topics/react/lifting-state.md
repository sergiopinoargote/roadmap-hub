---
title: "Condividere lo stato"
summary: 'Quando due componenti hanno bisogno degli stessi dati, sposta lo stato nel loro genitore comune più vicino e passalo in giù come props.'
---

## Condividi lo stato tra fratelli

I fratelli non possono passarsi dati direttamente. Metti lo stato nel loro genitore. Il genitore dà a ogni figlio il valore e una funzione per cambiarlo.

```jsx
function Parent() {
  const [query, setQuery] = useState('');

  return (
    <>
      <SearchBox query={query} onChange={setQuery} />
      <Results query={query} />
    </>
  );
}

function SearchBox({ query, onChange }) {
  return <input value={query} onChange={(e) => onChange(e.target.value)} />;
}

function Results({ query }) {
  return <p>Searching for: {query}</p>;
}
```

```figure
type: flow
caption: "Dati in giù, eventi in su."
items:
  - label: "Genitore"
    note: "Possiede lo stato."
    icon: box
  - label: "Props in giù"
    note: "Valore e setter."
    icon: code
  - label: "Evento del figlio"
    note: "L'utente scrive."
    icon: user
  - label: "Il genitore aggiorna"
    note: "Entrambi i figli si aggiornano."
    icon: check
```

```figure
type: compare
caption: "Dove deve vivere lo stato?"
columns:
  - title: "Vicino a dove si usa"
    items:
      - "Più facile da capire"
      - "Meno re-render"
      - "Scelta predefinita"
  - title: "Spostato in un genitore"
    items:
      - "Serve a più componenti"
      - "Un'unica fonte di verità"
      - "Solo quando devi condividere"
```

## Errori comuni

- Spostare lo stato più in alto del necessario.
- Tenere una copia dello stesso valore in entrambi i figli.
- Passare lo stato attraverso molti livelli. In quel caso considera il contesto.

## Provalo tu stesso

Crea due input di temperatura (Celsius e Fahrenheit) sincronizzati, usando un solo valore di stato nel genitore.
