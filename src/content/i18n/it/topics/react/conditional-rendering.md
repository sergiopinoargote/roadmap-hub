---
title: "Rendering condizionale"
summary: 'Mostra cose diverse a seconda dei dati. In React usi JavaScript normale: if, l''operatore ternario e &&.'

---

## Schermate diverse per casi diversi

Non esiste una sintassi speciale di React. Usi JavaScript normale per decidere cosa restituire.

```jsx
function Status({ isLoading, error, user }) {
  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Something went wrong.</p>;

  return (
    <div>
      <h2>{user.name}</h2>
      {user.isAdmin && <span>Admin</span>}
      {user.email ? <a href={'mailto:' + user.email}>Email</a> : <em>No email</em>}
    </div>
  );
}
```

```figure
type: layers
caption: "Quale strumento per quale caso?"
items:
  - label: "if con return anticipato"
    note: "Stati di caricamento ed errore."
    icon: gear
  - label: "Ternario a ? b : c"
    note: "Scegliere tra due cose."
    icon: code
  - label: "&&"
    note: "Mostrare qualcosa o niente."
    icon: check
```

Fai attenzione a `{count && <Badge />}`. Quando `count` è `0`, React mostra il numero 0. Scrivi invece `{count > 0 && <Badge />}`.

```figure
type: flow
caption: "Una tipica schermata di dati."
items:
  - label: "Caricamento"
    note: "Mostra un indicatore."
    icon: gear
  - label: "Errore"
    note: "Mostra un messaggio."
    icon: warning
  - label: "Vuoto"
    note: "Mostra un suggerimento utile."
    icon: box
  - label: "Dati"
    note: "Mostra il contenuto."
    icon: check
```

## Errori comuni

- Usare `&&` con un numero che può essere 0.
- Ternari annidati difficili da leggere. Usa `if`.
- Dimenticare gli stati vuoto ed errore.

## Provalo tu stesso

Crea un componente che mostri "Loading", "Error", "No tasks yet" o l'elenco delle attività, a seconda di tre props.
