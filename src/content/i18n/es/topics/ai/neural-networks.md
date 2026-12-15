---
title: "Redes neuronales"
summary: 'Una red neuronal son muchas unidades pequeñas que multiplican entradas por pesos, las suman y pasan el resultado. El entrenamiento ajusta los pesos para reducir errores.'
---

## Capas de unidades simples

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
caption: "Una red."
items:
  - label: "Entrada"
    note: "Números: píxeles, palabras, valores."
    icon: file
  - label: "Capas ocultas"
    note: "Pesos y activaciones."
    icon: gear
  - label: "Salida"
    note: "Predicción."
    icon: check
  - label: "Pérdida"
    note: "Cuánto se equivocó."
    icon: warning
```

```figure
type: flow
caption: "Bucle de entrenamiento."
items:
  - label: "Paso hacia adelante"
    note: "Calcula una predicción."
    icon: code
  - label: "Pérdida"
    note: "Compara con la respuesta."
    icon: warning
  - label: "Retropropagación"
    note: "Culpa de cada peso."
    icon: gear
  - label: "Actualiza"
    note: "Pequeño paso cuesta abajo."
    icon: check
```

Las **funciones de activación** como ReLU añaden la curvatura que permite a la red aprender curvas, no solo rectas.

## Errores comunes

- Empezar con una red enorme para un problema pequeño.
- Olvidar escalar las entradas.
- Entrenar sin vigilar la pérdida de validación, lo que lleva al sobreajuste.

## Pruébalo tú mismo

Cambia a mano los pesos del ejemplo de la neurona y mira cómo se mueve la salida.
