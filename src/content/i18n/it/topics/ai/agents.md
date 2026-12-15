---
title: "Agenti e strumenti"
summary: 'Un agente è un modello che lavora in un ciclo: decide, usa uno strumento, vede il risultato e decide di nuovo, finché l''obiettivo è raggiunto. Dagli limiti e approvazione umana per le azioni rischiose.'
---

## Un modello che può agire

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
caption: "Il ciclo dell'agente."
items:
  - label: "Obiettivo"
    note: "Ciò che vuole l'utente."
    icon: user
  - label: "Pensa"
    note: "Sceglie il passo successivo."
    icon: gear
  - label: "Agisci"
    note: "Chiama uno strumento."
    icon: terminal
  - label: "Osserva"
    note: "Legge il risultato."
    icon: file
  - label: "Fatto?"
    note: "Ripeti o rispondi."
    icon: check
```

```figure
type: layers
caption: "Protezioni."
items:
  - label: "Limite di passi"
    note: "Ferma i cicli infiniti."
    icon: warning
  - label: "Strumenti a minimo privilegio"
    note: "Solo il necessario."
    icon: lock
  - label: "Approvazione umana"
    note: "Per pagamenti ed eliminazioni."
    icon: user
  - label: "Log"
    note: "Registra ogni passo."
    icon: file
```

## Errori comuni

- Dare all'agente poteri ampi, come scrittura completa sul database.
- Nessun limite di passi o di costo.
- Fidarsi del testo di pagine web o email che l'agente legge. Può contenere istruzioni nascoste (prompt injection).

## Provalo tu stesso

Costruisci un agente con due strumenti di sola lettura, una calcolatrice e una ricerca nei tuoi appunti, e guarda i suoi passi.
