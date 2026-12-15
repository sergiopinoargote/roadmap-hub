---
title: "Recupero dei dati"
summary: 'Carica dati da un server in React con un effetto, e mostra sempre gli stati di caricamento ed errore. Le librerie possono fare gran parte del lavoro per te.'
---

## Richiedi, poi mostra

Un componente ha bisogno di tre stati per i dati: caricamento, errore e successo. La richiesta va in un effetto, con un flag per ignorare le risposte che arrivano in ritardo.

```jsx
function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;                       // avoid old answers

    async function load() {
      try {
        const res = await fetch('/api/users');
        if (!res.ok) throw new Error('Status ' + res.status);
        const data = await res.json();
        if (!ignore) setUsers(data);
      } catch (e) {
        if (!ignore) setError(e.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    load();
    return () => { ignore = true; };
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  return <ul>{users.map((u) => <li key={u.id}>{u.name}</li>)}</ul>;
}
```

```figure
type: flow
caption: "Una richiesta di dati in React."
items:
  - label: "Render"
    note: "Mostra Loading."
    icon: browser
  - label: "Effetto"
    note: "Chiama il server."
    icon: gear
  - label: "Risposta"
    note: "Salvata nello stato."
    icon: database
  - label: "Render di nuovo"
    note: "Mostra l'elenco."
    icon: check
```

```figure
type: compare
caption: "A mano o con una libreria?"
columns:
  - title: "A mano"
    items:
      - "Buono per imparare come funziona"
      - "Scrivi caricamento, errore, cache"
      - "Facile sbagliare"
  - title: "Libreria (React Query, SWR)"
    items:
      - "Cache e nuovi tentativi inclusi"
      - "Meno codice"
      - "Meglio per app reali"
```

## Errori comuni

- Dimenticare gli stati di caricamento ed errore.
- Nessuna pulizia, così una richiesta vecchia sostituisce una più nuova.
- Caricare in molti posti che potrebbero condividere una sola richiesta.

## Provalo tu stesso

Carica un elenco da un'API pubblica, mostra gli stati di caricamento ed errore, poi aggiungi una casella di ricerca che ricarichi quando il testo cambia.
