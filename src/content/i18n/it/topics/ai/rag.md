---
title: "Retrieval-augmented generation"
summary: 'La RAG dà al modello i tuoi dati nel momento della domanda: trova il testo rilevante, mettilo nel prompt e rispondi da esso. Riduce le risposte inventate e mantiene la conoscenza aggiornata.'
---

## Cercalo, poi rispondi

```javascript
// RAG: Retrieval-Augmented Generation
async function answer(question, userId) {
  // 1. Retrieve: find the most relevant chunks from YOUR documents
  const qVec = await embed(question);
  const chunks = await db.query(
    `SELECT content, source FROM chunks
     WHERE owner_id = $2
     ORDER BY embedding <=> $1 LIMIT 5`, [qVec, userId]);

  // 2. Augment: put them in the prompt as context
  const context = chunks.rows.map((c, i) => `[${i + 1}] ${c.content}`).join('\n\n');

  // 3. Generate: tell the model to answer ONLY from the context
  const prompt = `Answer using only the context. If the answer is not there, say "I don't know".
Cite sources like [1].

Context:
${context}

Question: ${question}`;
  return llm(prompt);
}
```

```figure
type: flow
caption: "Pipeline RAG."
items:
  - label: "Domanda"
    note: "Dall'utente."
    icon: user
  - label: "Recupera"
    note: "Migliori blocchi per significato."
    icon: database
  - label: "Aumenta"
    note: "Aggiungili al prompt."
    icon: file
  - label: "Genera"
    note: "Rispondi con le fonti."
    icon: check
```

```figure
type: compare
caption: "RAG o fine-tuning?"
columns:
  - title: "RAG"
    items:
      - "Aggiunge conoscenza a runtime"
      - "Facile aggiornare i documenti"
      - "Può citare le fonti"
  - title: "Fine-tuning"
    items:
      - "Cambia comportamento o stile del modello"
      - "Lento per aggiornare i fatti"
      - "Buono per formato e tono"
```

## Errori comuni

- Chunking scadente: blocchi che tagliano le idee a metà.
- Recuperare il testo sbagliato e dare la colpa al modello. Testa il recupero da solo.
- Non filtrare per utente, così le persone leggono i documenti altrui.

## Provalo tu stesso

Costruisci una RAG su cinque documenti e fai una domanda la cui risposta è solo in uno. Controlla le fonti che cita.
