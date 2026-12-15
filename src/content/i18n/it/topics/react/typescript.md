---
title: "TypeScript con React"
summary: 'TypeScript controlla props, stato ed eventi mentre scrivi. Descrivi le props con un tipo e intercetta usi errati prima di eseguire l''app.'
---

## Tipi per i componenti

Descrivi le props di un componente con un `type`. L'editor le completa automaticamente e segnala errori in ogni punto in cui il componente viene usato.

```tsx
import type { ReactNode } from 'react';

type ButtonProps = {
  label: string;
  onClick: () => void;
  variant?: 'primary' | 'ghost';
  children?: ReactNode;
};

function Button({ label, onClick, variant = 'primary' }: ButtonProps) {
  return <button className={variant} onClick={onClick}>{label}</button>;
}

type User = { id: number; name: string };

function UserList() {
  const [users, setUsers] = useState<User[]>([]);
  const [selected, setSelected] = useState<User | null>(null);
  return <p>{users.length} users, {selected?.name ?? 'none selected'}</p>;
}
```

```figure
type: flow
caption: "I tipi intercettano gli errori presto."
items:
  - label: "Scrivi <Button />"
    note: "Dimentichi il label."
    icon: code
  - label: "L'editor avvisa"
    note: "Sottolineatura rossa."
    icon: warning
  - label: "Lo correggi"
    note: "Prima di eseguire."
    icon: check
```

- Dai un tipo a `useState` quando il valore iniziale non lo mostra, come `useState<User | null>(null)`.
- Usa `?` per le props opzionali.
- Usa unioni di stringhe come `"primary" | "ghost"` invece di `string`.

```figure
type: compare
caption: "Props con tipi o senza?"
columns:
  - title: "Senza tipi"
    items:
      - "Si può passare qualsiasi valore"
      - "Errori trovati a runtime"
      - "Nessun completamento automatico"
  - title: "Con tipi"
    items:
      - "I valori errati vengono rifiutati"
      - "Errori trovati nell'editor"
      - "Buon completamento automatico"
```

## Errori comuni

- Usare `any` per zittire un errore che non capisci.
- Tipizzare a mano i gestori di eventi quando l'inferenza funziona.
- Dimenticare che i tipi non controllano i dati del server a runtime.

## Provalo tu stesso

Converti un componente `Card` in TypeScript con le props `title`, `subtitle` (opzionale) e `onClose`. Prova a passare un numero come `title`.
