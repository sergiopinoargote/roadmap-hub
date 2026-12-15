---
title: 'Retrieval-augmented generation'
summary: 'RAG gives a model your own data at question time: find the relevant text, put it in the prompt, and answer from it. It reduces made-up answers and keeps knowledge fresh.'
resources:
  - type: docs
    title: 'RAG tutorial'
    url: https://python.langchain.com/docs/tutorials/rag/
  - type: docs
    title: 'Pinecone learning centre'
    url: https://www.pinecone.io/learn/
---

## Look it up, then answer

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
caption: "RAG pipeline."
items:
  - label: "Question"
    note: "From the user."
    icon: user
  - label: "Retrieve"
    note: "Top chunks by meaning."
    icon: database
  - label: "Augment"
    note: "Add them to the prompt."
    icon: file
  - label: "Generate"
    note: "Answer with sources."
    icon: check
```

```figure
type: compare
caption: "RAG or fine-tuning?"
columns:
  - title: "RAG"
    items:
      - "Adds knowledge at run time"
      - "Easy to update documents"
      - "Can cite sources"
  - title: "Fine-tuning"
    items:
      - "Changes the model behavior or style"
      - "Slow to update facts"
      - "Good for format and tone"
```

## Common mistakes

- Poor chunking: chunks that cut ideas in half.
- Retrieving the wrong text and blaming the model. Test retrieval alone.
- Not filtering by user, so people can read each other's documents.

## Try it yourself

Build RAG over five documents and ask a question whose answer is only in one of them. Check the sources it cites.
