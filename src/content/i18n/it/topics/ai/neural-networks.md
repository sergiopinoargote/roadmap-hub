---
title: "Reti neurali"
summary: 'Una rete neurale è fatta di molte piccole unità che moltiplicano gli input per dei pesi, li sommano e passano il risultato. L''addestramento regola i pesi per ridurre gli errori.'
---

## Strati di unità semplici

```python
import numpy as np

# One neuron: weighted sum + bias, then an activation
def neuron(x, w, b):
    z = np.dot(x, w) + b
    return max(0.0, z)                      # ReLU: keep positives, zero the negatives

x = np.array([0.5, 0.8])                     # inputs
print(neuron(x, w=np.array([0.4, -0.2]), b=0.1))   # 0.14

# A layer = many neurons at once (matrix multiplication)
W1 = np.random.randn(2, 3);  b1 = np.zeros(3)      # 2 inputs -> 3 neurons
W2 = np.random.randn(3, 1);  b2 = np.zeros(1)      # 3 neurons -> 1 output
hidden = np.maximum(0, x @ W1 + b1)
output = hidden @ W2 + b2

# Training = repeat: predict, measure the error (loss), find how each weight
# contributed (backpropagation), nudge weights downhill (gradient descent).
```

```figure
type: flow
caption: "Una rete."
items:
  - label: "Input"
    note: "Numeri: pixel, parole, valori."
    icon: file
  - label: "Strati nascosti"
    note: "Pesi e attivazioni."
    icon: gear
  - label: "Output"
    note: "Previsione."
    icon: check
  - label: "Loss"
    note: "Quanto ha sbagliato."
    icon: warning
```

```figure
type: flow
caption: "Ciclo di addestramento."
items:
  - label: "Passaggio in avanti"
    note: "Calcola una previsione."
    icon: code
  - label: "Loss"
    note: "Confronta con la risposta."
    icon: warning
  - label: "Retropropagazione"
    note: "Colpa di ogni peso."
    icon: gear
  - label: "Aggiorna"
    note: "Piccolo passo in discesa."
    icon: check
```

Le **funzioni di attivazione** come ReLU aggiungono la curvatura che permette alla rete di imparare curve, non solo rette.

## Errori comuni

- Partire con una rete enorme per un problema piccolo.
- Dimenticare di scalare gli input.
- Addestrare senza guardare la loss di validazione, il che porta all'overfitting.

## Provalo tu stesso

Cambia a mano i pesi nell'esempio del neurone e guarda come si muove l'output.
