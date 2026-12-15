---
title: "Validación de entradas"
summary: 'Nunca confíes en datos de fuera. Comprueba cada entrada en la puerta de tu API y rechaza lo que no encaje.'
---

## Comprueba en la puerta

Los clientes pueden enviar cualquier cosa: campos ausentes, tipos incorrectos, textos enormes o datos hostiles. Valida en el borde, con un esquema, antes de que los datos lleguen a tu lógica o base de datos.

```js
import { z } from 'zod';

const CreateUser = z.object({
  name: z.string().min(1).max(80),
  email: z.string().email(),
  age: z.number().int().min(13).max(120).optional(),
});

app.post('/users', (req, res) => {
  const result = CreateUser.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({
      error: { code: 'VALIDATION_ERROR', issues: result.error.issues },
    });
  }
  const user = createUser(result.data);   // only clean data goes on
  res.status(201).json(user);
});
```

```figure
type: flow
caption: "La validación en el camino de la petición."
items:
  - label: "Petición"
    note: "Llegan datos sin procesar."
    icon: browser
  - label: "Comprobación del esquema"
    note: "Tipos, rangos, formatos."
    icon: gear
  - label: "Lógica de negocio"
    note: "Solo datos limpios."
    icon: code
  - label: "400 si es inválido"
    note: "Con detalles claros."
    icon: warning
```

```figure
type: compare
caption: "¿Validación en cliente o servidor?"
columns:
  - title: "En el navegador"
    items:
      - "Respuesta rápida al usuario"
      - "Se puede saltar"
      - "Agradable de tener"
  - title: "En el servidor"
    items:
      - "No se puede saltar"
      - "La protección real"
      - "Obligatoria"
```

## Errores comunes

- Validar solo en el front end.
- Aceptar en silencio campos extra desconocidos.
- Devolver errores vagos. Di qué campo falló y por qué.

## Pruébalo tú mismo

Escribe un esquema para una petición "crear producto" con nombre, precio (número positivo) y etiquetas (máximo cinco). Pruébalo con entradas incorrectas.
