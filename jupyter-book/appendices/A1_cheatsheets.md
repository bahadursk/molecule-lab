# Appendix A: Python Cheat Sheets

One-page reminders of the syntax used in this book.

## Python essentials

| Task | Code | Chapter |
|---|---|:-:|
| Print a value | `print("mass", m)` | 1 |
| Arithmetic, powers | `(a + b) / 2`, `2 ** 3`, `x ** 0.5` | 1 |
| A list | `v = [3, 5, 8]`, `v[0]`, `v[-1]`, `len(v)` | 1 |
| A dictionary | `d = {"Na": 22.99}`, `d["Na"]`, `d.get("K", 0)` | 1 |
| Repeat for each item | `for x in v:` | 1 |
| Count from 1 to 5 | `for i in range(1, 6):` | 3 |
| Your own function | `def moles(m, M): return m / M` | 1 |
| Two decimal places | `f"{m:.2f}"` | 2 |
| Scientific notation | `6.022e23`, `f"{n:.2e}"` | 2 |
| Characters in a string | `s[0]`, `s.isdigit()`, `s.isupper()` | 2 |
| Repeat while true | `while i < len(s):` | 2 |
| Choose | `if t > 100:`, `elif t > 0:`, `else:` | 4 |
| A list from a list | `[x**2 for x in v]` | 1 |
| Walk two lists together | `for a, b in zip(left, right):` | 3 |
| A class | `class Particle:`, `def __init__(self, x):` | 8 |
| Random numbers | `random.uniform(0, 1)`, `random.gauss(0, 1)` | 8 |
| A test | `assert moles(18, 18) == 1` | 10 |

## Graphs with matplotlib

| Task | Code |
|---|---|
| Load it | `import matplotlib.pyplot as plt` |
| Line, points, both | `plt.plot(x, y)`, `plt.plot(x, y, "o")`, `plt.plot(x, y, "o-")` |
| Names for the axes | `plt.xlabel("Time (min)")`, `plt.ylabel("[A] (mol/L)")` |
| Title and legend | `plt.title("...")`, `plt.plot(x, y, label="300 K")`, `plt.legend()` |
| Histogram | `plt.hist(speeds, bins=30)` |
| Show it | `plt.show()` |

## Arrays with NumPy

| Task | Code |
|---|---|
| Load it | `import numpy as np` |
| Make an array | `np.array([1, 2, 3])`, `np.linspace(0, 50, 201)` |
| Calculate on every value | `-np.log10(H)`, `2 * v`, `np.sqrt(v)` |
| Slope of a curve | `np.gradient(y, x)` |
| Position of the largest value | `np.argmax(slope)` |
| Fit a straight line | `m, c = np.polyfit(x, y, 1)` |
| Length of a vector, dot product | `np.linalg.norm(a)`, `np.dot(a, b)` |

## Chemistry formulas in code

| Formula | Code |
|---|---|
| *n* = *m* ÷ *M* | `n = m / M` |
| *PV* = *nRT* (kPa, L) | `V = n * 8.314 * T / P` |
| pH = −log{sub}`10`[H{sup}`+`] | `pH = -np.log10(H)` |
| First-order half-life | `half_life = 0.693 / k` |
| Arrhenius equation | `k = A * math.exp(-Ea / (8.314 * T))` |
| Percentage yield | `100 * actual / theoretical` |
| Dilution | `v2 = c1 * v1 / c2` |
