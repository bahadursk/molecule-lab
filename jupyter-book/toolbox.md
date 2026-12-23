---
title: Python toolbox and glossary
---

The Python in this book, on one page.

**Print a value**

```python
print("mass", m)
```

**Two decimal places**

```python
print(f"{m:.2f}")
```

**Powers and roots**

```python
2 ** 3      x ** 0.5
```

**A list**

```python
v = [3, 5, 8]     v[0]     len(v)
```

**A dictionary**

```python
d = {"Na": 22.99}     d["Na"]
```

**Repeat for each item**

```python
for x in v:
    print(x)
```

**Count from 1 to 5**

```python
for i in range(1, 6):
```

**Choose**

```python
if t > 100:
    print("boils")
else:
    print("liquid")
```

**Your own function**

```python
def moles(m, M):
    return m / M
```

**A list from a list**

```python
squares = [x**2 for x in v]
```

**A graph**

```python
import matplotlib.pyplot as plt
plt.plot(x, y)
plt.show()
```

**An array**

```python
import numpy as np
x = np.linspace(0, 10, 101)
```

## Glossary

Activation energy
: The energy that colliding molecules need before they can react. (Chapter 6)

Array
: A numpy list on which arithmetic works for every element at once. (Chapter 7)

Avogadro constant
: 6.022 × 10{sup}`23` particles per mole. (Chapter 2)

Bisection
: Finding an answer by halving the range again and again. (Chapter 7)

Brute force
: Trying every possibility until one works. (Chapter 3)

Buffer
: A mixture that resists changes in pH. (Chapter 7)

Class
: A blueprint for objects that hold data and do things. (Chapter 8)

Dictionary
: Values stored under keys, such as symbols. (Chapter 1)

Dipole
: A separation of slight positive and negative charge. (Chapter 9)

Euler’s method
: Following a change by taking many small steps. (Chapter 6)

Function
: A named piece of code that you can use again. (Chapter 1)

Half-life
: The time taken for half of a reactant to be used up. (Chapter 6)

Isotherm
: A curve drawn at one constant temperature. (Chapter 5)

Limiting reagent
: The reactant that runs out first and fixes how much product forms. (Chapter 4)

Lone pair
: Outer electrons that are not shared in a bond. (Chapter 9)

Matrix
: A grid of numbers in rows and columns. (Chapter 3)

Molar mass
: The mass of one mole of a substance, in g/mol. (Chapter 2)

Parser
: A program that works out the structure of text. (Chapter 2)

Percentage yield
: Actual product as a percentage of the calculated amount. (Chapter 4)

pK{sub}`a`
: −log{sub}`10` of the acid constant. It equals the pH at half-neutralisation. (Chapter 7)

Random walk
: A path made of steps in random directions. (Chapter 8)

Stack
: A pile of values where you only touch the top one. (Chapter 2)

VSEPR
: The rule that electron pairs spread out as far as they can. (Chapter 9)
