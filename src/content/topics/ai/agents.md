---
title: 'Agents and tools'
summary: 'An agent is a model that works in a loop: decide, use a tool, see the result, decide again, until the goal is met. Give it limits and human approval for risky actions.'
resources:
  - type: article
    title: 'Building effective agents'
    url: https://www.anthropic.com/engineering/building-effective-agents
  - type: docs
    title: 'Model Context Protocol'
    url: https://modelcontextprotocol.io/
---

## A model that can act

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
caption: "The agent loop."
items:
  - label: "Goal"
    note: "What the user wants."
    icon: user
  - label: "Think"
    note: "Choose the next step."
    icon: gear
  - label: "Act"
    note: "Call a tool."
    icon: terminal
  - label: "Observe"
    note: "Read the result."
    icon: file
  - label: "Done?"
    note: "Loop or answer."
    icon: check
```

```figure
type: layers
caption: "Guardrails."
items:
  - label: "Step limit"
    note: "Stop endless loops."
    icon: warning
  - label: "Least-privilege tools"
    note: "Only what is needed."
    icon: lock
  - label: "Human approval"
    note: "For payments and deletes."
    icon: user
  - label: "Logs"
    note: "Record every step."
    icon: file
```

## Common mistakes

- Giving an agent broad powers such as full database write access.
- No step or cost limit.
- Trusting text from web pages or emails the agent reads. It can contain hidden instructions (prompt injection).

## Try it yourself

Build an agent with two read-only tools, a calculator and a search over your notes, and watch its steps.
