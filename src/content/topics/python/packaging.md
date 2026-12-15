---
title: 'Packaging and publishing'
summary: 'Packaging turns your code into something others can install with pip. pyproject.toml is the one file that describes it.'
resources:
  - type: docs
    title: 'Python Packaging User Guide'
    url: https://packaging.python.org/
  - type: docs
    title: 'pip documentation'
    url: https://pip.pypa.io/en/stable/
---

## From folder to installable package

```toml
# Project layout
my_tool/
├── pyproject.toml
├── README.md
├── src/
│   └── my_tool/
│       ├── __init__.py
│       └── cli.py
└── tests/

# pyproject.toml
[project]
name = "my-tool"
version = "0.1.0"
description = "Does one useful thing"
requires-python = ">=3.10"
dependencies = ["requests>=2.31"]

[project.scripts]
my-tool = "my_tool.cli:main"

[build-system]
requires = ["hatchling"]
build-backend = "hatchling.build"
```

```figure
type: flow
caption: "Publishing a package."
items:
  - label: "pyproject.toml"
    note: "Describes the project."
    icon: file
  - label: "Build"
    note: "Makes wheel and sdist."
    icon: gear
  - label: "Upload"
    note: "To PyPI."
    icon: cloud
  - label: "pip install"
    note: "Anyone can use it."
    icon: check
```

```figure
type: layers
caption: "What goes in the file."
items:
  - label: "[project]"
    note: "Name, version, dependencies."
    icon: box
  - label: "[project.scripts]"
    note: "Command line entry points."
    icon: terminal
  - label: "[build-system]"
    note: "Which tool builds it."
    icon: gear
```

During development, install your own package in editable mode with `pip install -e .` so changes apply at once.

## Common mistakes

- Forgetting `__init__.py` or using a bad folder layout.
- Leaving dependencies out of `pyproject.toml`.
- Uploading secrets by accident. Check the files in the build.

## Try it yourself

Turn a small script into a package with a command line entry point, and install it with `pip install -e .`.
