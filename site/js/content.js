// Made by src/build.js from the chapter files. Edit those, not this.
const BOOK = [
 {
  "n": 1,
  "blocks": [
   {
    "t": "text",
    "md": "In 1871 Dmitri Mendeleev published a table of the elements with holes in it. Below silicon he left an empty square, named the missing element eka-silicon, and wrote down what it would be like: atomic mass about 72, density about 5.5 g/cm^3^, a grey metal. Fifteen years later Clemens Winkler found germanium in a silver ore. Its atomic mass is 72.6 and its density is 5.3 g/cm^3^.\n\nMendeleev did not guess. He wrote the properties of each element on a card, sorted the cards, and read the pattern. In this chapter you will do the same thing with Python instead of cards, and make his prediction yourself."
   },
   {
    "t": "figure",
    "id": "ch01-cards",
    "no": "1.1",
    "alt": "Element cards for silicon, gallium, arsenic and tin around an empty square, with Tara asking who lives there and Moli answering that the neighbours give it away.",
    "caption": "Mendeleev's empty square. Its four neighbours tell you what to expect inside.",
    "h": 360
   },
   {
    "t": "text",
    "md": "## An atom in four lines\n\nA **variable** is a name for a value. The value goes on the right of the `=` sign and the name goes on the left. Press **Run** to see what this program prints, then change it to describe a different element."
   },
   {
    "t": "run",
    "id": "atom",
    "code": "name = \"Sodium\"\nprotons = 11\nneutrons = 12\nelectrons = 11\n\nmass_number = protons + neutrons\ncharge = protons - electrons\n\nprint(name, \"has mass number\", mass_number)\nprint(\"Its charge is\", charge)"
   },
   {
    "t": "figure",
    "id": "ch01-variables",
    "no": "1.2",
    "alt": "Four labelled jars called name, protons, neutrons and electrons, holding Sodium, 11, 12 and 11.",
    "caption": "The first four lines of the program fill four jars. Later lines use the labels.",
    "h": 236
   },
   {
    "t": "text",
    "md": "Python reads a program from top to bottom, one line at a time. Lines 1 to 4 store facts. The next two lines calculate new values from them. The **mass number** counts protons and neutrons only, because an electron is nearly two thousand times lighter than either. The **charge** is protons minus electrons, because each proton carries +1 and each electron −1. In a neutral atom they cancel. `print` then shows the results, and without it Python would do the work and say nothing.\n\nSodium loses one electron easily. Set `electrons = 10` and run it again. The charge becomes 1, which is the Na^+^ ion in table salt. You changed one fact and Python worked out the consequence."
   },
   {
    "t": "note",
    "kind": "python",
    "title": "Text and numbers",
    "md": "`\"Sodium\"` has quotes because it is text, which Python calls a **string**. `11` has no quotes because it is a number. `\"11\" + \"12\"` gives `\"1112\"`, because adding strings joins them end to end."
   },
   {
    "t": "text",
    "md": "## Build an atom\n\nThe number of protons decides which element you have. The electrons sit in shells around the nucleus, and the inner shells fill first. When two atoms meet, their outer shells touch, so the number of outer electrons decides how an atom behaves. Step through the elements and watch the outer shell fill up and start again."
   },
   {
    "t": "sim",
    "id": "atom",
    "md": "Move from element 1 to element 20. What do lithium, sodium and potassium have in common?"
   },
   {
    "t": "text",
    "md": "Lithium (3), sodium (11) and potassium (19) each have one electron in the outer shell. That is why they sit in the same column and why all three react with water. **Periodic** means \"repeating\", and the outer shell is what repeats. An atom with one outer electron tends to give it away, and an atom one short of eight tends to take one. A full outer shell, as in neon and argon, leaves an atom with almost no reason to react."
   },
   {
    "t": "figure",
    "id": "ch01-shells",
    "no": "1.3",
    "alt": "Shell diagrams of lithium 2, 1 and sodium 2, 8, 1, then a sodium ion 2, 8 with one electron leaving.",
    "caption": "Lithium and sodium each have one outer electron. When sodium loses it, eight electrons remain in the outer shell.",
    "h": 330
   },
   {
    "t": "text",
    "md": "## Filling shells with a loop\n\nFor the first 20 elements the shells fill in the order 2, 8, 8, 2. A **list** holds those numbers in order, and a **for loop** visits them one at a time."
   },
   {
    "t": "run",
    "id": "shells",
    "code": "def shells(electrons):\n    \"\"\"Share electrons between shells (works for elements 1 to 20).\"\"\"\n    result = []\n    for capacity in [2, 8, 8, 2]:\n        placed = min(electrons, capacity)\n        if placed > 0:\n            result.append(placed)\n        electrons = electrons - placed\n    return result\n\nfor z in [3, 11, 19]:\n    print(z, shells(z))"
   },
   {
    "t": "text",
    "md": "A **function** is a named recipe. `def` writes it down, the value in brackets goes in, and `return` hands the answer back. Follow it for sodium, with 11 electrons. The first shell takes 2 and leaves 9. The second takes 8 and leaves 1. The third has room for 8, but only 1 electron is left, so it takes 1. `min(electrons, capacity)` makes that choice by picking the smaller number. The answer is `[2, 8, 1]`."
   },
   {
    "t": "quiz",
    "q": "What does `shells(17)` return?",
    "options": [
     {
      "ok": false,
      "text": "[2, 8, 8]"
     },
     {
      "ok": true,
      "text": "[2, 8, 7]"
     },
     {
      "ok": false,
      "text": "[2, 15]"
     },
     {
      "ok": false,
      "text": "[8, 8, 1]"
     }
    ],
    "why": "Two electrons fill the first shell and eight fill the second. That leaves 17 − 10 = 7 for the third. Chlorine is one electron short of a full set of eight, which is why it forms Cl^−^."
   },
   {
    "t": "figure",
    "id": "ch01-salt",
    "no": "1.4",
    "alt": "Sodium passes its single outer electron to chlorine, which has seven, giving a small sodium ion with a plus charge next to a larger chloride ion with a minus charge.",
    "caption": "How table salt forms. Sodium gives one electron, chlorine takes it, and the two ions attract.",
    "h": 290
   },
   {
    "t": "note",
    "kind": "note",
    "title": "Where this model stops",
    "md": "The 2, 8, 8, 2 pattern works up to calcium. From scandium onward, electrons enter the 3d subshell and you need subshells (1s, 2s, 2p, 3s, 3p, 4s, 3d…). The Lab Notebook at the end of the chapter takes you there."
   },
   {
    "t": "text",
    "md": "## One dictionary per element\n\nAn element has many properties, and separate variables soon get messy. A **dictionary** keeps them together. You look things up by a **key** in square brackets, as you would look up a word. A list answers \"what is in position 2?\", while a dictionary answers \"what is the mass?\""
   },
   {
    "t": "run",
    "id": "dictionary",
    "code": "sodium = {\"symbol\": \"Na\", \"z\": 11, \"mass\": 22.990, \"radius\": 186}\n\nprint(sodium[\"mass\"])\nprint(sodium[\"symbol\"], \"has\", sodium[\"z\"], \"protons\")\n\nsodium[\"melting_point\"] = 98\nprint(sodium)"
   },
   {
    "t": "text",
    "md": "Put many dictionaries in one list and you have a periodic table that Python can search. The radii here are in picometres (1 pm = 10^−12^ m), using metallic radii for metals and covalent radii for non-metals, as NCERT does."
   },
   {
    "t": "run",
    "id": "table",
    "code": "elements = [\n    {\"symbol\": \"Li\", \"z\": 3,  \"mass\": 6.94,   \"radius\": 152, \"group\": 1},\n    {\"symbol\": \"Be\", \"z\": 4,  \"mass\": 9.012,  \"radius\": 111, \"group\": 2},\n    {\"symbol\": \"B\",  \"z\": 5,  \"mass\": 10.81,  \"radius\": 88,  \"group\": 13},\n    {\"symbol\": \"C\",  \"z\": 6,  \"mass\": 12.011, \"radius\": 77,  \"group\": 14},\n    {\"symbol\": \"N\",  \"z\": 7,  \"mass\": 14.007, \"radius\": 74,  \"group\": 15},\n    {\"symbol\": \"O\",  \"z\": 8,  \"mass\": 15.999, \"radius\": 66,  \"group\": 16},\n    {\"symbol\": \"F\",  \"z\": 9,  \"mass\": 18.998, \"radius\": 64,  \"group\": 17},\n    {\"symbol\": \"Na\", \"z\": 11, \"mass\": 22.990, \"radius\": 186, \"group\": 1},\n    {\"symbol\": \"Mg\", \"z\": 12, \"mass\": 24.305, \"radius\": 160, \"group\": 2},\n    {\"symbol\": \"Al\", \"z\": 13, \"mass\": 26.982, \"radius\": 143, \"group\": 13},\n    {\"symbol\": \"Si\", \"z\": 14, \"mass\": 28.085, \"radius\": 117, \"group\": 14},\n    {\"symbol\": \"P\",  \"z\": 15, \"mass\": 30.974, \"radius\": 110, \"group\": 15},\n    {\"symbol\": \"S\",  \"z\": 16, \"mass\": 32.06,  \"radius\": 104, \"group\": 16},\n    {\"symbol\": \"Cl\", \"z\": 17, \"mass\": 35.45,  \"radius\": 99,  \"group\": 17},\n]\n\nfor e in elements:\n    if e[\"group\"] == 1:\n        print(e[\"symbol\"], \"is an alkali metal, mass\", e[\"mass\"])\n\nprint(\"Heaviest here:\", max(elements, key=lambda e: e[\"mass\"])[\"symbol\"])"
   },
   {
    "t": "text",
    "md": "## Seeing the trend\n\nA table of numbers hides a pattern that a graph shows at once. Before you run this cell, predict: will atomic radius go up or down from Li to F? What will happen at Na?"
   },
   {
    "t": "run",
    "id": "trend",
    "code": "import matplotlib.pyplot as plt\n\nz = [e[\"z\"] for e in elements]\nradius = [e[\"radius\"] for e in elements]\n\nplt.plot(z, radius, \"o-\")\nfor e in elements:\n    plt.text(e[\"z\"], e[\"radius\"] + 5, e[\"symbol\"])\nplt.xlabel(\"Atomic number\")\nplt.ylabel(\"Atomic radius (pm)\")\nplt.title(\"Radius falls across a period, then jumps\")\nplt.show()"
   },
   {
    "t": "text",
    "md": "Across a period each new electron joins the *same* shell while the nucleus gains a proton, so the pull gets stronger and the atom shrinks. At sodium a new shell opens, further out and shielded from the nucleus by the full shells inside it, so the atom is suddenly much larger. For the same reason atoms grow as you go down a group. That saw-tooth is the periodic law in one picture."
   },
   {
    "t": "figure",
    "id": "ch01-radius",
    "no": "1.5",
    "alt": "Seven atoms from sodium to chlorine drawn to scale, shrinking from 186 to 99 picometres.",
    "caption": "Period 3 drawn to scale. Chlorine has six more protons than sodium but is little more than half as wide.",
    "h": 290
   },
   {
    "t": "note",
    "kind": "exam",
    "title": "Exam link",
    "md": "\"Explain why atomic radius decreases across a period\" is a standard question. Name three things: the same principal shell, increasing nuclear charge, and stronger attraction on the outer electrons. Your graph is the evidence, and this paragraph is the explanation."
   },
   {
    "t": "text",
    "md": "## Predict germanium\n\nProperties change smoothly along a row and down a column, so an unknown element should lie between its neighbours. Mendeleev's method was to average them. Germanium's neighbours above and below are silicon (28.085) and tin (118.71). On its left and right are gallium (69.723) and arsenic (74.922)."
   },
   {
    "t": "try",
    "id": "ge",
    "md": "Write a function `average(values)` that returns the mean of a list of numbers. Then store Mendeleev's estimate for germanium's atomic mass in a variable called `prediction`.",
    "starter": "neighbours = [28.085, 118.71, 69.723, 74.922]\n\ndef average(values):\n    # add up the values, then divide by how many there are\n    return 0\n\nprediction = average(neighbours)\nprint(\"Predicted mass of germanium:\", round(prediction, 1))",
    "check": "assert average([2, 4]) == 3, \"average([2, 4]) should be 3. Use sum(values) and len(values).\"\nassert average([5]) == 5, \"average([5]) should be 5. Did you divide by a fixed number instead of len(values)?\"\nassert abs(prediction - 72.86) < 0.01, \"average works. Now set prediction = average(neighbours).\"",
    "solution": "neighbours = [28.085, 118.71, 69.723, 74.922]\n\ndef average(values):\n    return sum(values) / len(values)\n\nprediction = average(neighbours)\nprint(\"Predicted mass of germanium:\", round(prediction, 1))"
   },
   {
    "t": "text",
    "md": "You should get 72.9. The measured value is 72.6. A four-number average came within half a per cent of an element that was still hidden in a rock."
   },
   {
    "t": "number",
    "q": "How many electrons does a Mg^2+^ ion have? (Z = 12)",
    "why": "The 2+ charge means two electrons have been lost: 12 − 2 = 10. Na^+^, Mg^2+^ and Al^3+^ all have 10 electrons, so they are called isoelectronic.",
    "answer": 10,
    "tol": 0,
    "unit": "electrons"
   },
   {
    "t": "try",
    "id": "alkali",
    "md": "Write a function `find(symbol)` that searches `elements` and returns the matching dictionary. If nothing matches, return `None`.",
    "starter": "def find(symbol):\n    for e in elements:\n        pass  # replace this line\n\nprint(find(\"Mg\"))",
    "check": "assert find(\"Mg\") is not None, \"find('Mg') returned None. Inside the loop, compare e['symbol'] with symbol and return e when they match.\"\nassert find(\"Mg\")[\"z\"] == 12, \"find('Mg') returned the wrong element.\"\nassert find(\"Cl\")[\"mass\"] == 35.45, \"find('Cl') should reach the last element. Is there a return in the wrong place, stopping the loop early?\"\nassert find(\"Xx\") is None, \"An unknown symbol should give None.\"",
    "solution": "def find(symbol):\n    for e in elements:\n        if e[\"symbol\"] == symbol:\n            return e\n    return None\n\nprint(find(\"Mg\"))"
   },
   {
    "t": "notebook",
    "md": "**Go past calcium.** Real electrons fill subshells in the order 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p, with room for 2, 2, 6, 2, 6, 2, 10 and 6. Write `configuration(z)` that returns text such as `1s2 2s2 2p6 3s1`. Test it on iron (26). Then try chromium (24) and look up the real answer. Why does the simple rule fail there?",
    "answer": "def configuration(z):\n    order = [(\"1s\", 2), (\"2s\", 2), (\"2p\", 6), (\"3s\", 2),\n             (\"3p\", 6), (\"4s\", 2), (\"3d\", 10), (\"4p\", 6)]\n    parts = []\n    for name, capacity in order:\n        n = min(z, capacity)\n        if n > 0:\n            parts.append(name + str(n))\n        z = z - n\n    return \" \".join(parts)\n\nprint(\"Fe\", configuration(26))\nprint(\"Cr\", configuration(24))\n# Real chromium is ... 3d5 4s1. Moving one 4s electron makes 3d half full,\n# which is slightly more stable. Copper (29) does something similar: 3d10 4s1."
   }
  ],
  "title": "Atoms as data",
  "question": "How did Mendeleev describe an element nobody had found?",
  "chem": "Atomic number, mass, shells, periodic trends",
  "python": "Variables, lists, dictionaries, for loops",
  "cbse": "Class XI, Unit 2 (Structure of Atom) and Unit 3 (Classification of Elements)",
  "colour": "#f6b81a",
  "substance": "sodium flame yellow",
  "time": "90 minutes"
 },
 {
  "n": 2,
  "blocks": [
   {
    "t": "text",
    "md": "A common paracetamol tablet contains 500 mg of the drug, C~8~H~9~NO~2~. You cannot count the molecules, but you can weigh them. A mole is the bridge between the two: weigh out one molar mass of any substance and you have 6.022 × 10^23^ of its particles.\n\nSo the question becomes: what is the molar mass of C~8~H~9~NO~2~? By hand you read the formula, look up each atom, multiply and add. By the end of this chapter a program you wrote will do it for any formula, brackets included."
   },
   {
    "t": "figure",
    "id": "ch02-paracetamol",
    "no": "2.1",
    "alt": "A 500 mg tablet and, magnified, one paracetamol molecule with 8 carbon, 9 hydrogen, 1 nitrogen and 2 oxygen atoms, all labelled.",
    "caption": "What is inside the tablet. Count the atoms and check them against the formula.",
    "h": 400
   },
   {
    "t": "text",
    "md": "## A formula is a string\n\nTo Python, `\"H2SO4\"` is five characters in a row. Each has a position, counted from 0, so `formula[0]` is the first character and `formula[4]` is the fifth."
   },
   {
    "t": "run",
    "id": "chars",
    "code": "formula = \"H2SO4\"\n\nprint(\"Length:\", len(formula))\nprint(\"First character:\", formula[0])\n\nfor ch in formula:\n    if ch.isdigit():\n        print(ch, \"is a digit\")\n    elif ch.isupper():\n        print(ch, \"starts a new element\")"
   },
   {
    "t": "figure",
    "id": "ch02-string",
    "no": "2.2",
    "alt": "The characters H, 2, S, O and 4 in boxes numbered 0 to 4, beside a cobalt atom labelled Co and a carbon monoxide molecule labelled CO.",
    "caption": "Left: H~2~SO~4~ as Python sees it. Right: why one lowercase letter matters.",
    "h": 300
   },
   {
    "t": "text",
    "md": "The capital letter is what makes this possible. Chemists write cobalt as Co and carbon monoxide as CO, and a program can use the same rule: **a capital letter starts an element, a lowercase letter continues it, and digits say how many**.\n\n## Watch the parser work\n\nA **parser** is a program that reads text and works out its structure. Type a formula and step through it one move at a time."
   },
   {
    "t": "sim",
    "id": "parser",
    "md": "Try Ca(OH)2. What happens to the counts inside the bracket when the parser reaches the 2?"
   },
   {
    "t": "text",
    "md": "## Reading simple formulas\n\nThis version has no brackets yet. A `while` loop suits it because we move forward by a different amount each time: one step for `H`, two for `Na`, more if there are digits."
   },
   {
    "t": "run",
    "id": "parse",
    "code": "def count_atoms(formula):\n    \"\"\"Return a dictionary of atom counts, e.g. H2O gives {'H': 2, 'O': 1}.\"\"\"\n    counts = {}\n    i = 0\n    while i < len(formula):\n        # 1. read the element symbol\n        symbol = formula[i]\n        i += 1\n        while i < len(formula) and formula[i].islower():\n            symbol += formula[i]\n            i += 1\n        # 2. read the number after it, if there is one\n        digits = \"\"\n        while i < len(formula) and formula[i].isdigit():\n            digits += formula[i]\n            i += 1\n        number = int(digits) if digits else 1\n        # 3. add to the running total\n        counts[symbol] = counts.get(symbol, 0) + number\n    return counts\n\nprint(count_atoms(\"H2SO4\"))\nprint(count_atoms(\"CH3COOH\"))\nprint(count_atoms(\"CO\"), count_atoms(\"Co\"))"
   },
   {
    "t": "text",
    "md": "Follow it for `H2SO4`. At position 0 it reads `H`. No lowercase letter follows, but the digit `2` does, so it records 2 hydrogens. It then reads `S`, finds no digit, and records 1. Last it reads `O`, then `4`. The variable `i` is a finger moving along the text, and the outer loop stops when the finger runs off the end.\n\nLook at ethanoic acid, CH~3~COOH. Carbon and oxygen each appear twice and hydrogen appears in two places. `counts.get(symbol, 0)` means \"the total so far, or 0 if this is the first one\", so repeated elements add up."
   },
   {
    "t": "quiz",
    "q": "What would go wrong if line 3 of the method were `counts[symbol] = number`?",
    "options": [
     {
      "ok": false,
      "text": "Nothing, it is a shorter way to write the same thing"
     },
     {
      "ok": false,
      "text": "Every element would count as 1"
     },
     {
      "ok": true,
      "text": "CH3COOH would give 1 hydrogen instead of 4"
     },
     {
      "ok": false,
      "text": "Python would stop with a KeyError"
     }
    ],
    "why": "Each new H would *replace* the old total. The last hydrogen has no number after it, so the answer would be 1. Bugs like this are dangerous because the program still runs and prints a believable answer."
   },
   {
    "t": "text",
    "md": "## From atoms to grams\n\nA **mole** is a counting word, like a dozen, but for things as small as atoms. A dozen is 12 and a mole is 6.022 × 10^23^. That odd number was chosen so that one atom's mass in atomic mass units equals one mole's mass in grams. A water molecule has a mass of 18.02 u, so a mole of water weighs 18.02 g, less than four teaspoons.\n\nNow multiply each count by its atomic mass and add. The masses are in grams per mole."
   },
   {
    "t": "run",
    "id": "mass",
    "code": "MASS = {\"H\": 1.008, \"C\": 12.011, \"N\": 14.007, \"O\": 15.999, \"Na\": 22.990,\n        \"Mg\": 24.305, \"Al\": 26.982, \"P\": 30.974, \"S\": 32.06, \"Cl\": 35.45,\n        \"K\": 39.098, \"Ca\": 40.078, \"Fe\": 55.845, \"Cu\": 63.546, \"Zn\": 65.38,\n        \"Br\": 79.904, \"Ag\": 107.868, \"I\": 126.904, \"Ba\": 137.327}\n\ndef molar_mass(formula):\n    total = 0\n    for symbol, number in count_atoms(formula).items():\n        total += MASS[symbol] * number\n    return total\n\nfor f in [\"H2O\", \"NaCl\", \"H2SO4\", \"C8H9NO2\"]:\n    print(f\"{f:10} {molar_mass(f):8.2f} g/mol\")"
   },
   {
    "t": "note",
    "kind": "python",
    "title": "f-strings",
    "md": "An `f` before the quotes lets you put values inside `{ }`. After a colon you choose the format: `:8.2f` means \"8 characters wide, 2 decimal places\", which is what lines the numbers up."
   },
   {
    "t": "text",
    "md": "## Counting the uncountable\n\nYou now have everything you need for the tablet."
   },
   {
    "t": "figure",
    "id": "ch02-bridge",
    "no": "2.3",
    "alt": "Three boxes, grams, moles and particles, joined by arrows. Divide by molar mass to go from grams to moles, multiply by 6.022 times 10 to the 23 to go from moles to particles, and reverse each step to come back.",
    "caption": "Moles stand in the middle, so every conversion passes through them.",
    "h": 280
   },
   {
    "t": "run",
    "id": "tablet",
    "code": "AVOGADRO = 6.022e23\n\nmass_g = 500 / 1000                      # 500 mg in grams\nmoles = mass_g / molar_mass(\"C8H9NO2\")\nmolecules = moles * AVOGADRO\n\nprint(f\"Moles:     {moles:.5f}\")\nprint(f\"Molecules: {molecules:.2e}\")\nprint(f\"Per person on Earth: {molecules / 8.2e9:.1e}\")"
   },
   {
    "t": "text",
    "md": "About 2 × 10^21^ molecules. Shared among everyone alive, each person would receive more than two hundred billion from a single tablet."
   },
   {
    "t": "number",
    "q": "How many moles are there in 9.0 g of water?",
    "why": "The molar mass of water is 18.02 g/mol, so 9.0 ÷ 18.02 = 0.50 mol.",
    "answer": 0.5,
    "tol": 0.01,
    "unit": "mol"
   },
   {
    "t": "text",
    "md": "## Percentage composition\n\nFarmers buy nitrogen, not urea. Which fertiliser gives more nitrogen per kilogram: urea, CO(NH~2~)~2~, or ammonium nitrate, NH~4~NO~3~? Written without brackets, urea is CON2H4.\n\nPercentage composition asks what share of the mass belongs to one element. One mole of urea weighs 60.06 g, and its two nitrogen atoms account for 2 × 14.007 = 28.01 g of that. The share is 28.01 ÷ 60.06 × 100 = 46.6 %."
   },
   {
    "t": "try",
    "id": "percent",
    "md": "Write `percent(formula, symbol)` that returns the percentage by mass of one element in a compound. Use `count_atoms`, `MASS` and `molar_mass`.",
    "starter": "def percent(formula, symbol):\n    # mass of that element / mass of whole compound * 100\n    return 0\n\nprint(\"Urea:\", round(percent(\"CON2H4\", \"N\"), 1), \"% N\")\nprint(\"Ammonium nitrate:\", round(percent(\"NH4NO3\", \"N\"), 1), \"% N\")",
    "check": "assert abs(percent(\"H2O\", \"O\") - 88.81) < 0.05, \"percent('H2O', 'O') should be about 88.8.\"\nassert abs(percent(\"H2O\", \"H\") - 11.19) < 0.05, \"percent('H2O', 'H') should be about 11.2. Did you multiply the atomic mass by the number of atoms?\"\nassert abs(percent(\"CON2H4\", \"N\") - 46.65) < 0.05, \"Urea should be about 46.6 % nitrogen.\"",
    "solution": "def percent(formula, symbol):\n    number = count_atoms(formula)[symbol]\n    return MASS[symbol] * number / molar_mass(formula) * 100\n\nprint(\"Urea:\", round(percent(\"CON2H4\", \"N\"), 1), \"% N\")\nprint(\"Ammonium nitrate:\", round(percent(\"NH4NO3\", \"N\"), 1), \"% N\")"
   },
   {
    "t": "text",
    "md": "Urea wins with 46.6 % against 35.0 %. Look at a bag of urea in India and you will see \"46% N\" printed on it."
   },
   {
    "t": "figure",
    "id": "ch02-fertiliser",
    "no": "2.4",
    "alt": "Structures of urea and of the ammonium and nitrate ions, with bars showing 47 percent and 35 percent nitrogen by mass.",
    "caption": "Each contains two nitrogen atoms, but urea carries less extra mass with them.",
    "h": 330
   },
   {
    "t": "note",
    "kind": "exam",
    "title": "Exam link",
    "md": "Empirical formula questions run this calculation backwards. Divide each percentage by the atomic mass, then divide every result by the smallest. If you get 1.5, multiply everything by 2. The Lab Notebook asks you to automate it."
   },
   {
    "t": "text",
    "md": "## Brackets need a stack\n\n`Ca(OH)2` breaks our parser, because the 2 belongs to everything inside the bracket. The fix is to start a fresh count at `(` and, at `)`, multiply it and pour it into the count underneath. A pile where you only touch the top item is called a **stack**."
   },
   {
    "t": "figure",
    "id": "ch02-stack",
    "no": "2.5",
    "alt": "Four steps for Ca(OH)2: read Ca into the bottom tray, add an empty tray at the open bracket, put O 1 and H 1 in it, then double it and pour it into the bottom tray.",
    "caption": "Reading Ca(OH)~2~ with trays. The closing bracket empties the top tray into the one below.",
    "h": 290
   },
   {
    "t": "run",
    "id": "stack",
    "code": "def count_atoms(formula):\n    stack = [{}]\n    i = 0\n    while i < len(formula):\n        ch = formula[i]\n        i += 1\n        if ch == \"(\":\n            stack.append({})            # start a fresh count\n            continue\n        if ch == \")\":\n            group = stack.pop()         # finished with this bracket\n        else:\n            while i < len(formula) and formula[i].islower():\n                ch += formula[i]\n                i += 1\n            group = {ch: 1}\n        digits = \"\"\n        while i < len(formula) and formula[i].isdigit():\n            digits += formula[i]\n            i += 1\n        number = int(digits) if digits else 1\n        for symbol, n in group.items():\n            stack[-1][symbol] = stack[-1].get(symbol, 0) + n * number\n    return stack[0]\n\nfor f in [\"Ca(OH)2\", \"(NH4)2SO4\", \"K4Fe(CN)6\"]:\n    print(f\"{f:10} {molar_mass(f):7.2f}  {count_atoms(f)}\")"
   },
   {
    "t": "text",
    "md": "Notice that `molar_mass` now handles brackets too, although you did not touch it. It calls `count_atoms`, and you improved `count_atoms`. This is the main reason programmers split work into functions."
   },
   {
    "t": "try",
    "id": "hydrate",
    "md": "Blue copper sulphate is CuSO~4~·5H~2~O. The dot means \"plus\". Write `hydrate_mass(salt, waters)` so that `hydrate_mass(\"CuSO4\", 5)` gives the molar mass of the whole crystal.",
    "starter": "def hydrate_mass(salt, waters):\n    return 0\n\nprint(round(hydrate_mass(\"CuSO4\", 5), 2))",
    "check": "assert abs(hydrate_mass(\"CuSO4\", 0) - 159.6) < 0.1, \"With 0 waters the answer should be the mass of CuSO4 alone, 159.60.\"\nassert abs(hydrate_mass(\"CuSO4\", 5) - 249.68) < 0.1, \"hydrate_mass('CuSO4', 5) should be about 249.68. Add 5 times the mass of H2O.\"\nassert abs(hydrate_mass(\"Na2CO3\", 10) - 286.14) < 0.1, \"Washing soda, Na2CO3 with 10 waters, should be about 286.14. Did you use the waters value?\"",
    "solution": "def hydrate_mass(salt, waters):\n    return molar_mass(salt) + waters * molar_mass(\"H2O\")\n\nprint(round(hydrate_mass(\"CuSO4\", 5), 2))"
   },
   {
    "t": "notebook",
    "md": "**Work backwards.** A compound is 40.0 % carbon, 6.7 % hydrogen and 53.3 % oxygen by mass. Write a program that finds its empirical formula. Its molar mass is 180 g/mol: what is the molecular formula, and what might the substance be?",
    "answer": "percentages = {\"C\": 40.0, \"H\": 6.7, \"O\": 53.3}\n\nmoles = {s: p / MASS[s] for s, p in percentages.items()}\nsmallest = min(moles.values())\n\n# Try multiplying by 1, 2, 3... until every ratio is close to a whole number\nfor k in range(1, 7):\n    ratios = {s: n / smallest * k for s, n in moles.items()}\n    if all(abs(r - round(r)) < 0.1 for r in ratios.values()):\n        break\n\nempirical = {s: round(r) for s, r in ratios.items()}\nunit = sum(MASS[s] * n for s, n in empirical.items())\ntimes = round(180 / unit)\nprint(\"Empirical:\", empirical, \" unit mass\", round(unit, 1))\nprint(\"Molecular:\", {s: n * times for s, n in empirical.items()})\n# CH2O, six times over, is C6H12O6. Glucose and fructose both fit."
   }
  ],
  "title": "The molar mass machine",
  "question": "How many molecules are in one paracetamol tablet?",
  "chem": "Chemical formulas, moles, Avogadro constant, percentage composition",
  "python": "Strings, indexing, while loops, functions",
  "cbse": "Class XI, Unit 1 (Some Basic Concepts of Chemistry)",
  "colour": "#1f7fd1",
  "substance": "copper sulphate blue",
  "time": "90 minutes"
 },
 {
  "n": 3,
  "blocks": [
   {
    "t": "text",
    "md": "Cooking gas in India is mostly butane and propane. With plenty of air it burns with a blue flame and makes carbon dioxide and water. If the burner holes are blocked, the flame turns yellow, pots go black, and the stove gives off carbon monoxide, which is poisonous."
   },
   {
    "t": "figure",
    "id": "ch03-flames",
    "no": "3.1",
    "alt": "A burner with small blue flames and plenty of air beside a burner with tall yellow flames, soot and too little air. Tara says: open the window.",
    "caption": "The same gas with enough air and with too little.",
    "h": 330
   },
   {
    "t": "text",
    "md": "The yellow comes from tiny specks of carbon that did not find enough oxygen to burn. They glow in the heat, then settle on the pot as soot.\n\nHow much air is \"plenty\"? The balanced equation tells you. Atoms are never created or destroyed in a reaction, only rearranged, so the count of each element must match on both sides. That is a rule a computer can check, and anything it can check, it can search for.\n\n## Feel the problem first\n\nChange the coefficients until every bar matches. You may only change the numbers in front, never the small numbers inside a formula, because that would change the substance.\n\nWriting 2 H~2~O means two water molecules. Writing H~2~O~2~ means hydrogen peroxide, which is a bleach."
   },
   {
    "t": "figure",
    "id": "ch03-balance",
    "no": "3.2",
    "alt": "A balance with one methane and two oxygen molecules on the left and one carbon dioxide and two water molecules on the right. Both sides have 1 carbon, 4 hydrogen and 4 oxygen atoms.",
    "caption": "A balanced equation. The molecules change, the atoms do not.",
    "h": 360
   },
   {
    "t": "sim",
    "id": "balance",
    "md": "Start with methane. Then try propane, the harder one from your kitchen."
   },
   {
    "t": "text",
    "md": "You probably fixed carbon first, then hydrogen, then oxygen. That is a good human strategy. A computer has a different strength: it can try every possibility without getting bored.\n\n## Checking an equation\n\nWe need the atom counter from Chapter 2. Here is a shorter version that uses a **regular expression**, a pattern for matching text. `[A-Z][a-z]*` means \"a capital followed by any lowercase letters\"."
   },
   {
    "t": "run",
    "id": "atoms",
    "code": "import re\n\ndef count_atoms(formula):\n    \"\"\"Atom counts for a formula without brackets.\"\"\"\n    counts = {}\n    for symbol, digits in re.findall(r\"([A-Z][a-z]*)(\\d*)\", formula):\n        counts[symbol] = counts.get(symbol, 0) + int(digits or 1)\n    return counts\n\ndef side_total(formulas, coefficients):\n    \"\"\"Total atoms on one side of an equation.\"\"\"\n    total = {}\n    for formula, k in zip(formulas, coefficients):\n        for symbol, n in count_atoms(formula).items():\n            total[symbol] = total.get(symbol, 0) + k * n\n    return total\n\nleft = side_total([\"CH4\", \"O2\"], [1, 2])\nright = side_total([\"CO2\", \"H2O\"], [1, 2])\nprint(\"Left: \", left)\nprint(\"Right:\", right)\nprint(\"Balanced?\", left == right)"
   },
   {
    "t": "text",
    "md": "`count_atoms` counts one molecule. `side_total` multiplies that count by the coefficient `k` and adds up everything on one side. `zip` pairs each formula with its own coefficient, as a zip fastener joins two rows of teeth.\n\n`==` asks a question, and `=` gives an order. Two dictionaries are equal when they hold the same keys with the same values, whatever the order.\n\n## Brute force\n\nNow let the computer try everything from 1 to 6 for each coefficient. Four substances need four loops, one inside another."
   },
   {
    "t": "run",
    "id": "brute",
    "code": "def balance_four(a, b, c, d, limit=6):\n    \"\"\"Balance  a + b -> c + d  by trying every combination.\"\"\"\n    tries = 0\n    for i in range(1, limit + 1):\n        for j in range(1, limit + 1):\n            for k in range(1, limit + 1):\n                for m in range(1, limit + 1):\n                    tries += 1\n                    if side_total([a, b], [i, j]) == side_total([c, d], [k, m]):\n                        return (i, j, k, m), tries\n    return None, tries\n\nanswer, tries = balance_four(\"C3H8\", \"O2\", \"CO2\", \"H2O\")\nprint(\"Propane:\", answer, \"after\", tries, \"tries\")"
   },
   {
    "t": "text",
    "md": "The loops work like the wheels of a number lock. The innermost, `m`, turns fastest. When it has gone from 1 to 6, `k` moves on by one and `m` starts again. The moment the two sides match, `return` leaves all four loops at once."
   },
   {
    "t": "figure",
    "id": "ch03-lpg",
    "no": "3.3",
    "alt": "Structures of propane, with three carbons in a chain, and butane, with four, beside a gas cylinder marked LPG.",
    "caption": "The two fuels in a cooking gas cylinder. Every carbon makes four bonds.",
    "h": 250
   },
   {
    "t": "text",
    "md": "One propane needs five oxygens. Air is only about 21 % oxygen, so each litre of propane needs roughly 5 ÷ 0.21 ≈ 24 litres of air. Block the air holes and you no longer have it."
   },
   {
    "t": "quiz",
    "q": "With 4 substances and coefficients from 1 to 6 there are 6 × 6 × 6 × 6 = 1296 combinations. How many are there for 6 substances with coefficients up to 20?",
    "options": [
     {
      "ok": false,
      "text": "120"
     },
     {
      "ok": false,
      "text": "46 656"
     },
     {
      "ok": true,
      "text": "64 000 000"
     },
     {
      "ok": false,
      "text": "1 000 000"
     }
    ],
    "why": "20 multiplied by itself 6 times is 64 million. Brute force is simple and reliable, but the work explodes as the problem grows. That is why we need a better idea."
   },
   {
    "t": "try",
    "id": "butane",
    "md": "The other half of cooking gas is butane, C~4~H~10~. Use `balance_four` to find its coefficients and store them in `butane`. If you get `None`, think about the `limit`.",
    "starter": "butane, tries = balance_four(\"C4H10\", \"O2\", \"CO2\", \"H2O\")\nprint(butane)",
    "check": "assert butane is not None, \"No answer was found. The coefficients are larger than 6, so pass a bigger limit, such as limit=15.\"\nassert tuple(butane) == (2, 13, 8, 10), \"Not balanced with the smallest whole numbers yet.\"",
    "solution": "butane, tries = balance_four(\"C4H10\", \"O2\", \"CO2\", \"H2O\", limit=15)\nprint(butane, \"after\", tries, \"tries\")"
   },
   {
    "t": "text",
    "md": "## A cleverer way: algebra\n\nWrite a letter for each unknown coefficient: *a* C~3~H~8~ + *b* O~2~ → *c* CO~2~ + *d* H~2~O. Each element gives one equation:\n\n- Carbon: 3*a* = *c*\n- Hydrogen: 8*a* = 2*d*\n- Oxygen: 2*b* = 2*c* + *d*\n\nSet *a* = 1 and the rest follow: *c* = 3, *d* = 4, *b* = 5. There was no searching at all. Python can do this for any reaction if we store the equations as a grid of numbers, called a **matrix**, with one row per element and one column per substance. Products get a minus sign, so that each row must add up to zero."
   },
   {
    "t": "run",
    "id": "matrix",
    "code": "def make_matrix(reactants, products):\n    substances = reactants + products\n    symbols = []\n    for s in substances:\n        for symbol in count_atoms(s):\n            if symbol not in symbols:\n                symbols.append(symbol)\n    rows = []\n    for symbol in symbols:\n        row = []\n        for s in substances:\n            sign = 1 if s in reactants else -1\n            row.append(sign * count_atoms(s).get(symbol, 0))\n        rows.append(row)\n    return symbols, rows\n\nsymbols, rows = make_matrix([\"C3H8\", \"O2\"], [\"CO2\", \"H2O\"])\nfor symbol, row in zip(symbols, rows):\n    print(symbol, row)"
   },
   {
    "t": "figure",
    "id": "ch03-matrix",
    "no": "3.4",
    "alt": "A grid with rows for carbon, hydrogen and oxygen and columns for propane, oxygen, carbon dioxide and water. The rows are 3, 0, minus 1, 0; 8, 0, 0, minus 2; and 0, 2, minus 2, minus 1. Each row equals zero.",
    "caption": "Three equations as one grid: one row for each element, one column for each substance.",
    "h": 400
   },
   {
    "t": "text",
    "md": "Compare each row with the equations above. The carbon row, `[3, 0, -1, 0]`, says 3*a* − *c* = 0.\n\n## Solving the grid\n\nThis is the elimination method you use for simultaneous equations in maths. Use one row to remove an unknown from all the others, then move on to the next row. `Fraction` keeps exact values such as 1/3, so there are no rounding errors."
   },
   {
    "t": "run",
    "id": "solve",
    "code": "from fractions import Fraction\nfrom math import gcd\n\ndef balance(reactants, products):\n    symbols, rows = make_matrix(reactants, products)\n    rows = [[Fraction(v) for v in row] for row in rows]\n    n = len(reactants) + len(products)\n    pivots = []                       # columns already solved for\n    r = 0\n    for col in range(n):\n        # find a row, from r downward, that uses this unknown\n        for i in range(r, len(rows)):\n            if rows[i][col] != 0:\n                break\n        else:\n            continue                  # none: this unknown is free\n        rows[r], rows[i] = rows[i], rows[r]\n        rows[r] = [v / rows[r][col] for v in rows[r]]\n        for i in range(len(rows)):\n            if i != r:\n                factor = rows[i][col]\n                rows[i] = [x - factor * y for x, y in zip(rows[i], rows[r])]\n        pivots.append(col)\n        r += 1\n        if r == len(rows):\n            break\n    if len(pivots) != n - 1:\n        return None                   # no single answer\n    # set the last (free) coefficient to 1 and read off the others\n    free = [c for c in range(n) if c not in pivots][0]\n    values = [Fraction(0)] * n\n    values[free] = Fraction(1)\n    for row, col in zip(rows, pivots):\n        values[col] = -row[free]\n    # turn fractions into the smallest whole numbers\n    bottom = 1\n    for v in values:\n        bottom = bottom * v.denominator // gcd(bottom, v.denominator)\n    return [int(v * bottom) for v in values]\n\nprint(balance([\"C3H8\", \"O2\"], [\"CO2\", \"H2O\"]))\nprint(balance([\"Fe2O3\", \"CO\"], [\"Fe\", \"CO2\"]))\nprint(balance([\"KMnO4\", \"HCl\"], [\"KCl\", \"MnCl2\", \"H2O\", \"Cl2\"]))"
   },
   {
    "t": "text",
    "md": "The program is longer than usual, but it has only three stages. First it picks one unknown at a time and clears it from every other row. Then it sets the one unknown that is left to 1 and reads off the rest. Last, it multiplies away any fractions, because you cannot have a third of a molecule.\n\nThe last one is the laboratory preparation of chlorine: 2 KMnO~4~ + 16 HCl → 2 KCl + 2 MnCl~2~ + 8 H~2~O + 5 Cl~2~. It takes several minutes by hand and brute force would crawl through millions of combinations. Algebra finds it almost instantly."
   },
   {
    "t": "note",
    "kind": "note",
    "title": "When there is no single answer",
    "md": "Some equations have more than one independent solution, because two separate reactions are mixed together. Others have none, because something is missing. `balance` returns `None` in these cases. A good program says when it cannot answer."
   },
   {
    "t": "try",
    "id": "pretty",
    "md": "Turn numbers into chemistry. Write `show(reactants, products)` that returns text such as `C3H8 + 5 O2 -> 3 CO2 + 4 H2O`. Leave out a coefficient of 1.",
    "starter": "def show(reactants, products):\n    numbers = balance(reactants, products)\n    parts = []\n    for k, formula in zip(numbers, reactants + products):\n        parts.append(f\"{k} {formula}\")\n    left = \" + \".join(parts[:len(reactants)])\n    right = \" + \".join(parts[len(reactants):])\n    return left + \" -> \" + right\n\nprint(show([\"C3H8\", \"O2\"], [\"CO2\", \"H2O\"]))",
    "check": "r = show([\"C3H8\", \"O2\"], [\"CO2\", \"H2O\"])\nassert \"1 C3H8\" not in r, \"Nearly there. When k is 1, append the formula alone.\"\nassert r == \"C3H8 + 5 O2 -> 3 CO2 + 4 H2O\", \"Expected C3H8 + 5 O2 -> 3 CO2 + 4 H2O but got \" + r\nassert show([\"H2\", \"O2\"], [\"H2O\"]) == \"2 H2 + O2 -> 2 H2O\", \"Check H2 + O2: expected 2 H2 + O2 -> 2 H2O\"",
    "solution": "def show(reactants, products):\n    numbers = balance(reactants, products)\n    parts = []\n    for k, formula in zip(numbers, reactants + products):\n        parts.append(formula if k == 1 else f\"{k} {formula}\")\n    left = \" + \".join(parts[:len(reactants)])\n    right = \" + \".join(parts[len(reactants):])\n    return left + \" -> \" + right\n\nprint(show([\"C3H8\", \"O2\"], [\"CO2\", \"H2O\"]))"
   },
   {
    "t": "number",
    "q": "How many moles of O~2~ are needed to burn 1 mole of butane completely?",
    "why": "The balanced equation is 2 C~4~H~10~ + 13 O~2~ → 8 CO~2~ + 10 H~2~O. For one mole of butane, 13 ÷ 2 = 6.5 mol of oxygen.",
    "answer": 6.5,
    "tol": 0.01,
    "unit": "mol"
   },
   {
    "t": "note",
    "kind": "exam",
    "title": "Exam link",
    "md": "Your program balances atoms. For ionic equations, such as MnO~4~^−^ with Fe^2+^ in acid, charge must balance as well. In the ion-electron method you balance each half-reaction, then make the electrons equal. The Lab Notebook shows that charge is one more row in the matrix."
   },
   {
    "t": "figure",
    "id": "ch03-charge",
    "no": "3.5",
    "alt": "Before: 1 permanganate ion, 5 iron(II) ions and 8 hydrogen ions, total charge plus 17. After: 1 manganese(II) ion, 5 iron(III) ions and 4 water molecules, total charge plus 17.",
    "caption": "In an ionic equation the total charge must match as well as the atoms.",
    "h": 300
   },
   {
    "t": "notebook",
    "md": "**Balance the charge too.** Write a version for ions. Describe each species as a dictionary and add a `\"charge\"` entry, for example `{\"Mn\": 1, \"O\": 4, \"charge\": -1}` for MnO~4~^−^. Balance MnO~4~^−^ + Fe^2+^ + H^+^ → Mn^2+^ + Fe^3+^ + H~2~O. Which parts of the solver need to change? (Very few.)",
    "answer": "species = {\n    \"MnO4-\": {\"Mn\": 1, \"O\": 4, \"charge\": -1},\n    \"Fe2+\": {\"Fe\": 1, \"charge\": 2},\n    \"H+\": {\"H\": 1, \"charge\": 1},\n    \"Mn2+\": {\"Mn\": 1, \"charge\": 2},\n    \"Fe3+\": {\"Fe\": 1, \"charge\": 3},\n    \"H2O\": {\"H\": 2, \"O\": 1},\n}\n\n# Only the counting step changes: look ions up instead of reading the text.\nold_count = count_atoms\ndef count_atoms(name):\n    return species[name] if name in species else old_count(name)\n\nprint(balance([\"MnO4-\", \"Fe2+\", \"H+\"], [\"Mn2+\", \"Fe3+\", \"H2O\"]))\n# [1, 5, 8, 1, 5, 4]: the charge row is balanced exactly like an element."
   }
  ],
  "title": "Teaching Python to balance",
  "question": "Why does a gas stove burn blue on some days and yellow on others?",
  "chem": "Conservation of mass, balancing equations, combustion",
  "python": "Functions, nested loops, lists of lists, algorithms",
  "cbse": "Class XI, Unit 1 (stoichiometry) and Unit 7 (Redox Reactions)",
  "colour": "#ee6a24",
  "substance": "methyl orange",
  "time": "100 minutes"
 },
 {
  "n": 4,
  "blocks": [
   {
    "t": "text",
    "md": "Railway workers join rails in the open, far from any power supply. They fill a crucible with a powder of iron oxide and aluminium, light it, and within seconds white-hot liquid iron runs into the gap between the rails. This is the thermite reaction:\n\nFe~2~O~3~ + 2 Al → 2 Fe + Al~2~O~3~\n\nAluminium holds oxygen far more tightly than iron does, so it pulls the oxygen away. The new bonds release so much heat, about 850 kJ for each mole of Fe~2~O~3~, that the iron comes out as a liquid."
   },
   {
    "t": "figure",
    "id": "ch04-rail",
    "no": "4.1",
    "alt": "A crucible of white-hot metal above a gap between two rails. Liquid iron runs down to fill the gap. Moli says: never try this yourself.",
    "caption": "Welding a rail with thermite.",
    "h": 360
   },
   {
    "t": "text",
    "md": "The powder has to be mixed in the right proportion. With too little aluminium, unreacted iron oxide weakens the joint. With too much, aluminium is wasted and contaminates the steel. Someone has to do the sums before the match is lit."
   },
   {
    "t": "note",
    "kind": "warning",
    "title": "Do not try this",
    "md": "Thermite burns at over 2000 °C and cannot be put out with water. This chapter is an experiment for your computer only."
   },
   {
    "t": "text",
    "md": "## The reagent that runs out\n\nMaking sandwiches needs two slices of bread and one of cheese. With ten slices of bread and three of cheese, the cheese runs out first, so cheese is **limiting** and the bread is in **excess**. Molecules behave the same way."
   },
   {
    "t": "figure",
    "id": "ch04-sandwich",
    "no": "4.2",
    "alt": "Ten slices of bread and three of cheese make three sandwiches, with four slices of bread left over.",
    "caption": "The limiting ingredient decides how many sandwiches you can make.",
    "h": 290
   },
   {
    "t": "sim",
    "id": "limiting",
    "md": "The reaction is 2 H~2~ + O~2~ → 2 H~2~O. Give it 6 H~2~ and 5 O~2~. Which runs out? Can you find amounts that leave nothing over?"
   },
   {
    "t": "text",
    "md": "A common mistake is to say that the limiting reagent is the one with fewer moles. Try 4 H~2~ and 3 O~2~: there is more hydrogen, yet hydrogen runs out first, because the reaction uses it twice as fast. Compare **moles ÷ coefficient**, not moles alone.\n\nThe coefficient says how many you need each time the reaction happens once. Dividing by it tells you how many times the reaction could happen before that reactant is gone. The smallest answer wins, because the reaction stops there."
   },
   {
    "t": "figure",
    "id": "ch04-molecules",
    "no": "4.3",
    "alt": "Four hydrogen molecules and three oxygen molecules give four water molecules with one oxygen molecule left. Hydrogen allows 2 rounds and oxygen allows 3.",
    "caption": "Four H~2~ are enough for two rounds and three O~2~ for three, so hydrogen is limiting.",
    "h": 280
   },
   {
    "t": "text",
    "md": "## Asking questions with if"
   },
   {
    "t": "run",
    "id": "limiting",
    "code": "M_FE2O3 = 159.69     # molar masses in g/mol\nM_AL = 26.982\nM_FE = 55.845\n\niron_oxide_g = 1000\naluminium_g = 300\n\nn_oxide = iron_oxide_g / M_FE2O3\nn_al = aluminium_g / M_AL\n\nprint(f\"Iron oxide: {n_oxide:.2f} mol, enough for {n_oxide / 1:.2f} rounds\")\nprint(f\"Aluminium:  {n_al:.2f} mol, enough for {n_al / 2:.2f} rounds\")\n\nif n_oxide / 1 < n_al / 2:\n    print(\"Iron oxide is limiting\")\nelif n_oxide / 1 > n_al / 2:\n    print(\"Aluminium is limiting\")\nelse:\n    print(\"A perfect mixture\")"
   },
   {
    "t": "text",
    "md": "One \"round\" means the equation happening once: 1 mol of Fe~2~O~3~ with 2 mol of Al. Python tests each condition from the top and stops at the first true one. The indented line under it runs and the others are skipped. `elif` is short for \"else if\", and `else` catches whatever is left. Change the aluminium to 400 g and run it again.\n\n## A general solver\n\nThe thermite code works for one reaction. Put the reaction into dictionaries, and the same few lines work for all of them."
   },
   {
    "t": "run",
    "id": "solver",
    "code": "def react(have, need, make):\n    \"\"\"\n    have: moles you start with,  e.g. {\"H2\": 6, \"O2\": 5}\n    need: reactant coefficients, e.g. {\"H2\": 2, \"O2\": 1}\n    make: product coefficients,  e.g. {\"H2O\": 2}\n    \"\"\"\n    rounds = {r: have[r] / need[r] for r in need}\n    limiting = min(rounds, key=rounds.get)\n    n = rounds[limiting]\n    left = {r: have[r] - n * need[r] for r in need}\n    made = {p: n * make[p] for p in make}\n    return limiting, left, made\n\nlimiting, left, made = react({\"H2\": 6, \"O2\": 5}, {\"H2\": 2, \"O2\": 1}, {\"H2O\": 2})\nprint(\"Limiting:\", limiting)\nprint(\"Left over:\", left)\nprint(\"Made:\", made)"
   },
   {
    "t": "text",
    "md": "Check it against the simulation above. `min(rounds, key=rounds.get)` reads as \"the reactant whose number of rounds is smallest\"."
   },
   {
    "t": "quiz",
    "q": "For N~2~ + 3 H~2~ → 2 NH~3~ you mix 2 mol of N~2~ with 3 mol of H~2~. Which is limiting, and how much ammonia forms?",
    "options": [
     {
      "ok": false,
      "text": "N~2~, 4 mol"
     },
     {
      "ok": true,
      "text": "H~2~, 2 mol"
     },
     {
      "ok": false,
      "text": "H~2~, 3 mol"
     },
     {
      "ok": false,
      "text": "Neither, 5 mol"
     }
    ],
    "why": "N~2~ is enough for 2 ÷ 1 = 2 rounds and H~2~ for 3 ÷ 3 = 1 round. Hydrogen runs out after one round, which makes 2 mol of NH~3~."
   },
   {
    "t": "text",
    "md": "## From powder to iron\n\nWeighing scales read grams, not moles, so the full calculation has three steps: grams to moles, the mole ratio, then moles back to grams."
   },
   {
    "t": "figure",
    "id": "ch04-route",
    "no": "4.4",
    "alt": "300 g of aluminium is divided by 26.98 to give 11.1 mol, matched to 11.1 mol of iron, then multiplied by 55.85 to give 621 g of iron.",
    "caption": "The route for 300 g of aluminium. An equation cannot compare grams, so change to moles first.",
    "h": 240
   },
   {
    "t": "run",
    "id": "grams",
    "code": "def iron_from(iron_oxide_g, aluminium_g):\n    \"\"\"Grams of iron from a thermite mixture, and what limits it.\"\"\"\n    have = {\"Fe2O3\": iron_oxide_g / M_FE2O3, \"Al\": aluminium_g / M_AL}\n    limiting, left, made = react(have, {\"Fe2O3\": 1, \"Al\": 2}, {\"Fe\": 2, \"Al2O3\": 1})\n    return made[\"Fe\"] * M_FE, limiting\n\nfor al in [100, 200, 300, 400, 500]:\n    iron, limiting = iron_from(1000, al)\n    print(f\"{al:4} g Al -> {iron:6.1f} g Fe   limited by {limiting}\")"
   },
   {
    "t": "text",
    "md": "Up to a point, more aluminium means more iron. After that, extra aluminium does nothing. A graph shows exactly where the change comes."
   },
   {
    "t": "run",
    "id": "sweep",
    "code": "import matplotlib.pyplot as plt\n\nal_values = list(range(0, 601, 10))\niron_values = [iron_from(1000, al)[0] for al in al_values]\n\nplt.plot(al_values, iron_values)\nplt.axvline(2 * 1000 / M_FE2O3 * M_AL, linestyle=\"--\", color=\"gray\", label=\"exact mixture\")\nplt.xlabel(\"Aluminium added (g)\")\nplt.ylabel(\"Iron made (g)\")\nplt.title(\"1 kg of iron oxide with more and more aluminium\")\nplt.legend()\nplt.show()"
   },
   {
    "t": "text",
    "md": "The line climbs steadily at first, because every extra gram of aluminium gives another 2.07 g of iron. Then it turns flat: there is no iron oxide left to react.\n\nThe corner is at 338 g. On the left aluminium is limiting and on the right iron oxide is. Every limiting reagent problem you will ever solve is a point on a graph of this shape."
   },
   {
    "t": "try",
    "id": "mix",
    "md": "Write `best_aluminium(iron_oxide_g)` that returns the mass of aluminium that exactly uses up the iron oxide.",
    "starter": "def best_aluminium(iron_oxide_g):\n    return 0\n\nprint(round(best_aluminium(1000)), \"g\")",
    "check": "assert abs(best_aluminium(159.69) - 53.964) < 0.1, \"One mole of Fe2O3 (159.69 g) needs two moles of Al, which is 53.96 g.\"\nassert abs(best_aluminium(1000) - 337.93) < 0.5, \"best_aluminium(1000) should be about 338 g.\"",
    "solution": "def best_aluminium(iron_oxide_g):\n    moles_oxide = iron_oxide_g / M_FE2O3\n    return 2 * moles_oxide * M_AL\n\nprint(round(best_aluminium(1000)), \"g\")"
   },
   {
    "t": "text",
    "md": "## Real life gives less\n\nThe calculated amount is the **theoretical yield**. It assumes that every particle finds a partner and that you collect every grain. Real reactions give less, so chemists report what share they obtained.\n\npercentage yield = actual yield ÷ theoretical yield × 100"
   },
   {
    "t": "figure",
    "id": "ch04-yield",
    "no": "4.5",
    "alt": "A beaker holding the theoretical 621 g and a beaker holding the actual 545 g. In between, iron is lost by sticking to the crucible, poor mixing and side reactions. 545 divided by 621 times 100 is 88 percent.",
    "caption": "Where the missing iron goes.",
    "h": 290
   },
   {
    "t": "try",
    "id": "yield",
    "md": "A workshop reacts 1000 g of Fe~2~O~3~ with 300 g of Al and collects 545 g of iron. Write `percent_yield(actual, theoretical)` and store the workshop's result in `result`. Take care: which reagent is limiting?",
    "starter": "def percent_yield(actual, theoretical):\n    return 0\n\ntheoretical, limiting = iron_from(1000, 300)\nresult = percent_yield(545, theoretical)\nprint(f\"{result:.1f} %\")",
    "check": "assert percent_yield(50, 200) == 25, \"percent_yield(50, 200) should be 25.\"\nassert abs(result - 87.77) < 0.2, \"The function works, but result should be about 87.8. Use iron_from(1000, 300) for the theoretical yield.\"",
    "solution": "def percent_yield(actual, theoretical):\n    return actual / theoretical * 100\n\ntheoretical, limiting = iron_from(1000, 300)\nresult = percent_yield(545, theoretical)\nprint(f\"{result:.1f} %\")"
   },
   {
    "t": "text",
    "md": "A result above 100 % does not mean that you made atoms. It usually means the product is still wet or impure, or that you picked the wrong limiting reagent."
   },
   {
    "t": "number",
    "q": "What mass of CO~2~ forms when 12 g of carbon burns in 48 g of oxygen? (C + O~2~ → CO~2~)",
    "why": "Carbon: 12 ÷ 12 = 1 mol. Oxygen: 48 ÷ 32 = 1.5 mol. Carbon is limiting, so 1 mol of CO~2~ forms, which is 44 g. The other 16 g of oxygen is left over.",
    "answer": 44,
    "tol": 0.3,
    "unit": "g"
   },
   {
    "t": "note",
    "kind": "exam",
    "title": "Exam link",
    "md": "Lay out every answer in the same order as the code: convert to moles, divide by coefficients, name the limiting reagent, use it for the product, convert back. Examiners give marks for each step, so a slip in arithmetic costs you one mark and not all of them."
   },
   {
    "t": "notebook",
    "md": "**Yields multiply.** A medicine takes 5 steps to make and each step has a 90 % yield. What is the overall yield? Plot overall yield against the number of steps, from 1 to 20, for step yields of 95 %, 90 % and 70 %. Use the graph to explain why chemists work hard to remove a single step.",
    "answer": "import matplotlib.pyplot as plt\n\nsteps = list(range(1, 21))\nfor y in [0.95, 0.90, 0.70]:\n    plt.plot(steps, [100 * y ** n for n in steps], label=f\"{y:.0%} per step\")\nplt.xlabel(\"Number of steps\")\nplt.ylabel(\"Overall yield (%)\")\nplt.legend()\nplt.show()\n\nprint(f\"5 steps at 90 %: {100 * 0.9 ** 5:.0f} %\")\n# 59 %. At 70 % per step, five steps leave only 17 %."
   }
  ],
  "title": "The limiting reagent",
  "question": "How do you weld a railway line where there is no electricity?",
  "chem": "Mole ratios, limiting reagent, theoretical and percentage yield",
  "python": "Conditionals, functions that call functions, tables of results",
  "cbse": "Class XI, Unit 1 (stoichiometry and stoichiometric calculations)",
  "colour": "#b3372b",
  "substance": "iron(III) oxide red",
  "time": "80 minutes"
 },
 {
  "n": 5,
  "blocks": [
   {
    "t": "text",
    "md": "Buy a sealed packet of chips in Delhi and carry it up to Leh, 3500 m above sea level. By the time you arrive the packet is as tight as a drum. Nobody opened it and nothing was added. The same number of gas molecules is inside, but the air outside now pushes back with only about two-thirds of the pressure."
   },
   {
    "t": "figure",
    "id": "ch05-leh",
    "no": "5.1",
    "alt": "A flat packet of chips in Delhi, with large arrows for 99 kPa of air pressure outside, and a swollen packet in Leh, with small arrows for 67 kPa.",
    "caption": "The air inside pushes out as before. The air outside pushes back less.",
    "h": 400
   },
   {
    "t": "text",
    "md": "Gases are the friendliest state of matter for a programmer, because one short equation describes nearly all of them:\n\n*PV* = *nRT*\n\n*P* is the pressure, *V* the volume, *n* the number of moles and *T* the temperature in kelvin. *R* is a constant, the same for every gas. The equation says that a gas takes more room if you add molecules or heat it, and less if you press on it.\n\n## Push the piston\n\nEach control changes one quantity and the volume responds. The curve on the right shows every volume the gas could have at this temperature."
   },
   {
    "t": "sim",
    "id": "piston",
    "md": "Halve the volume by raising the pressure. Now restore the volume by raising the temperature. Which temperature scale makes the numbers simple?"
   },
   {
    "t": "text",
    "md": "Think about what the molecules do. Gas pressure is the sum of countless tiny hits on the walls. Halve the space and the walls are hit twice as often, so the pressure doubles. That is **Boyle's law**. Heat the gas and the molecules hit harder, so at constant pressure the piston must move out until the hits are spread over more space. That is **Charles's law**."
   },
   {
    "t": "figure",
    "id": "ch05-laws",
    "no": "5.2",
    "alt": "Left: doubling the pressure on a piston halves the volume at the same temperature. Right: heating from 150 K to 300 K doubles the volume at the same pressure.",
    "caption": "The same nine molecules in every cylinder.",
    "h": 330
   },
   {
    "t": "note",
    "kind": "note",
    "title": "Always use kelvin",
    "md": "Doubling 20 °C to 40 °C does not double anything about the gas, because 0 °C is not \"no temperature\". On the kelvin scale zero really is zero. Add 273.15 to a Celsius temperature before it goes near a gas law."
   },
   {
    "t": "figure",
    "id": "ch05-kelvin",
    "no": "5.3",
    "alt": "Two thermometers side by side. Water boils at 100 °C or 373 K, a warm room is 25 °C or 298 K, ice melts at 0 °C or 273 K, and absolute zero is minus 273 °C or 0 K.",
    "caption": "The same temperatures on two scales. The steps are equal, only the starting point differs.",
    "h": 330
   },
   {
    "t": "text",
    "md": "## The equation as a function\n\nR is 8.314 J K^−1^ mol^−1^ when pressure is in pascals and volume is in cubic metres. It is handier to use kilopascals and litres, and the number is still 8.314, because the two factors of 1000 cancel."
   },
   {
    "t": "run",
    "id": "ideal",
    "code": "R = 8.314   # kPa L / (K mol)\n\ndef volume(n, T, P):\n    \"\"\"Volume in litres of n moles at T kelvin and P kilopascals.\"\"\"\n    return n * R * T / P\n\nprint(f\"1 mol at 0 C and 100 kPa:     {volume(1, 273.15, 100):.2f} L\")\nprint(f\"1 mol at 0 C and 101.325 kPa: {volume(1, 273.15, 101.325):.2f} L\")\nprint(f\"1 mol at 25 C and 100 kPa:    {volume(1, 298.15, 100):.2f} L\")"
   },
   {
    "t": "text",
    "md": "You may know 22.4 L as the molar volume. That belongs to the old standard pressure of 1 atm. Since 1982 the IUPAC standard has been 1 bar (100 kPa), which gives 22.7 L.\n\n## The packet on the mountain\n\nAir pressure falls with height roughly as *P* = *P*~0~ e^−h/8400^, where *h* is the height in metres. Python's `math.exp` does the work."
   },
   {
    "t": "run",
    "id": "leh",
    "code": "import math\n\ndef air_pressure(height_m):\n    return 101.3 * math.exp(-height_m / 8400)\n\nplaces = {\"Mumbai\": 14, \"Bengaluru\": 920, \"Shimla\": 2276, \"Leh\": 3500, \"Everest\": 8849}\n\nfor place, h in places.items():\n    P = air_pressure(h)\n    swell = air_pressure(216) / P     # packed in Delhi, at 216 m\n    print(f\"{place:10} {P:6.1f} kPa   a soft bag would grow {swell:.2f} times\")"
   },
   {
    "t": "text",
    "md": "In Leh the gas wants nearly one and a half times its volume. The packet cannot stretch that far, so it goes tight instead.\n\n## Drawing the laws\n\nAt constant temperature *P* and *V* are inversely related (Boyle). At constant pressure *V* grows in a straight line with *T* (Charles). One loop draws a whole family of curves."
   },
   {
    "t": "run",
    "id": "boyle",
    "code": "import matplotlib.pyplot as plt\n\nvolumes = [v / 2 for v in range(10, 101)]        # 5 to 50 litres\nfor T in [200, 300, 400, 500]:\n    pressures = [1 * R * T / V for V in volumes]\n    plt.plot(volumes, pressures, label=f\"{T} K\")\n\nplt.xlabel(\"Volume (L)\")\nplt.ylabel(\"Pressure (kPa)\")\nplt.title(\"Boyle's law at four temperatures\")\nplt.legend()\nplt.show()"
   },
   {
    "t": "text",
    "md": "Each curve is called an **isotherm**, meaning \"same temperature\". Hotter curves lie further from the axes."
   },
   {
    "t": "try",
    "id": "charles",
    "md": "Plot Charles's law. Make a list called `temps` from 0 to 600 K in steps of 50, and a list called `vols` holding the volume of 1 mol at each temperature at 100 kPa. Then plot `vols` against `temps`.",
    "starter": "temps = []\nvols = []\n\nplt.plot(temps, vols, \"o-\")\nplt.xlabel(\"Temperature (K)\")\nplt.ylabel(\"Volume (L)\")\nplt.show()",
    "check": "assert list(temps)[:2] == [0, 50] and list(temps)[-1] == 600, \"temps should run 0, 50, 100 ... 600. Try list(range(0, 601, 50)).\"\nassert len(vols) == len(temps), \"vols needs one volume for each temperature.\"\nassert abs(vols[-1] - 49.884) < 0.01, \"At 600 K the volume should be 49.88 L. Use volume(1, T, 100).\"",
    "solution": "temps = list(range(0, 601, 50))\nvols = [volume(1, T, 100) for T in temps]\n\nplt.plot(temps, vols, \"o-\")\nplt.xlabel(\"Temperature (K)\")\nplt.ylabel(\"Volume (L)\")\nplt.show()"
   },
   {
    "t": "text",
    "md": "The line goes through zero at 0 K. In the nineteenth century, experimenters drew this line from measurements made at ordinary temperatures, extended it backwards, and found absolute zero without going anywhere near it."
   },
   {
    "t": "number",
    "q": "A gas fills 3.0 L at 300 K. The pressure stays the same while it cools to 200 K. What is its new volume?",
    "why": "At constant pressure V ÷ T is constant: 3.0 ÷ 300 = V ÷ 200, so V = 2.0 L.",
    "answer": 2,
    "tol": 0.02,
    "unit": "L"
   },
   {
    "t": "text",
    "md": "## When the ideal gas law fails\n\nThe ideal model pretends that molecules have no size and do not attract each other. Van der Waals corrected both in 1873. The constant *a* allows for attraction and *b* for the space the molecules take up:\n\n(*P* + *an*^2^/*V*^2^)(*V* − *nb*) = *nRT*\n\nRead it as two repairs. A molecule about to hit the wall is held back by its neighbours, so the measured pressure is a little low, and the *a* term adds the missing part. The molecules also fill some of the container themselves, so the free space is only *V* − *nb*."
   },
   {
    "t": "figure",
    "id": "ch05-real-gas",
    "no": "5.4",
    "alt": "Three boxes: dots with no size or attraction, carbon dioxide molecules that take up space, and carbon dioxide molecules pulling on each other.",
    "caption": "What the ideal model leaves out.",
    "h": 300
   },
   {
    "t": "run",
    "id": "vdw",
    "code": "def p_ideal(V, T, n=1):\n    return n * R * T / V\n\ndef p_real(V, T, n=1, a=364, b=0.0427):      # carbon dioxide; a in kPa L^2 / mol^2\n    return n * R * T / (V - n * b) - a * n**2 / V**2\n\nprint(\"  V (L)   ideal    real   (kPa, CO2 at 300 K)\")\nfor V in [25, 5, 1, 0.5, 0.2]:\n    ideal, real = p_ideal(V, 300), p_real(V, 300)\n    print(f\"{V:7} {ideal:7.0f} {real:7.0f}   {100 * (real - ideal) / ideal:+.1f} %\")"
   },
   {
    "t": "text",
    "md": "At 25 L per mole, close to ordinary conditions, the ideal law is wrong by less than 1 %. Squeeze the gas into 0.2 L and it predicts nearly twice the true pressure. At that density the molecules themselves fill about a fifth of the space, and they are close enough to pull on each other. A good scientist knows the equation. A better one knows when to stop trusting it."
   },
   {
    "t": "note",
    "kind": "python",
    "title": "Default values",
    "md": "In `def p_real(V, T, n=1, a=364, b=0.0427)`, the last three inputs have defaults. Leave them out and you get one mole of CO~2~. To switch to another gas, write `p_real(1, 300, a=137, b=0.0387)`, which is nitrogen."
   },
   {
    "t": "quiz",
    "q": "When does a real gas behave most like an ideal gas?",
    "options": [
     {
      "ok": false,
      "text": "High pressure and low temperature"
     },
     {
      "ok": true,
      "text": "Low pressure and high temperature"
     },
     {
      "ok": false,
      "text": "High pressure and high temperature"
     },
     {
      "ok": false,
      "text": "Low pressure and low temperature"
     }
    ],
    "why": "At low pressure the molecules are far apart, so their own size hardly matters. At high temperature they move too fast for the weak attractions to have much effect."
   },
   {
    "t": "try",
    "id": "tyre",
    "md": "A car tyre is filled to an absolute pressure of 320 kPa on a 15 °C morning. After a long drive in May the air inside reaches 65 °C. The volume hardly changes. Write `hot_pressure(P1, t1, t2)` with temperatures in **Celsius** that returns the new pressure.",
    "starter": "def hot_pressure(P1, t1, t2):\n    return P1 * t2 / t1     # there is a mistake here\n\nprint(round(hot_pressure(320, 15, 65)), \"kPa\")",
    "check": "assert abs(hot_pressure(320, 15, 65) - 375.5) < 0.5, \"hot_pressure(320, 15, 65) should be about 376 kPa. Gas laws need kelvin, so add 273.15 to both temperatures first.\"\nassert abs(hot_pressure(100, 0, 273.15) - 200) < 0.5, \"Going from 0 °C to 273.15 °C doubles the kelvin temperature, so 100 kPa should become 200 kPa. Use the pressure that was passed in.\"",
    "solution": "def hot_pressure(P1, t1, t2):\n    T1 = t1 + 273.15\n    T2 = t2 + 273.15\n    return P1 * T2 / T1\n\nprint(round(hot_pressure(320, 15, 65)), \"kPa\")"
   },
   {
    "t": "text",
    "md": "The faulty version claimed 1387 kPa, enough to burst any car tyre. When an answer looks absurd, check the units first."
   },
   {
    "t": "notebook",
    "md": "**A weather balloon.** A balloon is released at sea level with 10 L of helium at 25 °C. Use `air_pressure` and assume that the temperature falls by 6.5 °C for each kilometre climbed. Plot its volume from 0 to 11 000 m. If the rubber bursts at 25 L, how high does it get? Then name one thing your model leaves out.",
    "answer": "heights = list(range(0, 11001, 100))\nsizes = []\nfor h in heights:\n    T = 298.15 - 6.5 * h / 1000\n    sizes.append(10 * (101.3 / air_pressure(h)) * (T / 298.15))\n\nplt.plot(heights, sizes)\nplt.axhline(25, linestyle=\"--\", color=\"red\", label=\"bursts\")\nplt.xlabel(\"Height (m)\")\nplt.ylabel(\"Balloon volume (L)\")\nplt.legend()\nplt.show()\n\nreached = [h for h, v in zip(heights, sizes) if v >= 25]\nprint(\"Bursts at about\", reached[0], \"m\")\nprint(\"Volume at the top:\", round(sizes[-1], 1), \"L\")\n# Left out: stretched rubber squeezes the gas, so the pressure inside is a\n# little higher than the air outside and the real balloon is smaller."
   }
  ],
  "title": "Gas laws you can push",
  "question": "Why does a packet of chips swell up on the road to Leh?",
  "chem": "Boyle's law, Charles's law, ideal gas equation, real gases",
  "python": "matplotlib, functions with default values, comparing models",
  "cbse": "Class XI, The Gaseous State (assessed formatively in 2026-27); useful for JEE and NEET",
  "colour": "#2aa7a0",
  "substance": "verdigris green",
  "time": "80 minutes"
 },
 {
  "n": 6,
  "blocks": [
   {
    "t": "text",
    "md": "Leave milk on the kitchen counter on a May afternoon in Nagpur and it is sour by night. Put the same milk in a fridge at 4 °C and it keeps for days. The souring reactions are the same in both places. The only difference is how fast they go."
   },
   {
    "t": "figure",
    "id": "ch06-milk",
    "no": "6.1",
    "alt": "A carton of milk on a hot counter at 40 °C, sour in hours, and the same carton in a fridge at 4 °C, fine for days. Tara asks: same milk? Moli answers: only slower.",
    "caption": "Same milk, same reactions, different speed.",
    "h": 330
   },
   {
    "t": "text",
    "md": "Thermodynamics tells you whether a reaction *can* happen. Kinetics tells you *when*. In this chapter you will simulate a reaction one small step at a time, and then find out why a few degrees matter so much.\n\n## Watch molecules decide\n\nEach molecule of A may turn into B at any moment. No molecule knows how long it has been waiting, and none can see the others. Start the reaction and watch what the crowd does."
   },
   {
    "t": "sim",
    "id": "kinetics",
    "md": "Time how long it takes for half the A to disappear. Then time how long the next half takes."
   },
   {
    "t": "text",
    "md": "Each half-life lasts about the same time, even though fewer molecules remain. That is the signature of a **first-order** reaction: the rate is proportional to how much is left.\n\nrate = *k*[A]\n\nSquare brackets mean \"concentration of\". The **rate constant** *k* says how quickly this reaction goes at this temperature: with *k* = 0.10 per minute, about a tenth of what is left reacts each minute.\n\nThis follows from the chance rule. If each molecule has the same chance of reacting in the next minute, then twice as many molecules give twice as many reactions. As A is used up the reaction slows down in step, so each halving takes the same time."
   },
   {
    "t": "figure",
    "id": "ch06-half-life",
    "no": "6.2",
    "alt": "Sixteen A molecules at the start, 8 after one half-life, 4 after two and 2 after three. The rest have become B.",
    "caption": "Each half-life removes half of what is left, not half of the original.",
    "h": 290
   },
   {
    "t": "text",
    "md": "## Simulating with small steps\n\nYou do not need calculus to follow a reaction. In a very short time d*t*, the concentration drops by rate × d*t*. Take that step, recalculate the rate, and repeat. This is called **Euler's method**. By hand it goes like this. Start at 1.000 mol/L with *k* = 0.10 and steps of 0.1 min. The rate is 0.100, so the drop is 0.010 and 0.990 remains. The new rate is 0.099, so the next drop is 0.0099 and 0.980 remains. The computer does this 300 times without complaint."
   },
   {
    "t": "run",
    "id": "euler",
    "code": "def simulate(A0, k, t_end, dt=0.1, order=1):\n    \"\"\"Follow A -> products. Returns lists of times and concentrations.\"\"\"\n    times, conc = [0], [A0]\n    A, t = A0, 0\n    while t < t_end - 1e-9:\n        rate = k * A ** order\n        A = A - rate * dt\n        t = t + dt\n        times.append(t)\n        conc.append(A)\n    return times, conc\n\ntimes, conc = simulate(A0=1.0, k=0.10, t_end=30)\nfor i in range(0, len(times), 50):\n    print(f\"t = {times[i]:4.0f} min   [A] = {conc[i]:.3f} mol/L\")"
   },
   {
    "t": "text",
    "md": "The exact answer from calculus is [A] = [A]~0~ e^−kt^. How close did the small steps come?"
   },
   {
    "t": "run",
    "id": "compare",
    "code": "import matplotlib.pyplot as plt\nimport math\n\nexact = [math.exp(-0.10 * t) for t in times]\nrough_t, rough = simulate(1.0, 0.10, 30, dt=5)\n\nplt.plot(times, exact, label=\"exact\")\nplt.plot(times, conc, \"--\", label=\"steps of 0.1 min\")\nplt.plot(rough_t, rough, \"o-\", label=\"steps of 5 min\")\nplt.xlabel(\"Time (min)\")\nplt.ylabel(\"[A] (mol/L)\")\nplt.title(\"Small steps follow the truth, big steps cut corners\")\nplt.legend()\nplt.show()"
   },
   {
    "t": "text",
    "md": "With steps of 0.1 minutes the simulation sits on the exact curve. With steps of 5 minutes it drops too quickly, because it uses the starting rate for the whole step while the real rate is already falling."
   },
   {
    "t": "figure",
    "id": "ch06-euler",
    "no": "6.3",
    "alt": "A smooth true curve of concentration against time, with a dashed line of big steps falling below it. Moli says: take a small step, look at the new rate, then step again.",
    "caption": "Big steps use an old rate for too long, so they fall below the true curve.",
    "h": 340
   },
   {
    "t": "note",
    "kind": "python",
    "title": "What while does",
    "md": "A `for` loop runs a known number of times. A `while` loop runs as long as its condition is true. If the condition never becomes false it runs for ever. If that happens here, press **Stop**."
   },
   {
    "t": "text",
    "md": "## Finding the half-life\n\nFor a first-order reaction *t*~½~ = 0.693 ÷ *k*. Get it from the simulation and check."
   },
   {
    "t": "try",
    "id": "half",
    "md": "Write `half_life(times, conc)` that returns the first time at which the concentration has fallen to half its starting value or below.",
    "starter": "def half_life(times, conc):\n    for t, c in zip(times, conc):\n        pass   # return t when c is small enough\n\nprint(\"Simulated:\", half_life(times, conc))\nprint(\"Formula:  \", 0.693 / 0.10)",
    "check": "assert half_life([0, 1, 2, 3], [8, 6, 4, 2]) == 2, \"For concentrations 8, 6, 4, 2 the half-life is at t = 2, when c reaches 4.\"\nassert half_life([0, 5, 10], [100, 40, 10]) == 5, \"Compare with half of conc[0], not with 0.5.\"\nassert abs(half_life(times, conc) - 6.93) < 0.11, \"For the simulated data the answer should be about 6.9 minutes.\"",
    "solution": "def half_life(times, conc):\n    for t, c in zip(times, conc):\n        if c <= conc[0] / 2:\n            return t\n\nprint(\"Simulated:\", round(half_life(times, conc), 1))\nprint(\"Formula:  \", 0.693 / 0.10)"
   },
   {
    "t": "number",
    "q": "What percentage of a first-order reactant is left after three half-lives?",
    "why": "Half, then half of that, then half again: 100 → 50 → 25 → 12.5 %.",
    "answer": 12.5,
    "tol": 0.1,
    "unit": "%"
   },
   {
    "t": "text",
    "md": "## Which order is it?\n\nReal data arrives as a table of times and concentrations, and your job is to find the order. Plot the data in ways that would give a straight line, and see which one does.\n\n- Zero order: [A] against *t* is straight\n- First order: ln[A] against *t* is straight\n- Second order: 1/[A] against *t* is straight\n\nThe order is the power of the concentration in the rate law. It tells you what doubling [A] does to the rate: nothing for zero order, twice for first order, four times for second. Our eyes judge a straight line far better than a curve, which is why we change the axis and not the data."
   },
   {
    "t": "figure",
    "id": "ch06-orders",
    "no": "6.4",
    "alt": "Three straight-line graphs against time: [A] falling for zero order, ln [A] falling for first order, and 1/[A] rising for second order.",
    "caption": "Which axis gives a straight line? The slope then gives *k*.",
    "h": 290
   },
   {
    "t": "run",
    "id": "order",
    "code": "import numpy as np\n\nt = np.array([0, 10, 20, 30, 40, 50, 60])                      # min\nA = np.array([0.500, 0.334, 0.250, 0.200, 0.167, 0.143, 0.125])  # mol/L\n\ndef straightness(x, y):\n    \"\"\"1 means a perfect line; smaller means more curved.\"\"\"\n    m, c = np.polyfit(x, y, 1)\n    miss = np.sum((y - (m * x + c)) ** 2)\n    spread = np.sum((y - np.mean(y)) ** 2)\n    return 1 - miss / spread, m\n\nfor name, y in [(\"zero:   [A]\", A), (\"first:  ln[A]\", np.log(A)), (\"second: 1/[A]\", 1 / A)]:\n    r2, slope = straightness(t, y)\n    print(f\"{name:15} straightness {r2:.4f}   slope {slope:.4f}\")"
   },
   {
    "t": "text",
    "md": "The second-order plot wins, with a value of almost exactly 1. Its slope gives the rate constant: *k* = 0.10 L mol^−1^ min^−1^. Look at the raw data again with that in mind. The first half-life is 20 minutes and the next is 40. Doubling half-lives are the mark of a second-order reaction."
   },
   {
    "t": "quiz",
    "q": "The concentration of a reactant is doubled and the initial rate becomes four times as large. What is the order in that reactant?",
    "options": [
     {
      "ok": false,
      "text": "Zero"
     },
     {
      "ok": false,
      "text": "First"
     },
     {
      "ok": true,
      "text": "Second"
     },
     {
      "ok": false,
      "text": "Fourth"
     }
    ],
    "why": "Rate ∝ [A]^n^, and 2^n^ = 4 gives *n* = 2. If the rate had not changed at all, the order would be zero."
   },
   {
    "t": "text",
    "md": "## Back to the milk\n\nRaising the temperature speeds up nearly every reaction. Arrhenius found the relationship:\n\n*k* = *A* e^−Ea/RT^\n\n*E*~a~ is the **activation energy**, the energy that colliding molecules need in order to react. The exponential part is the fraction of molecules that have it. From 25 °C to 35 °C the average energy rises by only 3 %. But for a barrier of 50 kJ/mol, the share of molecules above it goes from about 1.7 to 3.3 in every thousand million. It nearly doubles, and so does the rate."
   },
   {
    "t": "figure",
    "id": "ch06-barrier",
    "no": "6.5",
    "alt": "Molecules climbing a hill of height Ea between reactants and products. Bars show that 1.9 times as many molecules have enough energy at 35 °C as at 25 °C.",
    "caption": "Molecules must get over the barrier before they can react. The bars are for *E*~a~ = 50 kJ/mol.",
    "h": 350
   },
   {
    "t": "run",
    "id": "arrhenius",
    "code": "def rate_ratio(Ea_kJ, t1, t2):\n    \"\"\"How many times faster is a reaction at t2 than at t1 (Celsius)?\"\"\"\n    R = 8.314e-3                      # kJ / (K mol)\n    T1, T2 = t1 + 273.15, t2 + 273.15\n    return math.exp(-Ea_kJ / R * (1 / T2 - 1 / T1))\n\nfor Ea in [30, 50, 80]:\n    print(f\"Ea = {Ea} kJ/mol: 25 to 35 C speeds it up {rate_ratio(Ea, 25, 35):.1f} times\")\n\nprint()\nprint(f\"Milk, taking Ea = 80 kJ/mol: {rate_ratio(80, 4, 40):.0f} times faster at 40 C than at 4 C\")"
   },
   {
    "t": "text",
    "md": "This is why people say \"10 °C doubles the rate\". It is true only when *E*~a~ is near 50 kJ/mol. With 80 kJ/mol as a reasonable stand-in for spoilage, a kitchen at 40 °C is more than fifty times faster than a fridge. What takes days in the cold takes a few hours on the counter."
   },
   {
    "t": "note",
    "kind": "note",
    "title": "Models have edges",
    "md": "Milk spoils mainly because bacteria multiply. Their growth speeds up with temperature much like a reaction does, but only until the heat starts to kill them. That is how boiling milk works."
   },
   {
    "t": "try",
    "id": "ea",
    "md": "A reaction goes 3 times faster at 40 °C than at 25 °C. Find its activation energy in kJ/mol by searching. Try whole numbers from 1 to 200 and keep the one whose `rate_ratio` is closest to 3. Store it in `best`.",
    "starter": "best = 1\nfor Ea in range(1, 201):\n    # compare how far this Ea is from 3 with how far best is from 3\n    pass\n\nprint(best, \"kJ/mol\")",
    "check": "assert best != 1, \"best has not changed. Inside the loop, test abs(rate_ratio(Ea, 25, 40) - 3) < abs(rate_ratio(best, 25, 40) - 3).\"\nassert best == 57, \"Not quite. The closest whole number is 57 kJ/mol. Are you using 25 and 40 °C?\"",
    "solution": "best = 1\nfor Ea in range(1, 201):\n    if abs(rate_ratio(Ea, 25, 40) - 3) < abs(rate_ratio(best, 25, 40) - 3):\n        best = Ea\n\nprint(best, \"kJ/mol\")"
   },
   {
    "t": "note",
    "kind": "exam",
    "title": "Exam link",
    "md": "The board version of that last exercise uses log(*k*~2~/*k*~1~) = (*E*~a~/2.303*R*)(1/*T*~1~ − 1/*T*~2~). Solve it on paper too. You should get 57 kJ/mol, which confirms both your algebra and your code. In the practical, sodium thiosulphate with hydrochloric acid shows the same effect."
   },
   {
    "t": "notebook",
    "md": "**A reaction in two stages.** In A → B → C, B is made and then used up. Take *k*~1~ = 0.10 and *k*~2~ = 0.05 per minute and start with 1 mol/L of A. Extend the small-steps method to follow all three, and plot them for 60 minutes. When does B peak? Many medicines behave like B in the bloodstream. What does the peak mean for a patient?",
    "answer": "dt, t = 0.1, 0\nA, B, C = 1.0, 0.0, 0.0\nts, As, Bs, Cs = [0], [A], [B], [C]\nwhile t < 60:\n    r1, r2 = 0.10 * A, 0.05 * B\n    A, B, C = A - r1 * dt, B + (r1 - r2) * dt, C + r2 * dt\n    t += dt\n    ts.append(t); As.append(A); Bs.append(B); Cs.append(C)\n\nplt.plot(ts, As, label=\"A\")\nplt.plot(ts, Bs, \"--\", label=\"B\")\nplt.plot(ts, Cs, \":\", label=\"C\")\nplt.xlabel(\"Time (min)\")\nplt.ylabel(\"Concentration (mol/L)\")\nplt.legend()\nplt.show()\nprint(f\"B peaks at {ts[Bs.index(max(Bs))]:.1f} min with {max(Bs):.2f} mol/L\")\n# For a medicine, the peak is when the effect, and any side effect, is strongest."
   }
  ],
  "title": "Racing reactions",
  "question": "Why does milk spoil overnight in May but last for days in the fridge?",
  "chem": "Rate laws, order, half-life, Arrhenius equation",
  "python": "Step-by-step simulation, accumulating lists, fitting a line",
  "cbse": "Class XII, Unit 3 (Chemical Kinetics)",
  "colour": "#d6336c",
  "substance": "cobalt chloride pink",
  "time": "100 minutes"
 },
 {
  "n": 7,
  "blocks": [
   {
    "t": "text",
    "md": "The label on a bottle of white vinegar says \"acetic acid 5 %\". How would you check? You cannot see the acid, and pH paper will not tell you how much there is. Chemists add an alkali of known strength, drop by drop, until the acid is exactly used up. One drop too many turns the whole flask pink.\n\nThis is a titration. In this chapter you will do one on screen, calculate its curve from first principles, and then write the program that finds the exact end point."
   },
   {
    "t": "figure",
    "id": "ch07-setup",
    "no": "7.1",
    "alt": "A burette of sodium hydroxide of known strength clamped above a flask of measured acid with phenolphthalein, with a tap that lets out one drop at a time. Tara says: stop at pale pink.",
    "caption": "The equipment for a titration.",
    "h": 430
   },
   {
    "t": "text",
    "md": "The idea is a comparison. You know the volume and the strength of the alkali, so you know its moles. At the end point the acid has the same number of moles, because each H^+^ takes one OH^−^ to make water.\n\n## Do the titration"
   },
   {
    "t": "sim",
    "id": "titration",
    "md": "The flask holds 25 mL of 0.100 M acid with phenolphthalein. Add 0.100 M NaOH. Go fast at first and slow near the end. How narrow is the gap between colourless and pink?"
   },
   {
    "t": "text",
    "md": "The pH hardly moves for the first 20 mL. Then a drop or two sends it from about 5 to about 9. That steep section is what makes titration accurate, and you are about to find out where it comes from.\n\n## pH is a counting trick\n\nThe concentration of H^+^ in everyday liquids runs from about 1 to 0.000 000 000 000 01 mol/L. Logarithms turn that awkward range into numbers from 0 to 14.\n\npH = −log~10~[H^+^]\n\nA logarithm asks \"10 to what power?\" Pure water has 10^−7^ mol/L of H^+^, so its pH is 7. The minus sign makes the numbers positive, and it also turns the scale round: more H^+^ means a *lower* pH."
   },
   {
    "t": "figure",
    "id": "ch07-scale",
    "no": "7.2",
    "alt": "The pH scale from 0 to 14 with stomach acid at 1.5, lemon at 2.2, black coffee at 5, pure water at 7, baking soda at 8.3 and lime water at 12.4. Each step left means 10 times more H plus.",
    "caption": "The pH of some everyday liquids.",
    "h": 310
   },
   {
    "t": "run",
    "id": "ph",
    "code": "import numpy as np\n\nliquids = [\"stomach acid\", \"lemon juice\", \"black coffee\", \"pure water\", \"baking soda\", \"lime water\"]\nH = np.array([3e-2, 6e-3, 1e-5, 1e-7, 5e-9, 4e-13])\n\npH = -np.log10(H)\n\nfor name, value in zip(liquids, pH):\n    print(f\"{name:13} pH {value:5.2f}\")"
   },
   {
    "t": "text",
    "md": "One line, `-np.log10(H)`, worked on all six values at once. That is the point of a **numpy array**: write the formula once and it applies to every element. An ordinary list needs a loop."
   },
   {
    "t": "quiz",
    "q": "Lemon juice has pH 2 and black coffee has pH 5. How many times more concentrated is H^+^ in the lemon juice?",
    "options": [
     {
      "ok": false,
      "text": "3 times"
     },
     {
      "ok": false,
      "text": "30 times"
     },
     {
      "ok": true,
      "text": "1000 times"
     },
     {
      "ok": false,
      "text": "2.5 times"
     }
    ],
    "why": "Each pH unit is a factor of 10, and three units make 10 × 10 × 10 = 1000."
   },
   {
    "t": "text",
    "md": "## Strong acid, strong base\n\nHydrochloric acid ionises completely, so before the end point the leftover acid sets the pH, and after it the leftover base does. Subtract moles, divide by the total volume, and take the log. For example, after 20 mL of base, 2.5 − 2.0 = 0.5 mmol of acid is left in 45 mL. That is 0.011 mol/L, so the pH is 1.95."
   },
   {
    "t": "run",
    "id": "strong",
    "code": "def ph_strong(v_base, v_acid=25.0, c_acid=0.100, c_base=0.100):\n    \"\"\"pH when v_base mL of strong base is added to a strong acid.\"\"\"\n    excess = (c_acid * v_acid - c_base * v_base) / (v_acid + v_base)   # mol/L\n    # water always supplies a little H+ and OH-, and Kw = [H+][OH-] = 1e-14\n    if excess >= 0:\n        h = (excess + np.sqrt(excess**2 + 4e-14)) / 2\n    else:\n        oh = (-excess + np.sqrt(excess**2 + 4e-14)) / 2\n        h = 1e-14 / oh\n    return -np.log10(h)\n\nfor v in [0, 10, 20, 24, 24.9, 25, 25.1, 26, 30, 50]:\n    print(f\"{v:5} mL   pH {ph_strong(v):5.2f}\")"
   },
   {
    "t": "text",
    "md": "Look at the middle of the table. Between 24.9 and 25.1 mL, about four drops, the pH jumps from 3.7 to 10.3.\n\nWhy so sudden? Early on there is plenty of acid, and a drop of base removes only a small share of it. Near the end hardly any is left, so one drop can remove most of what remains, and each tenfold fall in H^+^ moves the pH by a whole unit."
   },
   {
    "t": "note",
    "kind": "note",
    "title": "Why not just use 7?",
    "md": "At the exact end point the leftover acid is zero, and log(0) does not exist. Real water always contains a little H^+^, 10^−7^ mol/L at 25 °C. The square root comes from solving the equation that includes it. Forgetting the water is a classic exam trap: a 10^−8^ M acid does not have pH 8."
   },
   {
    "t": "text",
    "md": "## Weak acid: let the computer solve it"
   },
   {
    "t": "figure",
    "id": "ch07-strong-weak",
    "no": "7.3",
    "alt": "A beaker of hydrochloric acid with every molecule split into H plus and Cl minus, a beaker of acetic acid with only a few split, and the structure of acetic acid.",
    "caption": "Weak does not mean dilute. It means that few of the molecules split.",
    "h": 384
   },
   {
    "t": "text",
    "md": "Acetic acid only partly ionises. In a 0.1 mol/L solution about one molecule in 75 has let go of its H^+^. The constant *K*~a~, here 1.8 × 10^−5^, measures how willing an acid is to split: the smaller it is, the weaker the acid. Now several things are true at once, and the algebra becomes a cubic equation. There is a simpler way in: in any solution the positive and negative charges must balance.\n\n[H^+^] + [Na^+^] = [OH^−^] + [CH~3~COO^−^]\n\nGuess a pH. If there is too much positive charge, the guess is too acidic. If there is too little, it is not acidic enough. Halve the range and try again. This is **bisection**, and forty halvings give more accuracy than any pH meter."
   },
   {
    "t": "figure",
    "id": "ch07-bisection",
    "no": "7.4",
    "alt": "Three rows show the pH range from 0 to 14 being halved: test 7, too basic; test 3.5, too acidic; test 5.25, too basic.",
    "caption": "Three steps of bisection. The answer is always inside the thick bar.",
    "h": 290
   },
   {
    "t": "run",
    "id": "weak",
    "code": "KA = 1.8e-5\nKW = 1e-14\n\ndef ph_weak(v_base, v_acid=25.0, c_acid=0.100, c_base=0.100):\n    \"\"\"pH when strong base is added to acetic acid.\"\"\"\n    total = v_acid + v_base\n    acid = c_acid * v_acid / total        # all forms of the acid, mol/L\n    sodium = c_base * v_base / total\n    low, high = 0.0, 14.0\n    for _ in range(40):\n        middle = (low + high) / 2\n        h = 10 ** -middle\n        charge = h + sodium - KW / h - acid * KA / (KA + h)\n        if charge > 0:\n            low = middle                  # too acidic: go up\n        else:\n            high = middle\n    return (low + high) / 2\n\nfor v in [0, 12.5, 25, 30]:\n    print(f\"{v:5} mL   strong {ph_strong(v):5.2f}   weak {ph_weak(v):5.2f}\")"
   },
   {
    "t": "text",
    "md": "Two results are worth remembering. At the end point the weak acid gives pH 8.7, not 7, because the acetate ion is itself a weak base. Halfway there, at 12.5 mL, the pH is 4.75, which matches p*K*~a~."
   },
   {
    "t": "run",
    "id": "curves",
    "code": "import matplotlib.pyplot as plt\n\nv = np.linspace(0, 50, 201)\nstrong = np.array([ph_strong(x) for x in v])\nweak = np.array([ph_weak(x) for x in v])\n\nplt.plot(v, strong, label=\"hydrochloric acid\")\nplt.plot(v, weak, \"--\", label=\"acetic acid\")\nplt.axhline(8.2, linestyle=\":\", color=\"magenta\", label=\"phenolphthalein starts to turn\")\nplt.xlabel(\"NaOH added (mL)\")\nplt.ylabel(\"pH\")\nplt.title(\"Titration curves\")\nplt.legend()\nplt.show()"
   },
   {
    "t": "text",
    "md": "Phenolphthalein changes colour between about pH 8.2 and 10, which lies on the steep part of both curves. Methyl orange changes between 3.1 and 4.4. On the acetic acid curve that is reached after only a few millilitres, so it would be useless for vinegar."
   },
   {
    "t": "figure",
    "id": "ch07-curve",
    "no": "7.5",
    "alt": "The curve for acetic acid: flat near pH 4.7, then steep at 25 mL where the indicator turns pink. Three flasks show colourless before the end point, pale at the end point and dark when too much is added.",
    "caption": "Reading the curve for acetic acid.",
    "h": 400
   },
   {
    "t": "text",
    "md": "## Find the end point with a slope\n\nThe end point is where the curve is steepest. `np.gradient` gives the slope at every point and `np.argmax` tells you where the largest value is."
   },
   {
    "t": "run",
    "id": "slope",
    "code": "slope = np.gradient(weak, v)\nbest = np.argmax(slope)\n\nprint(\"Steepest at\", v[best], \"mL\")\nplt.plot(v, slope)\nplt.xlabel(\"NaOH added (mL)\")\nplt.ylabel(\"Change in pH per mL\")\nplt.show()"
   },
   {
    "t": "text",
    "md": "Automatic titrators in food laboratories work on the same principle.\n\n## Test the vinegar\n\nYou dilute vinegar ten times, take 25.0 mL, and titrate it with 0.100 M NaOH. A pH meter records the readings below."
   },
   {
    "t": "try",
    "id": "vinegar",
    "md": "Find the end point volume `v_end` from the data with `np.gradient` and `np.argmax`. Then calculate `percent`, the grams of acetic acid (60.05 g/mol) in 100 mL of the *original* vinegar. Remember the tenfold dilution.",
    "starter": "ml = np.array([0, 5, 10, 15, 18, 19, 20, 20.5, 21, 21.5, 22, 23, 25, 30])\nreading = np.array([2.91, 4.24, 4.70, 5.14, 5.52, 5.72, 6.05, 6.36, 8.70, 11.03, 11.33, 11.62, 11.90, 12.21])\n\nv_end = 0            # mL of NaOH at the end point\n\nmoles_in_flask = 0   # moles of acid = moles of NaOH used\nmolarity = 0         # of the original vinegar, in mol/L\npercent = 0          # grams of acetic acid in 100 mL\n\nprint(\"End point:\", v_end, \"mL\")\nprint(\"Acetic acid:\", round(percent, 1), \"g per 100 mL\")",
    "check": "assert abs(v_end - 21) < 0.01, \"v_end should be 21 mL: ml[np.argmax(np.gradient(reading, ml))].\"\nassert abs(moles_in_flask - 0.0021) < 1e-6, \"At the end point, moles of acid = 0.100 mol/L x 0.021 L = 0.0021 mol.\"\nassert abs(molarity - 0.84) < 0.001, \"Divide the moles by 0.025 L, then multiply by 10 for the dilution. You should get 0.84 mol/L.\"\nassert abs(percent - 5.04) < 0.02, \"100 mL is 0.1 L, so multiply the molarity by 0.1 and by 60.05.\"",
    "solution": "ml = np.array([0, 5, 10, 15, 18, 19, 20, 20.5, 21, 21.5, 22, 23, 25, 30])\nreading = np.array([2.91, 4.24, 4.70, 5.14, 5.52, 5.72, 6.05, 6.36, 8.70, 11.03, 11.33, 11.62, 11.90, 12.21])\n\nv_end = ml[np.argmax(np.gradient(reading, ml))]\n\nmoles_in_flask = 0.100 * v_end / 1000\nmolarity = moles_in_flask / 0.025 * 10\npercent = molarity * 0.1 * 60.05\n\nprint(\"End point:\", v_end, \"mL\")\nprint(\"Acetic acid:\", round(percent, 1), \"g per 100 mL\")"
   },
   {
    "t": "text",
    "md": "The label told the truth: 5.0 g in every 100 mL."
   },
   {
    "t": "number",
    "q": "In a school practical, 20.0 mL of 0.100 M NaOH neutralises 25.0 mL of HCl. What is the concentration of the acid?",
    "why": "Moles of NaOH = 0.100 × 0.0200 = 0.00200 mol, the same as the moles of HCl. Divide by 0.0250 L to get 0.0800 mol/L.",
    "answer": 0.08,
    "tol": 0.0005,
    "unit": "mol/L"
   },
   {
    "t": "note",
    "kind": "exam",
    "title": "Exam link",
    "md": "The flat part of the weak acid curve is a **buffer**, a mixture of a weak acid and its salt. There, pH = p*K*~a~ + log([salt]/[acid]), the Henderson-Hasselbalch equation. When the two are equal the log is zero, which is why the pH at 12.5 mL equals p*K*~a~. Your blood uses the same trick to stay near 7.4."
   },
   {
    "t": "notebook",
    "md": "**Design a buffer.** You need 100 mL of a solution at pH 5.0, made from 0.100 M acetic acid and 0.100 M NaOH. Use `ph_weak` to find how much of each to mix. Then add 1 mL of 0.100 M NaOH to your buffer, and also to 100 mL of pure water. Compare the changes in pH.",
    "answer": "# Search for the volume of base that gives pH 5 in 100 mL total\noptions = np.linspace(0, 50, 5001)\nvalues = np.array([ph_weak(b, v_acid=100 - b) for b in options])\nb = options[np.argmin(np.abs(values - 5.0))]\nprint(f\"Mix {100 - b:.1f} mL of acid with {b:.1f} mL of NaOH\")\n\nbefore = ph_weak(b, v_acid=100 - b)\nafter = ph_weak(b + 1, v_acid=100 - b)\nprint(f\"Buffer: {before:.2f} to {after:.2f}\")\n\noh = 0.100 * 1 / 101\nprint(f\"Water:  7.00 to {14 + np.log10(oh):.2f}\")\n# The buffer moves by about 0.02 of a pH unit. The water jumps by 4 units."
   }
  ],
  "title": "pH and the perfect drop",
  "question": "Is the vinegar in your kitchen as strong as its label says?",
  "chem": "pH, strong and weak acids, titration, buffers, indicators",
  "python": "numpy arrays, solving by bisection, finding a peak",
  "cbse": "Class XI, Unit 6 (Equilibrium), with the Class XI acid-base titration practical",
  "colour": "#c2187a",
  "substance": "phenolphthalein magenta",
  "time": "110 minutes"
 },
 {
  "n": 8,
  "blocks": [
   {
    "t": "text",
    "md": "Mustard seeds hit hot oil in the kitchen. At room temperature the scent molecules move at hundreds of metres per second, so they could cross your house in a tenth of a second. You smell them a good while later. Something is holding them back."
   },
   {
    "t": "figure",
    "id": "ch08-tadka",
    "no": "8.1",
    "alt": "A scent molecule leaves a hot pan along a zigzag path while an arrow shows moving air carrying the smell across the room to Tara, who asks who is cooking.",
    "caption": "A molecule is fast but keeps turning. Moving air does most of the carrying.",
    "h": 360
   },
   {
    "t": "text",
    "md": "This chapter builds a gas from nothing but moving dots. You will not type in the gas laws. You will write the rules for one particle, make a few hundred, and watch pressure and temperature appear by themselves.\n\n## A box of gas"
   },
   {
    "t": "sim",
    "id": "box",
    "md": "Raise the temperature and watch the speed chart spread out. Follow the highlighted particle. Why does its path zigzag?"
   },
   {
    "t": "text",
    "md": "At any moment some particles are slow and some are very fast. Collisions constantly hand energy from one to another, but the *spread* of speeds keeps the same shape. This is the **Maxwell-Boltzmann distribution**. **Temperature** measures the average kinetic energy of the particles. It says nothing about any one of them.\n\n## One particle as an object\n\nA **class** is a blueprint. It describes what every particle *has* (a position and a velocity) and what every particle can *do* (move). Each particle made from the blueprint is an **object**."
   },
   {
    "t": "run",
    "id": "particle",
    "code": "class Particle:\n    def __init__(self, x, y, vx, vy):\n        self.x, self.y = x, y\n        self.vx, self.vy = vx, vy\n\n    def move(self, dt):\n        self.x += self.vx * dt\n        self.y += self.vy * dt\n\n    def energy(self):\n        \"\"\"Kinetic energy, taking mass = 1.\"\"\"\n        return 0.5 * (self.vx**2 + self.vy**2)\n\np = Particle(0, 0, 3, 4)\np.move(2)\nprint(\"Position:\", p.x, p.y)\nprint(\"Energy:\", p.energy())"
   },
   {
    "t": "figure",
    "id": "ch08-class",
    "no": "8.2",
    "alt": "A blueprint titled class Particle, listing what it has and what it can do, and three particles made from it with different velocities.",
    "caption": "One blueprint, many objects.",
    "h": 300
   },
   {
    "t": "text",
    "md": "`self` means \"this particular particle\". When you write `p.move(2)`, Python runs `move` with `self` set to `p`.\n\n`__init__` runs once, when a particle is made, and stores its starting values. After `move(2)` at velocity (3, 4), the particle is at (6, 8). Its energy, ½ × (9 + 16) = 12.5, has not changed, because nothing has pushed it.\n\n## A box that counts its hits\n\nPressure is the push of particles bouncing off a wall. When a particle with velocity *v~x~* bounces straight back, its momentum changes by 2*mv~x~*. Add up all those changes, divide by the time and the wall length, and you have the pressure."
   },
   {
    "t": "run",
    "id": "box",
    "code": "import random\n\nclass Box:\n    def __init__(self, n, size, temperature):\n        self.size = size\n        self.hits = 0.0               # momentum given to the walls\n        self.time = 0.0\n        spread = temperature ** 0.5   # in units where k = m = 1\n        self.particles = [\n            Particle(random.uniform(0, size), random.uniform(0, size),\n                     random.gauss(0, spread), random.gauss(0, spread))\n            for _ in range(n)]\n\n    def step(self, dt):\n        for p in self.particles:\n            p.move(dt)\n            if (p.x < 0 and p.vx < 0) or (p.x > self.size and p.vx > 0):\n                self.hits += 2 * abs(p.vx)\n                p.vx = -p.vx\n            if (p.y < 0 and p.vy < 0) or (p.y > self.size and p.vy > 0):\n                self.hits += 2 * abs(p.vy)\n                p.vy = -p.vy\n        self.time += dt\n\n    def temperature(self):\n        return sum(p.energy() for p in self.particles) / len(self.particles)\n\n    def pressure(self):\n        return self.hits / self.time / (4 * self.size)\n\nbox = Box(n=300, size=10, temperature=2.0)\nfor _ in range(400):\n    box.step(0.05)\n\nprint(f\"Temperature: {box.temperature():.2f}\")\nprint(f\"Pressure:    {box.pressure():.2f}\")\nprint(f\"nT / area:   {300 * box.temperature() / 10**2:.2f}\")"
   },
   {
    "t": "text",
    "md": "Read `step` as the life of the gas in one short moment. Every particle moves. If it has crossed a wall, its velocity across that wall is reversed and the push is added to `self.hits`.\n\nThe last two lines agree closely, and nobody told the program that *PV* = *nRT*. In two dimensions the \"volume\" is an area and, in our units, R is 1. The gas law comes out of nothing more than bouncing. Run it again: the numbers change slightly each time, because the starting positions are random."
   },
   {
    "t": "quiz",
    "q": "You squeeze the same particles, at the same temperature, into a box with half the volume. Why does the pressure double?",
    "options": [
     {
      "ok": false,
      "text": "The particles move faster"
     },
     {
      "ok": true,
      "text": "The particles hit the walls twice as often"
     },
     {
      "ok": false,
      "text": "Each hit is twice as hard"
     },
     {
      "ok": false,
      "text": "The particles become heavier"
     }
    ],
    "why": "Temperature fixes the speeds, so each hit is just as hard as before. The walls are closer together, so there are more hits per second on each unit of wall. That is Boyle's law seen from the inside."
   },
   {
    "t": "figure",
    "id": "ch08-hits",
    "no": "8.3",
    "alt": "Nine particles in a roomy box and nine in a box with half the space, where the walls are hit twice as often. Moli says: same speeds.",
    "caption": "Boyle's law from the inside: less space, more hits.",
    "h": 300
   },
   {
    "t": "try",
    "id": "boyle",
    "md": "Test Boyle's law with your own gas. Write `measure(size)` that makes a `Box` of 300 particles at temperature 2.0 with that size, runs 400 steps of 0.05, and returns its pressure.",
    "starter": "def measure(size):\n    box = Box(n=300, size=size, temperature=2.0)\n    # run it, then return the pressure\n\nfor size in [10, 14, 20]:\n    P = measure(size)\n    print(size, \"area\", size**2, \"pressure\", P)",
    "check": "P = measure(10)\nassert P is not None, \"measure returned None. Finish with: return box.pressure()\"\nassert 4.5 < P < 7.5, \"The pressure for size 10 should be near 6. Did you run 400 steps of 0.05?\"\nassert 1.0 < measure(20) < 2.1, \"The pressure for size 20 should be near 1.5. Use the size that was passed in.\"",
    "solution": "def measure(size):\n    box = Box(n=300, size=size, temperature=2.0)\n    for _ in range(400):\n        box.step(0.05)\n    return box.pressure()\n\nfor size in [10, 14, 20]:\n    P = measure(size)\n    print(size, \"area\", size**2, f\"pressure {P:.2f}\", f\"P x area {P * size**2:.0f}\")"
   },
   {
    "t": "text",
    "md": "*P* × area stays close to 600 while the box quadruples in area.\n\n## Where the spread of speeds comes from\n\nGive every particle the *same* speed and let them collide. In this simplified model, two random particles meet, keep their total momentum and energy, and leave in a random direction."
   },
   {
    "t": "run",
    "id": "spread",
    "code": "import math\nimport matplotlib.pyplot as plt\n\ndef collide(p, q):\n    \"\"\"Elastic collision of equal masses in a random direction.\"\"\"\n    cx, cy = (p.vx + q.vx) / 2, (p.vy + q.vy) / 2\n    half = math.hypot(p.vx - q.vx, p.vy - q.vy) / 2\n    angle = random.uniform(0, 2 * math.pi)\n    dx, dy = half * math.cos(angle), half * math.sin(angle)\n    p.vx, p.vy = cx + dx, cy + dy\n    q.vx, q.vy = cx - dx, cy - dy\n\ngas = []\nfor _ in range(2000):\n    a = random.uniform(0, 2 * math.pi)\n    gas.append(Particle(0, 0, 2 * math.cos(a), 2 * math.sin(a)))    # all at speed 2\n\nbefore = sum(p.energy() for p in gas)\nfor _ in range(10000):\n    collide(*random.sample(gas, 2))\nafter = sum(p.energy() for p in gas)\n\nspeeds = [math.hypot(p.vx, p.vy) for p in gas]\nplt.hist(speeds, bins=30, label=\"2000 particles\")\nplt.axvline(2, color=\"red\", linestyle=\"--\", label=\"where they all started\")\nplt.xlabel(\"Speed\")\nplt.ylabel(\"Number of particles\")\nplt.legend()\nplt.show()\nprint(f\"Total energy before {before:.0f}, after {after:.0f}\")"
   },
   {
    "t": "text",
    "md": "Each particle had only about ten collisions. That is enough to turn one single speed into the full Maxwell-Boltzmann spread, while the total energy does not change. The long tail on the right matters: those few fast particles are the ones with enough energy to react. This is the reason behind the Arrhenius equation in Chapter 6."
   },
   {
    "t": "figure",
    "id": "ch08-spread",
    "no": "8.4",
    "alt": "Speed curves for nitrogen at 298 K and, dashed, at 600 K. The hotter curve is lower, wider and has far more molecules above 1000 metres per second.",
    "caption": "Heating moves the curve to the right and stretches its tail, where the fast few are.",
    "h": 320
   },
   {
    "t": "text",
    "md": "## Real speeds\n\nFor a real gas in three dimensions, the root mean square speed is √(3*RT*/*M*), with *M* in kilograms per mole.\n\nThe formula follows from one idea: at the same temperature, all gases have the same average kinetic energy, ½*mv*^2^. If *m* is small, *v* must be large to make up for it."
   },
   {
    "t": "run",
    "id": "speeds",
    "code": "def rms_speed(molar_mass_g, T=298):\n    return math.sqrt(3 * 8.314 * T / (molar_mass_g / 1000))\n\nfor gas_name, M in [(\"H2\", 2.016), (\"He\", 4.003), (\"N2\", 28.01), (\"O2\", 32.00), (\"CO2\", 44.01)]:\n    print(f\"{gas_name:4} {rms_speed(M):6.0f} m/s\")"
   },
   {
    "t": "figure",
    "id": "ch08-race",
    "no": "8.5",
    "alt": "Five gases at 298 K: hydrogen 1920, helium 1363, nitrogen 515, oxygen 482 and carbon dioxide 411 metres per second.",
    "caption": "A race at 25 °C. The lightest molecules lead.",
    "h": 330
   },
   {
    "t": "number",
    "q": "How many times faster does H~2~ move than O~2~ at the same temperature?",
    "why": "Speed depends on 1/√M, so the ratio is √(32 ÷ 2) = 4. This is Graham's law of diffusion.",
    "answer": 4,
    "tol": 0.05,
    "unit": "times"
   },
   {
    "t": "text",
    "md": "## The answer to the tadka mystery\n\nIn air a molecule travels only about 70 nanometres before it hits another one and changes direction, which happens several thousand million times a second. So its path is a **random walk**: it takes many steps and makes little progress."
   },
   {
    "t": "run",
    "id": "walk",
    "code": "def walk(steps):\n    \"\"\"Distance from the start after a number of unit steps in random directions.\"\"\"\n    x = y = 0\n    for _ in range(steps):\n        a = random.uniform(0, 2 * math.pi)\n        x += math.cos(a)\n        y += math.sin(a)\n    return math.hypot(x, y)\n\nfor steps in [25, 100, 400, 1600]:\n    rms = math.sqrt(sum(walk(steps)**2 for _ in range(100)) / 100)\n    print(f\"{steps:5} steps: about {rms:5.1f} step lengths from the start\")"
   },
   {
    "t": "text",
    "md": "Four times as many steps only take you twice as far. The distance grows with the *square root* of time. On collisions alone, a scent would need days to cross a room. It reaches you in a minute or so because moving air carries it, which is why opening a door or switching on a fan makes such a difference."
   },
   {
    "t": "try",
    "id": "days",
    "md": "Diffusion time is roughly *x*^2^ ÷ 2*D*. Scent molecules in air have *D* near 1 × 10^−5^ m^2^/s. Write `diffusion_time(x)` that returns the time in **hours** to diffuse *x* metres.",
    "starter": "def diffusion_time(x):\n    D = 1e-5     # m^2 per second\n    return 0\n\nfor x in [0.01, 0.1, 1, 5]:\n    print(x, \"m:\", round(diffusion_time(x), 3), \"hours\")",
    "check": "assert abs(diffusion_time(1) - 13.889) < 0.01, \"For 1 m: 1 / (2e-5) = 50000 seconds, which is 13.9 hours.\"\nassert abs(diffusion_time(5) - 347.2) < 0.5, \"For 5 m you should get about 347 hours. Is x squared?\"",
    "solution": "def diffusion_time(x):\n    D = 1e-5     # m^2 per second\n    seconds = x**2 / (2 * D)\n    return seconds / 3600\n\nfor x in [0.01, 0.1, 1, 5]:\n    print(x, \"m:\", round(diffusion_time(x), 3), \"hours\")"
   },
   {
    "t": "text",
    "md": "A centimetre takes about 5 seconds. Five metres of perfectly still air would take two weeks."
   },
   {
    "t": "notebook",
    "md": "**Two gases.** Mix 1000 particles of mass 1, all moving at speed 3 in random directions, with 1000 particles of mass 4 that are standing still. You will need a `collide` that allows for different masses. After 20 000 collisions, compare the average speed and the average kinetic energy of each kind. Which one becomes equal? What does that tell you about the meaning of temperature?",
    "answer": "def collide_masses(p, q):\n    M = p.m + q.m\n    cx, cy = (p.m*p.vx + q.m*q.vx) / M, (p.m*p.vy + q.m*q.vy) / M\n    rel = math.hypot(p.vx - q.vx, p.vy - q.vy)\n    a = random.uniform(0, 2 * math.pi)\n    ux, uy = rel * math.cos(a), rel * math.sin(a)\n    p.vx, p.vy = cx + q.m / M * ux, cy + q.m / M * uy\n    q.vx, q.vy = cx - p.m / M * ux, cy - p.m / M * uy\n\nlight = []\nfor _ in range(1000):\n    a = random.uniform(0, 2 * math.pi)\n    light.append(Particle(0, 0, 3 * math.cos(a), 3 * math.sin(a)))\nheavy = [Particle(0, 0, 0, 0) for _ in range(1000)]\nfor p in light: p.m = 1\nfor p in heavy: p.m = 4\n\neveryone = light + heavy\nfor _ in range(20000):\n    collide_masses(*random.sample(everyone, 2))\n\nfor name, group in [(\"light\", light), (\"heavy\", heavy)]:\n    speed = sum(math.hypot(p.vx, p.vy) for p in group) / len(group)\n    energy = sum(p.m * p.energy() for p in group) / len(group)\n    print(f\"{name}: average speed {speed:.2f}, average energy {energy:.2f}\")\n# The energies become equal and the speeds do not. Temperature measures\n# average kinetic energy, whatever the mass of the particle."
   }
  ],
  "title": "Particles in a box",
  "question": "If gas molecules fly at 500 m/s, why does the smell of tadka take a minute to reach you?",
  "chem": "Kinetic theory, temperature, pressure, Maxwell-Boltzmann distribution, diffusion",
  "python": "Classes, objects, random numbers, histograms",
  "cbse": "Class XI, The Gaseous State (formative); also Class XI Physics, kinetic theory",
  "colour": "#5b4bc4",
  "substance": "iodine vapour violet",
  "time": "110 minutes"
 },
 {
  "n": 9,
  "blocks": [
   {
    "t": "text",
    "md": "Carbon dioxide molecules are more than twice as heavy as water molecules. Heavier molecules usually make substances that boil at higher temperatures. Yet at room temperature CO~2~ is the gas you breathe out and water fills the oceans.\n\nWeight is not what matters here. **Shape** is. CO~2~ is straight and H~2~O is bent, and nearly everything special about water follows from that bend. This chapter lets you hold molecules, turn them, and measure them.\n\n## Turn them over\n\nDrag a molecule to rotate it. Lone pairs, the electron pairs that are not shared, can be switched on to show the space they take up."
   },
   {
    "t": "sim",
    "id": "shapes",
    "md": "Compare CH~4~, NH~3~ and H~2~O with the lone pairs showing. What happens to the bond angle as lone pairs replace bonds?"
   },
   {
    "t": "text",
    "md": "Methane, ammonia and water all have four electron pairs around the central atom. Electron pairs repel, so they spread out towards the corners of a tetrahedron. A lone pair is held by only one nucleus and takes up more room, so it pushes the bonds together: 109.5°, then 107°, then 104.5°. This is **VSEPR** theory."
   },
   {
    "t": "figure",
    "id": "ch09-lone-pairs",
    "no": "9.1",
    "alt": "Methane with four bonds at 109.5°, ammonia with three bonds and one lone pair at 107°, and water with two bonds and two lone pairs at 104.5°. Moli says: lone pairs need more room.",
    "caption": "Four electron pairs each time, but the lone pairs squeeze the bonds together.",
    "h": 350
   },
   {
    "t": "text",
    "md": "The letters stand for valence shell electron pair repulsion, and the name is the whole theory. Pairs in the outer shell repel, so they get as far apart as they can. Two pairs sit on opposite sides, three form a flat triangle, and four point to the corners of a tetrahedron. Balloons tied together at their necks do the same.\n\n## A molecule is a list of points\n\nEvery 3D molecule on a screen is stored as coordinates. Here is water, in ångströms (1 Å = 10^−10^ m), with oxygen at the origin."
   },
   {
    "t": "figure",
    "id": "ch09-coordinates",
    "no": "9.2",
    "alt": "Water on graph axes: oxygen at (0, 0), hydrogens at (0.757, 0.586) and (−0.757, 0.586), angle 104.5°. The bond length from Pythagoras is 0.957 ångström.",
    "caption": "A water molecule as three points.",
    "h": 330
   },
   {
    "t": "run",
    "id": "water",
    "code": "from molview import show_molecule\n\nwater = [\n    (\"O\", [0.000, 0.000, 0.000]),\n    (\"H\", [0.757, 0.586, 0.000]),\n    (\"H\", [-0.757, 0.586, 0.000]),\n]\n\nshow_molecule(water)"
   },
   {
    "t": "note",
    "kind": "python",
    "title": "Libraries",
    "md": "`import` brings in code that someone else has written. `molview` is a small helper that comes with this book. In the chapter notebooks it uses **py3Dmol**, a professional viewer that runs on the same kind of coordinates."
   },
   {
    "t": "text",
    "md": "## Measuring a bond\n\nA bond length is the distance between two points: Pythagoras in three dimensions. `numpy` subtracts the points in one step and `np.linalg.norm` finds the length of the arrow between them."
   },
   {
    "t": "run",
    "id": "length",
    "code": "import numpy as np\n\ndef distance(p, q):\n    \"\"\"Distance in angstroms between two points.\"\"\"\n    return np.linalg.norm(np.array(p) - np.array(q))\n\nO, H1, H2 = [xyz for symbol, xyz in water]\nprint(f\"O-H bond: {distance(O, H1):.3f} angstrom = {distance(O, H1) * 100:.0f} pm\")\nprint(f\"H to H:   {distance(H1, H2):.3f} angstrom\")"
   },
   {
    "t": "text",
    "md": "## Measuring an angle\n\nThe angle between two arrows comes from the dot product, which you meet in Class XII maths: *a* · *b* = |*a*||*b*| cos θ. To get *a* · *b*, multiply the *x* parts, the *y* parts and the *z* parts, and add. Divide by the two lengths and you have cos θ. For water that is (−0.573 + 0.343) ÷ 0.916 = −0.25, and the angle whose cosine is −0.25 is 104.5°."
   },
   {
    "t": "run",
    "id": "angle",
    "code": "def angle(p, centre, q):\n    \"\"\"Angle p-centre-q in degrees.\"\"\"\n    a = np.array(p) - np.array(centre)\n    b = np.array(q) - np.array(centre)\n    cosine = np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b))\n    return np.degrees(np.arccos(cosine))\n\nprint(f\"H-O-H angle: {angle(H1, O, H2):.1f} degrees\")"
   },
   {
    "t": "try",
    "id": "methane",
    "md": "In a perfect tetrahedron the four hydrogens sit at alternate corners of a cube. Measure the H-C-H angle in this methane and store it in `tetrahedral`. Then find the C-H bond length and store it in `ch`.",
    "starter": "C = [0, 0, 0]\nhydrogens = [[0.629, 0.629, 0.629], [-0.629, -0.629, 0.629],\n             [-0.629, 0.629, -0.629], [0.629, -0.629, -0.629]]\n\nshow_molecule([(\"C\", C)] + [(\"H\", h) for h in hydrogens])\n\ntetrahedral = 0\nch = 0\nprint(tetrahedral, ch)",
    "check": "assert abs(tetrahedral - 109.47) < 0.05, \"The angle should be 109.5 degrees: angle(hydrogens[0], C, hydrogens[1]).\"\nassert abs(ch - 1.0895) < 0.002, \"The angle is right. The bond length should be about 1.09: distance(C, hydrogens[0]).\"",
    "solution": "C = [0, 0, 0]\nhydrogens = [[0.629, 0.629, 0.629], [-0.629, -0.629, 0.629],\n             [-0.629, 0.629, -0.629], [0.629, -0.629, -0.629]]\n\nshow_molecule([(\"C\", C)] + [(\"H\", h) for h in hydrogens])\n\ntetrahedral = angle(hydrogens[0], C, hydrogens[1])\nch = distance(C, hydrogens[0])\nprint(round(tetrahedral, 1), round(ch, 2))"
   },
   {
    "t": "text",
    "md": "The famous 109.5° did not come from a table. It came from the geometry of a cube.\n\n## Predicting shapes\n\nVSEPR is a set of rules, so it can be a program. Count the bonded atoms and lone pairs around the central atom, and look the shape up. The key of this dictionary is a pair of numbers."
   },
   {
    "t": "run",
    "id": "vsepr",
    "code": "SHAPES = {\n    (2, 0): (\"linear\", 180),\n    (3, 0): (\"trigonal planar\", 120),\n    (2, 1): (\"bent\", 119),\n    (4, 0): (\"tetrahedral\", 109.5),\n    (3, 1): (\"trigonal pyramidal\", 107),\n    (2, 2): (\"bent\", 104.5),\n    (5, 0): (\"trigonal bipyramidal\", \"90 and 120\"),\n    (6, 0): (\"octahedral\", 90),\n}\n\ndef shape(valence, bonds_used, atoms, charge=0):\n    \"\"\"\n    valence:    outer electrons of the central atom\n    bonds_used: electrons it shares (1 for each H or F, 2 for each =O)\n    atoms:      number of atoms attached\n    \"\"\"\n    lone_pairs = (valence - charge - bonds_used) // 2\n    return (lone_pairs,) + SHAPES[(atoms, lone_pairs)]\n\nexamples = [(\"CO2\", 4, 4, 2), (\"BF3\", 3, 3, 3), (\"SO2\", 6, 4, 2), (\"CH4\", 4, 4, 4),\n            (\"NH3\", 5, 3, 3), (\"H2O\", 6, 2, 2), (\"PCl5\", 5, 5, 5), (\"SF6\", 6, 6, 6)]\nfor name, valence, used, atoms in examples:\n    lone, form, degrees = shape(valence, used, atoms)\n    print(f\"{name:5} lone pairs {lone}   {form}, {degrees}\")"
   },
   {
    "t": "text",
    "md": "Follow CO~2~ and SO~2~ through the function. Both have two oxygens on double bonds. Carbon has 4 outer electrons and uses them all. Sulphur has 6 and keeps 2, so it has a lone pair, and that lone pair bends the molecule."
   },
   {
    "t": "figure",
    "id": "ch09-shapes",
    "no": "9.3",
    "alt": "Five shapes: carbon dioxide linear, boron trifluoride trigonal planar, sulphur dioxide bent with a lone pair, phosphorus pentachloride trigonal bipyramidal and sulphur hexafluoride octahedral.",
    "caption": "Five more shapes from the program.",
    "h": 374
   },
   {
    "t": "quiz",
    "q": "What is the shape of the ammonium ion, NH~4~^+^?",
    "options": [
     {
      "ok": false,
      "text": "Trigonal pyramidal"
     },
     {
      "ok": true,
      "text": "Tetrahedral"
     },
     {
      "ok": false,
      "text": "Square planar"
     },
     {
      "ok": false,
      "text": "Trigonal bipyramidal"
     }
    ],
    "why": "Nitrogen starts with 5 outer electrons and loses 1 for the positive charge. The other 4 all form bonds, so there are four bonds and no lone pairs. Check with `shape(5, 4, 4, charge=1)`."
   },
   {
    "t": "text",
    "md": "## Why water is wet\n\nOxygen pulls shared electrons towards itself more strongly than hydrogen does. Chemists say that it is more **electronegative**. In each O−H bond the oxygen end becomes slightly negative and the hydrogen end slightly positive. Each bond is an arrow, called a **dipole**, and the arrows of a molecule add up."
   },
   {
    "t": "run",
    "id": "dipole",
    "code": "def total_arrow(centre, others):\n    \"\"\"Add unit arrows pointing from the centre to each attached atom.\"\"\"\n    total = np.array([0.0, 0.0, 0.0])\n    for p in others:\n        v = np.array(p) - np.array(centre)\n        total = total + v / np.linalg.norm(v)\n    return np.linalg.norm(total)\n\nprint(f\"CO2 (straight): {abs(total_arrow([0, 0, 0], [[1.16, 0, 0], [-1.16, 0, 0]])):.2f}\")\nprint(f\"H2O (bent):     {total_arrow(O, [H1, H2]):.2f}\")"
   },
   {
    "t": "figure",
    "id": "ch09-dipoles",
    "no": "9.4",
    "alt": "In straight carbon dioxide two equal arrows point opposite ways and cancel. In bent water both arrows point towards oxygen and add up.",
    "caption": "Two polar bonds can cancel or add. The shape decides.",
    "h": 350
   },
   {
    "t": "text",
    "md": "In CO~2~ the two arrows point in opposite directions and cancel, so the molecule has no overall charge separation. In water they add. One end of the molecule is negative and the other is positive, so water molecules cling to each other through **hydrogen bonds**. Pulling them apart takes energy, which is why water boils at 100 °C. Without hydrogen bonds it would boil well below 0 °C, as H~2~S does at −60 °C."
   },
   {
    "t": "figure",
    "id": "ch09-hydrogen-bonds",
    "no": "9.5",
    "alt": "A water molecule joined by dotted hydrogen bonds to four neighbours, with bars for boiling points: water plus 100 °C, hydrogen sulphide minus 60 °C.",
    "caption": "Each water molecule can hold on to four others.",
    "h": 364
   },
   {
    "t": "text",
    "md": "One hydrogen bond is only about a twentieth as strong as the O−H bond inside the molecule. But each molecule takes part in up to four, and together they keep water liquid."
   },
   {
    "t": "try",
    "id": "symmetric",
    "md": "Use `total_arrow` to decide whether BF~3~ is polar. Its three fluorines are 120° apart in a plane. Build their positions with `np.cos` and `np.sin`, then store the total in `bf3`.",
    "starter": "fluorines = []\nfor degrees in [0, 120, 240]:\n    a = np.radians(degrees)\n    # add the point [cos a, sin a, 0] to the list\n\nbf3 = total_arrow([0, 0, 0], fluorines)\nprint(round(bf3, 3))",
    "check": "assert len(fluorines) == 3, \"fluorines should hold three points. Use fluorines.append([np.cos(a), np.sin(a), 0]).\"\nassert abs(bf3) < 1e-6, \"The three arrows should cancel to zero. Check that you used cos for x and sin for y.\"",
    "solution": "fluorines = []\nfor degrees in [0, 120, 240]:\n    a = np.radians(degrees)\n    fluorines.append([np.cos(a), np.sin(a), 0])\n\nbf3 = total_arrow([0, 0, 0], fluorines)\nprint(round(abs(bf3), 3))"
   },
   {
    "t": "text",
    "md": "BF~3~ has three very polar bonds and is still a non-polar molecule. NH~3~ has the same number of bonds, but its lone pair pushes them to one side, so ammonia is polar."
   },
   {
    "t": "number",
    "q": "What is the H−C−C bond angle in ethyne, HC≡CH?",
    "why": "Each carbon has two atoms attached and no lone pairs, so the shape is linear and the angle is 180°.",
    "answer": 180,
    "tol": 0,
    "unit": "°"
   },
   {
    "t": "note",
    "kind": "exam",
    "title": "Exam link",
    "md": "When you explain a shape, name three things: the number of bond pairs, the number of lone pairs, and which repulsion is strongest (lone pair-lone pair > lone pair-bond pair > bond pair-bond pair). Then give the angle."
   },
   {
    "t": "text",
    "md": "## Into the professional tools\n\nIn Jupyter Notebook or Google Colab you can use the library that drug companies use every day. **RDKit** reads a molecule from a short text code called SMILES and works out its 3D shape. This block runs in the chapter notebook, but not in the interactive edition."
   },
   {
    "t": "colab",
    "id": "",
    "code": "!pip install -q rdkit py3Dmol\nfrom rdkit import Chem\nfrom rdkit.Chem import AllChem, Descriptors\nimport py3Dmol\n\nmol = Chem.AddHs(Chem.MolFromSmiles(\"CC(=O)Nc1ccc(O)cc1\"))   # paracetamol\nAllChem.EmbedMolecule(mol, randomSeed=1)\nAllChem.MMFFOptimizeMolecule(mol)\nprint(\"Molar mass:\", round(Descriptors.MolWt(mol), 2))\n\nview = py3Dmol.view(width=420, height=320)\nview.addModel(Chem.MolToMolBlock(mol), \"mol\")\nview.setStyle({\"stick\": {}, \"sphere\": {\"scale\": 0.3}})\nview.zoomTo()\nview.show()"
   },
   {
    "t": "figure",
    "id": "ch09-smiles",
    "no": "9.6",
    "alt": "The SMILES text CC(=O)Nc1ccc(O)cc1 goes into RDKit, which draws the paracetamol molecule.",
    "caption": "From one line of text to a structure.",
    "h": 300
   },
   {
    "t": "text",
    "md": "SMILES has few rules. Letters are atoms, `=` is a double bond, and brackets hold a branch. The two `1`s mark the atoms that join to close a ring, and small letters mean a benzene-type ring. Hydrogens are left out, because RDKit can work out where they belong.\n\nCompare the molar mass with the one from your own Chapter 2 program. They match."
   },
   {
    "t": "notebook",
    "md": "**Build a molecule from geometry.** Calculate coordinates for ammonia, NH~3~, with N−H bonds of 1.01 Å and H−N−H angles of 107°, and view it. Hint: put N at the origin and give the three hydrogens the same height *z*, spaced 120° apart around a circle. For what radius is the angle 107°?",
    "answer": "L, theta = 1.01, np.radians(107)\n# The H...H distance is 2 L sin(theta/2). Three points 120 degrees apart\n# on a circle of radius r are r * sqrt(3) from each other.\nr = 2 * L * np.sin(theta / 2) / np.sqrt(3)\nz = -np.sqrt(L**2 - r**2)\n\nammonia = [(\"N\", [0, 0, 0])]\nfor degrees in [0, 120, 240]:\n    a = np.radians(degrees)\n    ammonia.append((\"H\", [float(r * np.cos(a)), float(r * np.sin(a)), float(z)]))\n\nshow_molecule(ammonia)\nprint(\"Check:\", round(float(angle(ammonia[1][1], [0, 0, 0], ammonia[2][1])), 1))"
   }
  ],
  "title": "Seeing molecules",
  "question": "Water and carbon dioxide both have three atoms. Why is one a liquid and the other a gas?",
  "chem": "VSEPR shapes, bond lengths and angles, polarity, hydrogen bonding",
  "python": "Vectors with numpy, importing libraries, 3D views",
  "cbse": "Class XI, Unit 4 (Chemical Bonding and Molecular Structure)",
  "colour": "#1d8a4e",
  "substance": "nickel sulphate green",
  "time": "90 minutes"
 },
 {
  "n": 10,
  "blocks": [
   {
    "t": "text",
    "md": "You have written a formula parser, an equation balancer, a yield calculator, gas laws, reaction rates, titration curves, a working gas, and a molecule viewer. Each solves one kind of problem. A laboratory is what you get when they work together.\n\nIn this chapter you will turn your functions into an app that someone else can use without seeing any code. Then you will plan your own investigation.\n\n## A function becomes an app\n\nThe book's `labapp` module puts sliders on any function. You give it a title, a dictionary of sliders (lowest, highest and starting value) and the function to run whenever a slider moves."
   },
   {
    "t": "run",
    "id": "gasapp",
    "code": "import math\nimport matplotlib.pyplot as plt\nfrom labapp import app\n\ndef gas_lab(moles, celsius):\n    T = celsius + 273.15\n    V = [v / 2 for v in range(4, 101)]\n    plt.plot(V, [moles * 8.314 * T / v for v in V])\n    plt.ylim(0, 1500)\n    plt.xlabel(\"Volume (L)\")\n    plt.ylabel(\"Pressure (kPa)\")\n    plt.title(f\"{moles} mol at {celsius} C\")\n    plt.show()\n    print(f\"In a 10 L bottle: {moles * 8.314 * T / 10:.0f} kPa\")\n\napp(\"Gas lab\", {\"moles\": (0.5, 3.0, 1.0), \"celsius\": (-100, 300, 25)}, gas_lab)"
   },
   {
    "t": "figure",
    "id": "ch10-app",
    "no": "10.1",
    "alt": "Sliders for moles and celsius feed the function gas_lab, which draws a graph and prints an answer.",
    "caption": "What happens each time a slider moves.",
    "h": 280
   },
   {
    "t": "text",
    "md": "Move the sliders. Every movement runs your Python function again. The names in the dictionary must match the inputs of the function, because that is how `app` knows which value goes where.\n\n## An app that answers a question\n\nA good app answers something people really want to know. This one asks: a patient takes a tablet every few hours. Does the medicine stay at a useful level without becoming harmful? The body removes most medicines by first-order kinetics, as in Chapter 6."
   },
   {
    "t": "figure",
    "id": "ch10-dose",
    "no": "10.2",
    "alt": "The amount of medicine in the body rises with each tablet at 0, 6, 12 and 18 hours and falls in between, against lines marked too much and too little. Tara asks whether every 6 hours is enough.",
    "caption": "500 mg every six hours, with a half-life of 2.5 hours.",
    "h": 330
   },
   {
    "t": "run",
    "id": "dose",
    "code": "def dose_lab(dose_mg, hours_between, half_life_h):\n    k = 0.693 / half_life_h\n    dt, amount = 0.1, 0.0\n    times, amounts = [], []\n    steps = int(48 / dt)\n    gap = round(hours_between / dt)\n    for i in range(steps):\n        if i % gap == 0:\n            amount += dose_mg                 # swallow a tablet\n        amount -= k * amount * dt             # first-order removal\n        times.append(i * dt)\n        amounts.append(amount)\n    plt.plot(times, amounts)\n    plt.axhline(1000, color=\"red\", linestyle=\"--\", label=\"too much\")\n    plt.axhline(300, color=\"green\", linestyle=\":\", label=\"enough to work\")\n    plt.xlabel(\"Time (h)\")\n    plt.ylabel(\"In the body (mg)\")\n    plt.legend()\n    plt.show()\n    print(f\"Highest level: {max(amounts):.0f} mg\")\n    print(f\"Lowest on day 2: {min(amounts[240:]):.0f} mg\")\n\napp(\"Tablet lab\", {\"dose_mg\": (100, 1000, 500), \"hours_between\": (2, 12, 6),\n                   \"half_life_h\": (1.0, 8.0, 2.5)}, dose_lab)"
   },
   {
    "t": "text",
    "md": "The program is the small-steps method from Chapter 6 with one addition: `i % gap == 0` is true once in every `gap` steps, and that is when a tablet is swallowed. (`%` gives the remainder after division.) At first each dose adds more than the body removes. As the level rises, removal speeds up, until the two match and the pattern repeats."
   },
   {
    "t": "note",
    "kind": "warning",
    "title": "A model, not medical advice",
    "md": "The limits of 300 mg and 1000 mg are invented for this exercise. Real doses depend on the medicine, body weight and health. Follow a doctor or the label, never a simulation."
   },
   {
    "t": "quiz",
    "q": "In the tablet lab you keep the dose the same and make the half-life longer. What happens to the highest level over two days?",
    "options": [
     {
      "ok": false,
      "text": "It falls, because the medicine lasts longer"
     },
     {
      "ok": false,
      "text": "It stays the same, because the dose is the same"
     },
     {
      "ok": true,
      "text": "It rises, because each dose arrives before the last has gone"
     },
     {
      "ok": false,
      "text": "It becomes zero"
     }
    ],
    "why": "Slow removal lets the medicine build up. This is why people with kidney disease are often given smaller or less frequent doses."
   },
   {
    "t": "text",
    "md": "## Test it before you trust it\n\nAn app that gives wrong answers confidently is worse than no app. Before you share one, check it against cases where you already know the answer. In Python `assert` does this: it stays silent when something is true and stops the program when it is not."
   },
   {
    "t": "run",
    "id": "tests",
    "code": "def dilution(c1, v1, c2):\n    \"\"\"Volume to make up to, so that c1 v1 = c2 v2.\"\"\"\n    return c1 * v1 / c2\n\nassert dilution(1.0, 10, 0.1) == 100          # ten times weaker, ten times the volume\nassert dilution(2.0, 50, 2.0) == 50           # no change, no change\nassert dilution(12, 0, 1) == 0                # nothing in, nothing out\nprint(\"All tests passed\")"
   },
   {
    "t": "text",
    "md": "Good tests include an ordinary case, a case where nothing should change, and an extreme one. The **Check** buttons in this book work the same way.\n\nDilution adds water but no solute, so the moles before and after are equal. Moles are concentration times volume, which gives *c*~1~*V*~1~ = *c*~2~*V*~2~."
   },
   {
    "t": "figure",
    "id": "ch10-dilution",
    "no": "10.3",
    "alt": "12.5 mL of 2.0 M stock is moved by pipette into a flask and made up to 250 mL with water. 2.0 times 12.5 equals 0.10 times 250.",
    "caption": "Diluting a stock solution. The moles stay the same.",
    "h": 300
   },
   {
    "t": "try",
    "id": "dilute",
    "md": "Turn `dilution` into an app. Write `dilution_lab(stock, target, ml)` that prints how much stock solution and how much water to mix for `ml` millilitres at the target concentration, and that prints a warning if the target is stronger than the stock. It must also **return** the volume of stock in mL, or `None` when it is impossible.",
    "starter": "def dilution_lab(stock, target, ml):\n    if target > stock:\n        print(\"Impossible: you cannot dilute to a stronger solution\")\n        return None\n    # c1 v1 = c2 v2\n    return 0\n\napp(\"Dilution lab\", {\"stock\": (0.5, 12.0, 2.0), \"target\": (0.05, 2.0, 0.1),\n                     \"ml\": (50, 1000, 250)}, dilution_lab)",
    "check": "assert dilution_lab(2.0, 0.1, 250) is not None, \"This should be possible, so return a number.\"\nassert abs(dilution_lab(2.0, 0.1, 250) - 12.5) < 1e-9, \"250 mL of 0.1 M from 2 M stock needs 12.5 mL: target * ml / stock.\"\nassert abs(dilution_lab(12.0, 1.0, 600) - 50) < 1e-9, \"600 mL of 1 M from 12 M stock needs 50 mL.\"\nassert dilution_lab(0.5, 1.0, 100) is None, \"When the target is stronger than the stock, return None.\"",
    "solution": "def dilution_lab(stock, target, ml):\n    if target > stock:\n        print(\"Impossible: you cannot dilute to a stronger solution\")\n        return None\n    v = target * ml / stock\n    print(f\"Measure {v:.1f} mL of stock solution\")\n    print(f\"Add water to make {ml} mL in total\")\n    print(\"If the stock is an acid, add the acid to water, never water to acid\")\n    return v\n\napp(\"Dilution lab\", {\"stock\": (0.5, 12.0, 2.0), \"target\": (0.05, 2.0, 0.1),\n                     \"ml\": (50, 1000, 250)}, dilution_lab)"
   },
   {
    "t": "text",
    "md": "## Combine your tools\n\nHere the balancer from Chapter 3 and the yield solver from Chapter 4 work as one. It is short, because the hard parts are already inside functions. Change the reaction on the last line to one from your textbook."
   },
   {
    "t": "run",
    "id": "combine",
    "code": "import re\nfrom fractions import Fraction\nfrom itertools import product as every_combination\n\nMASS = {\"H\": 1.008, \"C\": 12.011, \"N\": 14.007, \"O\": 15.999, \"Na\": 22.990, \"Mg\": 24.305,\n        \"Al\": 26.982, \"S\": 32.06, \"Cl\": 35.45, \"K\": 39.098, \"Ca\": 40.078, \"Fe\": 55.845}\n\ndef count_atoms(formula):\n    counts = {}\n    for symbol, digits in re.findall(r\"([A-Z][a-z]*)(\\d*)\", formula):\n        counts[symbol] = counts.get(symbol, 0) + int(digits or 1)\n    return counts\n\ndef molar_mass(formula):\n    return sum(MASS[s] * n for s, n in count_atoms(formula).items())\n\ndef balance(left, right, limit=8):\n    \"\"\"Small whole-number search. Swap in your Chapter 3 solver for harder equations.\"\"\"\n    names = left + right\n    signs = [1] * len(left) + [-1] * len(right)\n    atoms = [count_atoms(f) for f in names]\n    symbols = set(s for a in atoms for s in a)\n    for ks in every_combination(range(1, limit + 1), repeat=len(names)):\n        if all(sum(k * sg * a.get(s, 0) for k, sg, a in zip(ks, signs, atoms)) == 0 for s in symbols):\n            return ks\n\ndef plan(left, right, grams):\n    \"\"\"From grams of each reactant to grams of each product.\"\"\"\n    ks = balance(left, right)\n    need = dict(zip(left, ks))\n    make = dict(zip(right, ks[len(left):]))\n    rounds = {f: grams[f] / molar_mass(f) / need[f] for f in left}\n    limiting = min(rounds, key=rounds.get)\n    print(\"Balanced:\", \" + \".join(f\"{need[f]} {f}\" for f in left), \"->\",\n          \" + \".join(f\"{make[f]} {f}\" for f in right))\n    print(\"Limiting reagent:\", limiting)\n    for f in right:\n        print(f\"  {f}: {rounds[limiting] * make[f] * molar_mass(f):.1f} g\")\n\nplan([\"Fe2O3\", \"Al\"], [\"Fe\", \"Al2O3\"], {\"Fe2O3\": 1000, \"Al\": 300})"
   },
   {
    "t": "text",
    "md": "## Your investigation\n\nCBSE sets aside about 10 periods for an investigatory project. Choose a question that has a measurable answer, and that a model and an experiment can both approach. These are starting points:\n\n| Question | Model it with | Measure it with |\n|---|---|---|\n| Which antacid tablet neutralises the most acid for one rupee? | Chapters 4 and 7 | A back titration |\n| How does temperature change the rate of a reaction? | Chapter 6 | Sodium thiosulphate and dilute HCl, timing the cloudy cross |\n| Do different brands of vinegar match their labels? | Chapter 7 | A titration with standard NaOH |\n| How fast does a drop of ink spread in hot and cold water? | Chapter 8 | A ruler, a phone camera and a stopwatch |\n| How much vitamin C do fruit juices lose after a day in the open? | Chapter 6 | An iodine titration |"
   },
   {
    "t": "note",
    "kind": "note",
    "title": "Before you start measuring",
    "md": "Do practical work with your teacher present, wear eye protection, and agree the plan first. If your school has no laboratory, the model alone can be the project: change one input at a time, and explain what you find."
   },
   {
    "t": "figure",
    "id": "ch10-project",
    "no": "10.4",
    "alt": "Five boxes in a row: question, model, predict, measure, compare. An arrow leads from compare back to model.",
    "caption": "An investigation is a loop. Each comparison improves the model.",
    "h": 290
   },
   {
    "t": "text",
    "md": "A strong report has five parts: the question, the model and its assumptions, the prediction, the measurement, and an honest account of where the two disagree. The disagreement is usually the most interesting part, because it shows what your model left out."
   },
   {
    "t": "number",
    "q": "How many millilitres of 2.0 M HCl do you need to make 250 mL of 0.10 M HCl?",
    "why": "2.0 × V = 0.10 × 250, so V = 12.5 mL. Add it to water, then make up to 250 mL.",
    "answer": 12.5,
    "tol": 0.05,
    "unit": "mL"
   },
   {
    "t": "notebook",
    "md": "**Your project plan.** Write down: 1. your question in one sentence, 2. what you will change and what you will measure, 3. which functions from this book you will use, 4. what you predict and why, 5. one thing that your model ignores."
   },
   {
    "t": "note",
    "kind": "note",
    "title": "You finished",
    "md": "Ten chapters ago an atom was four variables. You now have a set of tools that you wrote, tested and understand. Save your notebooks, put them on GitHub or in your project file, and show somebody. The best way to find out what you know is to explain it."
   }
  ],
  "title": "Build your virtual lab",
  "question": "What will you make with everything you know?",
  "chem": "Bringing the toolkit together in one investigation",
  "python": "Combining functions, building an app, testing, planning a project",
  "cbse": "Class XI and XII project work (10 periods, 4 marks in the practical exam)",
  "colour": "#30343f",
  "substance": "graphite",
  "time": "3 to 5 hours"
 }
];
