---
title: "PyTorch"
summary: 'PyTorch es una librería para deep learning. Te da tensores, gradientes automáticos y capas listas, así escribes el bucle de entrenamiento en Python normal.'
---

## Construye y entrena una red

```python
import torch
from torch import nn

# Tensors: arrays that can run on a GPU and track gradients
x = torch.tensor([[0.0], [1.0], [2.0], [3.0]])
y = 2 * x + 1                                       # the pattern to learn: y = 2x + 1

model = nn.Sequential(nn.Linear(1, 8), nn.ReLU(), nn.Linear(8, 1))
loss_fn = nn.MSELoss()
opt = torch.optim.Adam(model.parameters(), lr=0.05)

for epoch in range(300):
    pred = model(x)                  # 1. forward
    loss = loss_fn(pred, y)          # 2. loss
    opt.zero_grad()                  # 3. clear old gradients
    loss.backward()                  # 4. backpropagation
    opt.step()                       # 5. update weights

print(model(torch.tensor([[10.0]])).item())          # close to 21

device = 'cuda' if torch.cuda.is_available() else 'cpu'   # use the GPU when present
model.to(device)
torch.save(model.state_dict(), 'model.pt')
```

```figure
type: flow
caption: "Los cinco pasos de cada bucle."
items:
  - label: "Forward"
    note: "Predecir."
    icon: code
  - label: "Pérdida"
    note: "Medir el error."
    icon: warning
  - label: "zero_grad"
    note: "Limpiar gradientes viejos."
    icon: gear
  - label: "backward"
    note: "Calcular nuevos gradientes."
    icon: gear
  - label: "step"
    note: "Actualizar pesos."
    icon: check
```

```figure
type: layers
caption: "Piezas principales."
items:
  - label: "Tensor"
    note: "Array con gradientes y GPU."
    icon: box
  - label: "nn.Module"
    note: "Capas y modelos."
    icon: gear
  - label: "Optimizador"
    note: "Actualiza los pesos."
    icon: gear
  - label: "DataLoader"
    note: "Lotes de datos."
    icon: database
```

## Errores comunes

- Olvidar `opt.zero_grad()`, y que los gradientes se acumulen.
- Modelo y datos en dispositivos distintos (CPU y GPU).
- No pasar a `model.eval()` y `torch.no_grad()` al predecir.

## Pruébalo tú mismo

Cambia el patrón objetivo a `y = x*x` y mira si la misma red puede aprenderlo.
