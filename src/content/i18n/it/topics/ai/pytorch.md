---
title: "PyTorch"
summary: 'PyTorch è una libreria per il deep learning. Ti dà tensori, gradienti automatici e strati pronti, così scrivi il ciclo di addestramento in Python semplice.'
---

## Costruisci e addestra una rete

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
caption: "I cinque passi di ogni ciclo."
items:
  - label: "Forward"
    note: "Prevedere."
    icon: code
  - label: "Loss"
    note: "Misurare l'errore."
    icon: warning
  - label: "zero_grad"
    note: "Azzerare i vecchi gradienti."
    icon: gear
  - label: "backward"
    note: "Calcolare nuovi gradienti."
    icon: gear
  - label: "step"
    note: "Aggiornare i pesi."
    icon: check
```

```figure
type: layers
caption: "Pezzi principali."
items:
  - label: "Tensor"
    note: "Array con gradienti e GPU."
    icon: box
  - label: "nn.Module"
    note: "Strati e modelli."
    icon: gear
  - label: "Ottimizzatore"
    note: "Aggiorna i pesi."
    icon: gear
  - label: "DataLoader"
    note: "Batch di dati."
    icon: database
```

## Errori comuni

- Dimenticare `opt.zero_grad()`, così i gradienti si accumulano.
- Modello e dati su dispositivi diversi (CPU e GPU).
- Non passare a `model.eval()` e `torch.no_grad()` quando si prevede.

## Provalo tu stesso

Cambia lo schema obiettivo in `y = x*x` e guarda se la stessa rete riesce a impararlo.
