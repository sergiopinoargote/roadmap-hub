---
title: 'pip and packages'
summary: 'pip downloads and installs Python packages from PyPI. Pin versions so your project installs the same way every time.'
resources:
  - type: docs
    title: 'pip documentation'
    url: https://pip.pypa.io/en/stable/
  - type: docs
    title: 'Python Packaging User Guide'
    url: https://packaging.python.org/
---

## The Python package installer

```bash
pip install requests                 # latest version
pip install "requests>=2.31,<3"      # allowed range
pip install -r requirements.txt      # everything in a file
pip list                             # what is installed
pip show requests                    # details of one package
pip install --upgrade requests
pip uninstall requests

# requirements.txt
requests==2.32.3
rich>=13

# Always run pip through the same Python you use
python -m pip install requests
```

```figure
type: flow
caption: "What pip does."
items:
  - label: "pip install x"
    note: "You ask for a package."
    icon: terminal
  - label: "PyPI"
    note: "Public package index."
    icon: cloud
  - label: "Download"
    note: "Plus its dependencies."
    icon: gear
  - label: "Installed"
    note: "Into the active venv."
    icon: check
```

```figure
type: compare
caption: "Pinned or loose versions?"
columns:
  - title: "==2.32.3"
    items:
      - "Exact version"
      - "Same result for everyone"
      - "Best for apps"
  - title: ">=2.31"
    items:
      - "Any newer version"
      - "Gets fixes, risks surprises"
      - "Common for libraries"
```

## Common mistakes

- Running `pip` outside a venv and changing the system Python.
- Installing a package whose name you only half remember. Typo-squatting is real: check the name.
- Never updating, and keeping known security problems.

## Try it yourself

Inside a venv, install `rich`, print a colored table with it, then record it in `requirements.txt`.
