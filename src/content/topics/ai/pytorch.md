---
title: 'PyTorch'
summary: 'PyTorch is a library for deep learning. It gives you tensors, automatic gradients and ready-made layers, so you write the training loop in plain Python.'
resources:
  - type: docs
    title: 'PyTorch tutorials'
    url: https://pytorch.org/tutorials/
  - type: course
    title: 'Hugging Face courses'
    url: https://huggingface.co/learn
---

## Build and train a network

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
caption: "The five steps of every loop."
items:
  - label: "Forward"
    note: "Predict."
    icon: code
  - label: "Loss"
    note: "Measure the error."
    icon: warning
  - label: "zero_grad"
    note: "Clear old gradients."
    icon: gear
  - label: "backward"
    note: "Compute new gradients."
    icon: gear
  - label: "step"
    note: "Update weights."
    icon: check
```

```figure
type: layers
caption: "Main pieces."
items:
  - label: "Tensor"
    note: "Array with gradients and GPU."
    icon: box
  - label: "nn.Module"
    note: "Layers and models."
    icon: gear
  - label: "Optimizer"
    note: "Updates the weights."
    icon: gear
  - label: "DataLoader"
    note: "Batches of data."
    icon: database
```

## Common mistakes

- Forgetting `opt.zero_grad()`, so gradients pile up.
- Model and data on different devices (CPU and GPU).
- Not switching to `model.eval()` and `torch.no_grad()` when predicting.

## Try it yourself

Change the target pattern to `y = x*x` and see whether the same network can learn it.
