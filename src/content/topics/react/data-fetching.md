---
title: 'Data fetching'
summary: 'Load data from a server in React with an effect, and always show loading and error states. Libraries can do much of this for you.'
resources:
  - type: docs
    title: 'TanStack Query'
    url: https://tanstack.com/query/latest
  - type: docs
    title: 'Synchronizing with effects'
    url: https://react.dev/learn/synchronizing-with-effects
---

## Fetch, then show

A component needs three states for data: loading, error and success. Fetching goes in an effect, with a flag to ignore answers that arrive too late.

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
caption: "A data request in React."
items:
  - label: "Render"
    note: "Shows Loading."
    icon: browser
  - label: "Effect"
    note: "Calls the server."
    icon: gear
  - label: "Answer"
    note: "Saved in state."
    icon: database
  - label: "Render again"
    note: "Shows the list."
    icon: check
```

```figure
type: compare
caption: "By hand or with a library?"
columns:
  - title: "By hand"
    items:
      - "Good to learn how it works"
      - "You write loading, error, cache"
      - "Easy to get wrong"
  - title: "Library (React Query, SWR)"
    items:
      - "Cache and retries built in"
      - "Less code"
      - "Best for real apps"
```

## Common mistakes

- Forgetting the loading and error states.
- No cleanup, so an old request replaces a newer one.
- Fetching in many places that could share one request.

## Try it yourself

Fetch a list from a public API, show loading and error states, then add a search box that refetches when the text changes.
