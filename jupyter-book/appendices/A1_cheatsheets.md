# Appendix A: Python Cheat Sheets

One-page reminders of the syntax used in this book.

## Python essentials

| Task | Code | Chapter |
|---|---|:-:|
| Print a value | `print("Mass:", m)` | 1 |
| Give a value a name | `protons = 11` | 1 |
| Arithmetic | `(a + b) / 2`, `5 * water` | 1 |
| Round to 2 decimal places | `round(m, 2)` | 1 |
| A list | `v = [3, 5, 8]` | 1 |
| Add up a list | `sum(v)` | 1 |
| Repeat for each item | `for x in v:` | 1 |
| A very large number | `6.022e23` means 6.022 × 10{sup}`23` | 2 |
| Values stored under names | `mass = {"H": 1.008}`, `mass["H"]` | 2 |
| Ask if two values are equal | `left == right` | 3 |
| Do something only if | `if t > 100:` | 3 |
| Count from 1 to 5 | `for n in range(1, 6):` | 3 |
| Choose between cases | `if t > 100:`, `elif t > 0:`, `else:` | 4 |
| Add an item to a list | `v.append(12)` | 4 |
| Your own function | `def moles(m, M):`, then `return m / M` | 5 |
| Powers and square roots | `V ** 2`, `x ** 0.5` | 5 |
| Repeat while something is true | `while A > 0.5:` | 6 |
| Random numbers | `random.gauss(0, 300)`, `random.choice([-1, 1])` | 8 |

One `=` stores a value and two `==` ask a question. Lines that belong to a loop, an `if` or a function are pushed in by four spaces.

## When something goes wrong

| Python says | It usually means |
|---|---|
| `NameError` | A name is misspelt, or the cell that creates it has not been run yet |
| `SyntaxError` | A bracket, quote or colon is missing |
| `IndentationError` | The spaces at the start of a line are wrong |
| `TypeError` | Text and numbers have been mixed, as in `"5" + 2` |

## Graphs with matplotlib

| Task | Code |
|---|---|
| Load it | `import matplotlib.pyplot as plt` |
| Line, dashed line, points | `plt.plot(x, y)`, `plt.plot(x, y, "--")`, `plt.plot(x, y, "o-")` |
| Names for the axes | `plt.xlabel("Time (min)")`, `plt.ylabel("[A] (mol/L)")` |
| Names for the lines | `plt.plot(x, y, label="300 K")`, then `plt.legend()` |
| Bar chart of a spread | `plt.hist(speeds, bins=30)` |
| Show it | `plt.show()` |

## Chemistry formulas in code

| Formula | Code |
|---|---|
| *n* = *m* ÷ *M* | `n = m / M` |
| *PV* = *nRT* (kPa, L) | `V = n * 8.314 * T / P` |
| pH = −log{sub}`10`[H{sup}`+`] | `pH = -math.log10(H)` |
| First-order half-life | `half_life = 0.693 / k` |
| Arrhenius equation | `k = A * math.exp(-Ea / (8.314 * T))` |
| Percentage yield | `100 * actual / theoretical` |
| Dilution | `v2 = c1 * v1 / c2` |

`math.log10` and `math.exp` need `import math` at the top of the program.
