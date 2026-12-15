---
title: 'Virtual environments'
summary: 'A virtual environment is a private folder of packages for one project, so projects never clash with each other.'
resources:
  - type: docs
    title: 'Virtual environments'
    url: https://docs.python.org/3/tutorial/venv.html
  - type: docs
    title: 'pip documentation'
    url: https://pip.pypa.io/en/stable/
---

## One project, one toolbox

Project A needs `requests 2.28`, project B needs `2.32`. Installing both globally breaks one. A **venv** gives each project its own copy.

```bash
python3 -m venv .venv              # create an isolated environment
source .venv/bin/activate          # Windows: .venv\Scripts\activate
which python                       # now points inside .venv

pip install requests
pip freeze > requirements.txt      # record exact versions
deactivate                         # leave the environment

# Later, on another computer:
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
```

```figure
type: flow
caption: "Using a venv."
items:
  - label: "Create"
    note: "python3 -m venv .venv"
    icon: terminal
  - label: "Activate"
    note: "Your shell now uses it."
    icon: gear
  - label: "Install"
    note: "Packages go inside."
    icon: cloud
  - label: "Freeze"
    note: "Save the list."
    icon: file
```

```figure
type: compare
caption: "Global or venv?"
columns:
  - title: "Global install"
    items:
      - "One shared set"
      - "Versions clash"
      - "Messy system Python"
  - title: "Venv per project"
    items:
      - "Isolated sets"
      - "Reproducible"
      - "System stays clean"
```

## Common mistakes

- Installing packages without activating the venv.
- Committing `.venv` to Git. Add it to `.gitignore`.
- Forgetting to update `requirements.txt`.

## Try it yourself

Create a venv, install `requests`, write a script that uses it, and freeze the requirements.
