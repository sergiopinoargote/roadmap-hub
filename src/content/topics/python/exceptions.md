---
title: 'Exceptions'
summary: 'Exceptions are how Python reports problems. Catch the ones you can handle, raise your own, and let the rest stop the program loudly.'
resources:
  - type: docs
    title: 'Errors and exceptions'
    url: https://docs.python.org/3/tutorial/errors.html
  - type: docs
    title: 'Built-in exceptions'
    url: https://docs.python.org/3/library/exceptions.html
---

## When things go wrong

```python
def read_age(text):
    try:
        age = int(text)
    except ValueError:
        print('Please type a number')
        return None
    except TypeError:
        print('Nothing was given')
        return None
    else:
        return age                  # runs only if no error happened
    finally:
        print('done')               # always runs

class InvalidAgeError(Exception):
    pass

def check_age(age):
    if age < 0:
        raise InvalidAgeError(f'Age cannot be negative: {age}')
    return age

try:
    check_age(-5)
except InvalidAgeError as e:
    print('Caught:', e)
```

```figure
type: flow
caption: "try, except, else, finally."
items:
  - label: "try"
    note: "Risky code."
    icon: code
  - label: "except"
    note: "Handle a specific error."
    icon: warning
  - label: "else"
    note: "Only if no error."
    icon: check
  - label: "finally"
    note: "Always cleans up."
    icon: gear
```

```figure
type: compare
caption: "Specific or broad?"
columns:
  - title: "except ValueError"
    items:
      - "Catches one known problem"
      - "Other bugs still show up"
      - "Recommended"
  - title: "except Exception"
    items:
      - "Catches almost everything"
      - "Can hide real bugs"
      - "Only at the top level, with logging"
```

## Common mistakes

- A bare `except:` that hides every error, even Ctrl+C.
- Catching an error and doing nothing with it.
- Using exceptions for normal flow when a simple `if` is clearer.

## Try it yourself

Write `safe_divide(a, b)` that returns `None` on division by zero, and a version that raises a custom error instead.
