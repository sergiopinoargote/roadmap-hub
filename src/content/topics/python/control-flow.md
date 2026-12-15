---
title: 'Control flow'
summary: 'if, for and while decide what runs and how many times. Python uses indentation instead of braces.'
resources:
  - type: docs
    title: 'Control flow tools'
    url: https://docs.python.org/3/tutorial/controlflow.html
  - type: course
    title: 'Automate the Boring Stuff'
    url: https://automatetheboringstuff.com/
---

## Decide and repeat

```python
age = 20

if age >= 18:
    print('adult')
elif age >= 13:
    print('teen')
else:
    print('child')

for i in range(3):               # 0, 1, 2
    print(i)

for name in ['Ana', 'Luis']:
    print(name)

count = 0
while count < 3:
    count += 1
    if count == 2:
        continue                 # skip the rest of this round
    print(count)

for n in [1, 2, 3]:
    if n == 2:
        break                    # leave the loop
else:
    print('no break happened')   # runs only if the loop was not broken
```

```figure
type: flow
caption: "How a loop works."
items:
  - label: "Check condition"
    note: "Is there more to do?"
    icon: gear
  - label: "Run the block"
    note: "Indented lines."
    icon: code
  - label: "Repeat"
    note: "Back to the check."
    icon: box
  - label: "Done"
    note: "Move on."
    icon: check
```

```figure
type: compare
caption: "for or while?"
columns:
  - title: "for"
    items:
      - "Go through a known collection"
      - "Or a range of numbers"
      - "Most common"
  - title: "while"
    items:
      - "Repeat until a condition changes"
      - "Unknown number of rounds"
      - "Watch for endless loops"
```

- `range(start, stop, step)` stops **before** `stop`.
- `enumerate(items)` gives index and value together.
- `zip(a, b)` walks two lists at once.

## Common mistakes

- A `while` loop that never changes its condition.
- Forgetting the colon after `if`, `for` or `while`.
- Using `range(len(x))` when `for item in x` is simpler.

## Try it yourself

Print the numbers 1 to 30. For multiples of 3 print "Fizz", of 5 print "Buzz", of both "FizzBuzz".
