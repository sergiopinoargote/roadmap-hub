---
title: "TypeScript con React"
summary: 'TypeScript comprueba tus props, estado y eventos mientras escribes. Describe las props con un tipo y detecta usos erróneos antes de ejecutar la app.'
---

## Tipos para componentes

Describe las props de un componente con un `type`. El editor las autocompleta y marca errores en cada lugar donde se usa el componente.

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
caption: "Los tipos detectan errores pronto."
items:
  - label: "Escribes <Button />"
    note: "Olvidas el label."
    icon: code
  - label: "El editor avisa"
    note: "Subrayado rojo."
    icon: warning
  - label: "Lo arreglas"
    note: "Antes de ejecutar."
    icon: check
```

- Da un tipo a `useState` cuando el valor inicial no lo muestra, como `useState<User | null>(null)`.
- Usa `?` para props opcionales.
- Usa uniones de texto como `"primary" | "ghost"` en lugar de `string`.

```figure
type: compare
caption: "¿Props con tipos o sin tipos?"
columns:
  - title: "Sin tipos"
    items:
      - "Se puede pasar cualquier valor"
      - "Los errores se ven al ejecutar"
      - "Sin autocompletado"
  - title: "Con tipos"
    items:
      - "Se rechazan valores incorrectos"
      - "Los errores se ven en el editor"
      - "Buen autocompletado"
```

## Errores comunes

- Usar `any` para silenciar un error que no entiendes.
- Tipar manejadores de eventos a mano cuando la inferencia funciona.
- Olvidar que los tipos no comprueban los datos del servidor en tiempo de ejecución.

## Pruébalo tú mismo

Convierte un componente `Card` a TypeScript con las props `title`, `subtitle` (opcional) y `onClose`. Prueba a pasar un número como `title`.
