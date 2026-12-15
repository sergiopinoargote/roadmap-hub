---
title: "Agentes y herramientas"
summary: 'Un agente es un modelo que trabaja en bucle: decide, usa una herramienta, ve el resultado y decide de nuevo, hasta cumplir el objetivo. Dale límites y aprobación humana para acciones riesgosas.'
---

## Un modelo que puede actuar

```javascript
// An agent = a model in a loop that can call tools
const tools = {
  search_orders: async ({ email }) => db.findOrders(email),
  refund:        async ({ orderId }) => payments.refund(orderId),   // risky: add approval
};

async function runAgent(goal) {
  const messages = [{ role: 'user', content: goal }];
  for (let step = 0; step < 8; step++) {                 // hard limit on steps
    const reply = await llm({ messages, tools: describe(tools) });
    if (!reply.toolCall) return reply.text;              // finished: final answer

    const { name, args } = reply.toolCall;
    if (name === 'refund' && !(await askHuman(args))) {  // human approval for risky actions
      messages.push({ role: 'tool', content: 'Refund denied by a human.' });
      continue;
    }
    const result = await tools[name](args);              // act
    messages.push({ role: 'tool', content: JSON.stringify(result) });   // observe
  }
  return 'Stopped: too many steps.';
}
```

```figure
type: flow
caption: "El bucle del agente."
items:
  - label: "Objetivo"
    note: "Lo que quiere el usuario."
    icon: user
  - label: "Pensar"
    note: "Elige el siguiente paso."
    icon: gear
  - label: "Actuar"
    note: "Llama a una herramienta."
    icon: terminal
  - label: "Observar"
    note: "Lee el resultado."
    icon: file
  - label: "¿Listo?"
    note: "Repite o responde."
    icon: check
```

```figure
type: layers
caption: "Barandillas de seguridad."
items:
  - label: "Límite de pasos"
    note: "Evita bucles infinitos."
    icon: warning
  - label: "Herramientas de mínimo privilegio"
    note: "Solo lo necesario."
    icon: lock
  - label: "Aprobación humana"
    note: "Para pagos y borrados."
    icon: user
  - label: "Logs"
    note: "Registra cada paso."
    icon: file
```

## Errores comunes

- Dar al agente poderes amplios, como escritura total en la base de datos.
- Sin límite de pasos ni de costo.
- Confiar en texto de páginas web o correos que lee el agente. Puede contener instrucciones ocultas (inyección de prompt).

## Pruébalo tú mismo

Crea un agente con dos herramientas de solo lectura, una calculadora y una búsqueda en tus notas, y mira sus pasos.
