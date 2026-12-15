---
title: 'TypeScript with React'
summary: 'TypeScript checks your props, state and events while you write. Describe props with a type and catch wrong usage before running the app.'
resources:
  - type: docs
    title: 'Using TypeScript'
    url: https://react.dev/learn/typescript
  - type: docs
    title: 'TypeScript documentation'
    url: https://www.typescriptlang.org/docs/
---

## Types for components

Describe the props of a component with a `type`. The editor then autocompletes them and flags mistakes at every place the component is used.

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
caption: "Types catch mistakes early."
items:
  - label: "You write <Button />"
    note: "Forget the label."
    icon: code
  - label: "Editor warns"
    note: "Red underline."
    icon: warning
  - label: "You fix it"
    note: "Before running."
    icon: check
```

- Give `useState` a type when the start value does not show it, such as `useState<User | null>(null)`.
- Use `?` for optional props.
- Use string unions like `"primary" | "ghost"` instead of plain `string`.

```figure
type: compare
caption: "Typed or untyped props?"
columns:
  - title: "Untyped"
    items:
      - "Any value can be passed"
      - "Typos found at runtime"
      - "No autocomplete"
  - title: "Typed"
    items:
      - "Wrong values are rejected"
      - "Typos found in the editor"
      - "Good autocomplete"
```

## Common mistakes

- Using `any` to silence an error you do not understand.
- Typing event handlers by hand when inference works.
- Forgetting that types do not check data from servers at runtime.

## Try it yourself

Convert a `Card` component to TypeScript with props `title`, `subtitle` (optional) and `onClose`. Try passing a number as `title`.
