---
title: "Generación aumentada por recuperación"
summary: 'RAG le da al modelo tus propios datos en el momento de la pregunta: busca el texto relevante, ponlo en el prompt y responde desde él. Reduce respuestas inventadas y mantiene el conocimiento al día.'
---

## Búscalo y luego responde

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
caption: "Pipeline de RAG."
items:
  - label: "Pregunta"
    note: "Del usuario."
    icon: user
  - label: "Recuperar"
    note: "Mejores trozos por significado."
    icon: database
  - label: "Aumentar"
    note: "Añádelos al prompt."
    icon: file
  - label: "Generar"
    note: "Responde con fuentes."
    icon: check
```

```figure
type: compare
caption: "¿RAG o fine-tuning?"
columns:
  - title: "RAG"
    items:
      - "Añade conocimiento en tiempo de ejecución"
      - "Fácil actualizar documentos"
      - "Puede citar fuentes"
  - title: "Fine-tuning"
    items:
      - "Cambia el comportamiento o estilo del modelo"
      - "Lento para actualizar datos"
      - "Bueno para formato y tono"
```

## Errores comunes

- Mal troceado: trozos que cortan las ideas a la mitad.
- Recuperar el texto equivocado y culpar al modelo. Prueba la recuperación por separado.
- No filtrar por usuario, y que se puedan leer los documentos de otros.

## Pruébalo tú mismo

Crea RAG sobre cinco documentos y haz una pregunta cuya respuesta esté solo en uno. Revisa las fuentes que cita.
