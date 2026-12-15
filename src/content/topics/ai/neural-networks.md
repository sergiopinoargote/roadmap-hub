---
title: 'Neural networks'
summary: 'A neural network is many small units that multiply inputs by weights, add them up, and pass the result on. Training adjusts the weights to reduce errors.'
resources:
  - type: course
    title: 'Neural networks (3Blue1Brown)'
    url: https://www.3blue1brown.com/topics/neural-networks
  - type: docs
    title: 'PyTorch tutorials'
    url: https://pytorch.org/tutorials/
---

## Layers of simple units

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
caption: "A network."
items:
  - label: "Input"
    note: "Numbers: pixels, words, values."
    icon: file
  - label: "Hidden layers"
    note: "Weights and activations."
    icon: gear
  - label: "Output"
    note: "Prediction."
    icon: check
  - label: "Loss"
    note: "How wrong it was."
    icon: warning
```

```figure
type: flow
caption: "Training loop."
items:
  - label: "Forward pass"
    note: "Compute a prediction."
    icon: code
  - label: "Loss"
    note: "Compare with the answer."
    icon: warning
  - label: "Backpropagation"
    note: "Blame for each weight."
    icon: gear
  - label: "Update"
    note: "Small step downhill."
    icon: check
```

**Activation functions** such as ReLU add the bending that lets a network learn curves, not only straight lines.

## Common mistakes

- Starting with a huge network for a small problem.
- Forgetting to scale inputs.
- Training without watching validation loss, which leads to overfitting.

## Try it yourself

Change the weights in the neuron example by hand and see how the output moves.
