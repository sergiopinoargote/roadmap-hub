---
title: "Valutare le app con LLM"
summary: 'L''output di un LLM non è garantito, quindi lo testi. Costruisci un insieme di casi reali, eseguilo a ogni modifica e misura invece di fidarti di poche demo riuscite.'
---

## Test per software non deterministico

```python
# A small evaluation harness for an LLM feature
cases = [
  {"input": "Order 4412 arrived broken", "expect": {"urgency": "high", "order": "4412"}},
  {"input": "Thanks, all good!",           "expect": {"urgency": "low",  "order": None}},
  # ... 50-200 real cases, including hard and weird ones
]

def run(cases, model_call):
    passed = 0
    for c in cases:
        out = model_call(c["input"])                 # your prompt + model
        ok = out.get("urgency") == c["expect"]["urgency"] and out.get("order") == c["expect"]["order"]
        passed += ok
        if not ok: print("FAIL", c["input"], out)
    print(f"{passed}/{len(cases)} passed")

# Kinds of checks
#  - exact / structure checks (JSON valid, field values)   <- cheapest, use first
#  - reference answers with similarity or rubric scoring
#  - LLM-as-judge with a clear rubric (calibrate it against human labels)
#  - human review of a sample
# Run it on every prompt or model change, like a unit test suite.
```

```figure
type: flow
caption: "Ciclo di valutazione."
items:
  - label: "Raccogli casi reali"
    note: "Includi quelli difficili."
    icon: database
  - label: "Definisci i controlli"
    note: "Codice, rubrica, giudice."
    icon: check
  - label: "Esegui a ogni modifica"
    note: "Prompt, modello, dati."
    icon: terminal
  - label: "Confronta i punteggi"
    note: "Meglio o peggio?"
    icon: gear
```

```figure
type: layers
caption: "Tipi di controlli."
items:
  - label: "Esatti e di struttura"
    note: "JSON valido, campi giusti."
    icon: code
  - label: "Con riferimento"
    note: "Confronta con una risposta nota."
    icon: file
  - label: "LLM come giudice"
    note: "Punteggio con rubrica."
    icon: gear
  - label: "Revisione umana"
    note: "Campiona ed etichetta."
    icon: user
```

## Errori comuni

- Giudicare la qualità da tre prompt di demo.
- Testare solo esempi facili.
- Fidarsi di un giudice LLM senza verificarlo con etichette umane.

## Provalo tu stesso

Scrivi 20 casi di test per uno dei tuoi prompt e registra il tasso di successo prima e dopo averlo modificato.
