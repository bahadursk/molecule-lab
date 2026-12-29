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
    "md": "## Your first program\n\nA **program** is a list of instructions, like the procedure for an experiment. **Python** is the language you write them in. The computer follows the instructions from top to bottom, one line at a time. Press **Run** to try one."
   },
   {
    "t": "run",
    "id": "first",
    "code": "print(\"Hello, chemistry!\")\nprint(11 + 12)"
   },
   {
    "t": "text",
    "md": "**In plain words.** `print` means \"show this on the screen\". Words go inside quotation marks. A sum needs no quotation marks, so Python works it out and shows 23."
   },
   {
    "t": "note",
    "kind": "python",
    "title": "Nothing you type can break the computer",
    "md": "Mistakes are normal, even for people who code every day. If you see an error message, read its last line and check three things: the spelling, the closing bracket and the quotation marks. Then run it again. Copying a program and changing one number is a very good way to learn."
   },
   {
    "t": "text",
    "md": "## An atom in four lines\n\nA **variable** is a name for a value. The name goes on the left of the `=` sign and the value goes on the right."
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
    "md": "**In plain words.** The first four lines store facts. The next two lines calculate. The last two show the answers. The **mass number** counts protons and neutrons only, because an electron is nearly two thousand times lighter than either. The **charge** is protons minus electrons, because each proton carries +1 and each electron −1.\n\nSodium loses one electron easily. Change the fourth line to `electrons = 10` and run it again. The charge becomes 1, which is the Na^+^ ion in table salt. You changed one fact and Python worked out the consequence."
   },
   {
    "t": "try",
    "id": "ion",
    "md": "Now describe an aluminium ion, Al^3+^. It has 13 protons and 14 neutrons, and it has lost three electrons. Change **one number** in this program.",
    "starter": "protons = 13\nneutrons = 14\nelectrons = 13\n\nmass_number = protons + neutrons\ncharge = protons - electrons\nprint(\"Mass number\", mass_number, \"and charge\", charge)",
    "check": "assert protons == 13, \"Aluminium always has 13 protons. Change the electrons instead.\"\nassert charge == 3, \"The charge should be 3. An atom with 13 electrons that loses three has how many left?\"\nassert mass_number == 27, \"The mass number should stay 27. Only the electrons change.\"",
    "solution": "protons = 13\nneutrons = 14\nelectrons = 10\n\nmass_number = protons + neutrons\ncharge = protons - electrons\nprint(\"Mass number\", mass_number, \"and charge\", charge)"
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
    "md": "## Filling shells with a loop\n\nFor the first 20 elements the shells fill in the order 2, 8, 8, 2. A **list** holds several values in order, inside square brackets. A **for loop** goes through a list and repeats the same steps for each item."
   },
   {
    "t": "run",
    "id": "shells",
    "code": "electrons = 11\n\nfor room in [2, 8, 8, 2]:\n    placed = min(electrons, room)\n    print(\"This shell gets\", placed)\n    electrons = electrons - placed"
   },
   {
    "t": "text",
    "md": "**In plain words.** `room` is the space in the shell: first 2, then 8, then 8, then 2. `min` picks the smaller of two numbers, so a shell never gets more electrons than it has room for. The last line takes away the electrons that have found a place. The lines that belong to the loop are pushed in by four spaces.\n\nFollow it for sodium. The first shell takes 2 and leaves 9. The second takes 8 and leaves 1. The third has room for 8, but only 1 is left. The fourth gets 0, so it is empty."
   },
   {
    "t": "quiz",
    "q": "You change the first line to `electrons = 17`. What do the four lines of output say?",
    "options": [
     {
      "ok": false,
      "text": "2, 8, 8, 0"
     },
     {
      "ok": true,
      "text": "2, 8, 7, 0"
     },
     {
      "ok": false,
      "text": "2, 15, 0, 0"
     },
     {
      "ok": false,
      "text": "8, 8, 1, 0"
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
    "md": "## Seeing the trend\n\nA list of numbers hides a pattern that a graph shows at once. Here are the atomic radii of two periods in picometres (1 pm = 10^−12^ m), using metallic radii for metals and covalent radii for non-metals, as NCERT does. Before you run this program, predict: will the radius go up or down from Li to F? What will happen at Na?"
   },
   {
    "t": "run",
    "id": "trend",
    "code": "import matplotlib.pyplot as plt\n\n# Li  Be  B   C   N   O   F   Na  Mg  Al  Si  P   S   Cl\nnumber = [3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 17]\nradius = [152, 111, 88, 77, 74, 66, 64, 186, 160, 143, 117, 110, 104, 99]\n\nplt.plot(number, radius, \"o-\")\nplt.xlabel(\"Atomic number\")\nplt.ylabel(\"Atomic radius (pm)\")\nplt.show()"
   },
   {
    "t": "text",
    "md": "**In plain words.** The first line fetches a drawing tool and gives it the short name `plt`. You will copy that line whenever you want a graph. `plt.plot` takes the list for the bottom axis first, then the list for the side axis. `\"o-\"` asks for dots joined by a line. Anything after a `#` is a note for people, and Python skips it.\n\nAcross a period each new electron joins the *same* shell while the nucleus gains a proton, so the pull gets stronger and the atom shrinks. At sodium a new shell opens, further out and shielded from the nucleus by the full shells inside it, so the atom is suddenly much larger. For the same reason atoms grow as you go down a group. That saw-tooth is the periodic law in one picture."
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
    "md": "## Predict germanium\n\nProperties change smoothly along a row and down a column, so an unknown element should lie between its neighbours. Mendeleev's method was to average them. Above and below germanium are silicon (28.1) and tin (118.7). On its left and right are gallium (69.7) and arsenic (74.9)."
   },
   {
    "t": "try",
    "id": "ge",
    "md": "Finish the third line so that `prediction` is the average of the four masses.",
    "starter": "neighbours = [28.1, 118.7, 69.7, 74.9]\ntotal = sum(neighbours)\nprediction = 0\n\nprint(\"Predicted mass of germanium:\", round(prediction, 2))",
    "check": "assert abs(total - 291.4) < 0.01, \"Leave the first two lines as they were. The total should be 291.4.\"\nassert prediction != 0, \"To find an average, divide the total by how many numbers there are.\"\nassert abs(prediction - 72.85) < 0.01, \"There are four neighbours, so write prediction = total / 4.\"",
    "solution": "neighbours = [28.1, 118.7, 69.7, 74.9]\ntotal = sum(neighbours)\nprediction = total / 4\n\nprint(\"Predicted mass of germanium:\", round(prediction, 2))"
   },
   {
    "t": "text",
    "md": "`sum` adds up a list, and `round(…, 2)` keeps two decimal places. The prediction is 72.85 and the measured value is 72.63. An average of four numbers came within half a per cent of an element that was still hidden in a rock."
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
    "t": "notebook",
    "md": "**Go past calcium.** Real electrons fill subshells in the order 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p, with room for 2, 2, 6, 2, 6, 2, 10 and 6. Copy the shell program and change only its list. Test it on iron (26). Then try chromium (24) and look up the real answer. Why does the simple rule fail there?",
    "answer": "electrons = 26\n\nfor room in [2, 2, 6, 2, 6, 2, 10, 6]:\n    placed = min(electrons, room)\n    print(\"This subshell gets\", placed)\n    electrons = electrons - placed\n\n# Iron is 1s2 2s2 2p6 3s2 3p6 4s2 3d6.\n# Real chromium ends in 3d5 4s1, not 3d4 4s2, because a half-full\n# 3d subshell is slightly more stable."
   }
  ],
  "title": "Atoms as data",
  "question": "How did Mendeleev describe an element nobody had found?",
  "chem": "Atomic number, mass, shells, periodic trends",
  "python": "Printing, variables, lists, for loops, a first graph",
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
    "md": "A common paracetamol tablet contains 500 mg of the drug, C~8~H~9~NO~2~. You cannot count the molecules, but you can weigh them. A mole is the bridge between the two: weigh out one molar mass of any substance and you have 6.022 × 10^23^ of its particles.\n\nSo the question becomes: what is the molar mass of C~8~H~9~NO~2~? By hand you read the formula, look up each atom, multiply and add. In this chapter Python does the arithmetic and you do the chemistry."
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
    "md": "## From atoms to grams\n\nA **mole** is a counting word, like a dozen, but for things as small as atoms. A dozen is 12 and a mole is 6.022 × 10^23^. That odd number was chosen so that one atom's mass in atomic mass units equals one mole's mass in grams. A water molecule has a mass of 18.02 u, so a mole of water weighs 18.02 g, less than four teaspoons.\n\nGive each atomic mass a name, and a molar mass is one line that looks just like the formula."
   },
   {
    "t": "run",
    "id": "simple",
    "code": "H = 1.008\nC = 12.011\nN = 14.007\nO = 15.999\n\nwater = 2*H + O\nparacetamol = 8*C + 9*H + N + 2*O\n\nprint(\"Water:\", round(water, 2), \"g/mol\")\nprint(\"Paracetamol:\", round(paracetamol, 2), \"g/mol\")"
   },
   {
    "t": "text",
    "md": "**In plain words.** `*` means multiply. H~2~O has two hydrogens and one oxygen, so its mass is `2*H + O`. `round(water, 2)` keeps two decimal places."
   },
   {
    "t": "quiz",
    "q": "Which line gives the molar mass of ethanoic acid, CH~3~COOH?",
    "options": [
     {
      "ok": false,
      "text": "`C + 3*H + C + O`"
     },
     {
      "ok": false,
      "text": "`2*C + 3*H + 2*O`"
     },
     {
      "ok": true,
      "text": "`2*C + 4*H + 2*O`"
     },
     {
      "ok": false,
      "text": "`C + 4*H + O`"
     }
    ],
    "why": "Count every atom in the formula, wherever it stands. Carbon appears twice, oxygen twice, and hydrogen 3 + 1 = 4 times."
   },
   {
    "t": "text",
    "md": "## Counting the uncountable\n\nYou now have everything you need for the tablet."
   },
   {
    "t": "figure",
    "id": "ch02-bridge",
    "no": "2.2",
    "alt": "Three boxes, grams, moles and particles, joined by arrows. Divide by molar mass to go from grams to moles, multiply by 6.022 times 10 to the 23 to go from moles to particles, and reverse each step to come back.",
    "caption": "Moles stand in the middle, so every conversion passes through them.",
    "h": 280
   },
   {
    "t": "run",
    "id": "tablet",
    "code": "grams = 0.500\nmoles = grams / paracetamol\nmolecules = moles * 6.022e23\n\nprint(\"Moles:\", round(moles, 5))\nprint(\"Molecules:\", molecules)"
   },
   {
    "t": "text",
    "md": "**In plain words.** Divide grams by the molar mass to get moles, then multiply by the Avogadro constant to get molecules. Python writes 6.022 × 10^23^ as `6.022e23`. In the answer, `e+21` means \"times 10^21^\".\n\nOne tablet holds about 2 × 10^21^ molecules. Shared among everyone alive, each person would receive more than two hundred billion."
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
    "md": "## Brackets in a formula\n\nIn Ca(OH)~2~ the 2 belongs to everything inside the bracket: one calcium, two oxygens and two hydrogens. Python's own brackets do the same job."
   },
   {
    "t": "run",
    "id": "brackets",
    "code": "Ca = 40.078\nS = 32.06\n\ncalcium_hydroxide = Ca + 2*(O + H)\nammonium_sulphate = 2*(N + 4*H) + S + 4*O\n\nprint(\"Ca(OH)2:\", round(calcium_hydroxide, 2))\nprint(\"(NH4)2SO4:\", round(ammonium_sulphate, 2))"
   },
   {
    "t": "try",
    "id": "hydrate",
    "md": "Blue copper sulphate is CuSO~4~·5H~2~O. The dot means \"plus\": five water molecules sit in the crystal beside each CuSO~4~. Finish the last calculation.",
    "starter": "Cu = 63.546\ncopper_sulphate = Cu + S + 4*O\nblue_crystal = copper_sulphate\n\nprint(\"Blue crystals:\", round(blue_crystal, 2), \"g/mol\")",
    "check": "assert abs(copper_sulphate - 159.60) < 0.1, \"Leave copper_sulphate as it was, 159.60 g/mol.\"\nassert abs(blue_crystal - 249.68) < 0.1, \"blue_crystal should be about 249.68. Add 5*water to copper_sulphate.\"",
    "solution": "Cu = 63.546\ncopper_sulphate = Cu + S + 4*O\nblue_crystal = copper_sulphate + 5*water\n\nprint(\"Blue crystals:\", round(blue_crystal, 2), \"g/mol\")"
   },
   {
    "t": "text",
    "md": "## Percentage composition\n\nFarmers buy nitrogen, not urea. Which fertiliser gives more nitrogen per kilogram: urea, CO(NH~2~)~2~, or ammonium nitrate, NH~4~NO~3~? Percentage composition asks what share of the mass belongs to one element. One mole of urea weighs 60.06 g, and its two nitrogen atoms account for 2 × 14.007 = 28.01 g of that. The share is 28.01 ÷ 60.06 × 100 = 46.6 %."
   },
   {
    "t": "try",
    "id": "percent",
    "md": "The program works for urea. Finish the last calculation for ammonium nitrate, NH~4~NO~3~.",
    "starter": "urea = C + O + 2*(N + 2*H)\nurea_percent = 2*N / urea * 100\nprint(\"Urea:\", round(urea_percent, 1), \"% nitrogen\")\n\nnitrate = 2*N + 4*H + 3*O\nnitrate_percent = 0\nprint(\"Ammonium nitrate:\", round(nitrate_percent, 1), \"% nitrogen\")",
    "check": "assert abs(urea_percent - 46.65) < 0.05, \"Leave the urea lines as they were.\"\nassert abs(nitrate_percent - 35.0) < 0.05, \"It should be about 35.0. Ammonium nitrate also has two nitrogens: copy the urea line and change the name.\"",
    "solution": "urea = C + O + 2*(N + 2*H)\nurea_percent = 2*N / urea * 100\nprint(\"Urea:\", round(urea_percent, 1), \"% nitrogen\")\n\nnitrate = 2*N + 4*H + 3*O\nnitrate_percent = 2*N / nitrate * 100\nprint(\"Ammonium nitrate:\", round(nitrate_percent, 1), \"% nitrogen\")"
   },
   {
    "t": "text",
    "md": "Urea wins with 46.6 % against 35.0 %. Look at a bag of urea in India and you will see \"46% N\" printed on it."
   },
   {
    "t": "figure",
    "id": "ch02-fertiliser",
    "no": "2.3",
    "alt": "Structures of urea and of the ammonium and nitrate ions, with bars showing 47 percent and 35 percent nitrogen by mass.",
    "caption": "Each contains two nitrogen atoms, but urea carries less extra mass with them.",
    "h": 330
   },
   {
    "t": "text",
    "md": "## Let a loop do the adding\n\nFor many elements it is tidier to keep the masses together. A **dictionary** stores values under names, as a real dictionary stores meanings under words. Curly brackets hold it, and `mass[\"C\"]` looks up carbon."
   },
   {
    "t": "run",
    "id": "dictionary",
    "code": "mass = {\"H\": 1.008, \"C\": 12.011, \"N\": 14.007, \"O\": 15.999}\natoms = {\"C\": 8, \"H\": 9, \"N\": 1, \"O\": 2}\n\ntotal = 0\nfor element in atoms:\n    total = total + atoms[element] * mass[element]\n    print(\"After\", element, \"the total is\", round(total, 2))"
   },
   {
    "t": "text",
    "md": "**In plain words.** `mass` is your data table and `atoms` is the formula of paracetamol. The loop visits C, H, N and O in turn. Each time it multiplies \"how many\" by \"how heavy\" and adds the result to `total`, exactly as you would on paper. For another compound, change only the `atoms` line.\n\n## How a computer reads a formula\n\nTo Python, `\"H2SO4\"` is just five characters in a row. Each has a position, counted from 0, so `formula[0]` is the first."
   },
   {
    "t": "run",
    "id": "chars",
    "code": "formula = \"H2SO4\"\n\nprint(\"First character:\", formula[0])\nfor character in formula:\n    print(character)"
   },
   {
    "t": "figure",
    "id": "ch02-string",
    "no": "2.4",
    "alt": "The characters H, 2, S, O and 4 in boxes numbered 0 to 4, beside a cobalt atom labelled Co and a carbon monoxide molecule labelled CO.",
    "caption": "Left: H~2~SO~4~ as Python sees it. Right: why one lowercase letter matters.",
    "h": 300
   },
   {
    "t": "text",
    "md": "Chemists follow a rule that a computer can follow too: **a capital letter starts an element, a small letter continues it, and a digit says how many**. A program that uses the rule is called a **parser**. You do not have to write one. Type a formula and watch one work."
   },
   {
    "t": "sim",
    "id": "parser",
    "md": "Try Ca(OH)2. What happens to the counts inside the bracket when the parser reaches the 2?"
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
    "t": "note",
    "kind": "exam",
    "title": "Exam link",
    "md": "Empirical formula questions run percentage composition backwards. Divide each percentage by the atomic mass, then divide every result by the smallest. If you get 1.5, multiply everything by 2. The Lab Notebook asks you to try it."
   },
   {
    "t": "notebook",
    "md": "**Work backwards.** A compound is 40.0 % carbon, 6.7 % hydrogen and 53.3 % oxygen by mass. Find its empirical formula with a short program. Its molar mass is 180 g/mol: what is the molecular formula, and what might the substance be?",
    "answer": "carbon = 40.0 / 12.011\nhydrogen = 6.7 / 1.008\noxygen = 53.3 / 15.999\nsmallest = min(carbon, hydrogen, oxygen)\n\nprint(\"C\", round(carbon / smallest, 1))\nprint(\"H\", round(hydrogen / smallest, 1))\nprint(\"O\", round(oxygen / smallest, 1))\n\nunit = 12.011 + 2*1.008 + 15.999\nprint(\"CH2O units in the molecule:\", round(180 / unit))\n# CH2O, six times over, is C6H12O6. Glucose and fructose both fit."
   }
  ],
  "title": "The molar mass machine",
  "question": "How many molecules are in one paracetamol tablet?",
  "chem": "Chemical formulas, moles, Avogadro constant, percentage composition",
  "python": "Naming values, rounding, dictionaries",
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
    "md": "You probably fixed carbon first, then hydrogen, then oxygen. That is a good human strategy. A computer has a different strength: it can try every possibility without getting bored.\n\n## Checking an equation\n\nIs CH~4~ + 2 O~2~ → CO~2~ + 2 H~2~O balanced? Count each element on both sides and ask Python whether the two counts are equal."
   },
   {
    "t": "run",
    "id": "check",
    "code": "carbon_left = 1\ncarbon_right = 1\nprint(\"Carbon:\", carbon_left == carbon_right)\n\nhydrogen_left = 4\nhydrogen_right = 2 * 2\nprint(\"Hydrogen:\", hydrogen_left == hydrogen_right)\n\noxygen_left = 2 * 2\noxygen_right = 2 + 2 * 1\nprint(\"Oxygen:\", oxygen_left == oxygen_right)"
   },
   {
    "t": "text",
    "md": "**In plain words.** One `=` stores a value. Two of them, `==`, ask a question: \"are these equal?\" Python answers `True` or `False`. For the oxygen on the right, count 2 atoms in CO~2~ and 1 in each of the two waters."
   },
   {
    "t": "try",
    "id": "rust",
    "md": "Iron rusts: Fe + O~2~ → Fe~2~O~3~. Change the first three numbers until both lines say `True`.",
    "starter": "iron = 1\noxygen = 1\nrust = 1\n\nprint(\"Iron:\", iron == 2 * rust)\nprint(\"Oxygen:\", 2 * oxygen == 3 * rust)",
    "check": "assert iron == 2 * rust, \"Iron does not match yet. Each Fe2O3 needs two Fe atoms.\"\nassert 2 * oxygen == 3 * rust, \"Oxygen does not match yet. Try rust = 2, so that the oxygen atoms come to 6.\"\nassert (iron, oxygen, rust) == (4, 3, 2), \"Both sides match, but use the smallest whole numbers.\"",
    "solution": "iron = 4\noxygen = 3\nrust = 2\n\nprint(\"Iron:\", iron == 2 * rust)\nprint(\"Oxygen:\", 2 * oxygen == 3 * rust)"
   },
   {
    "t": "text",
    "md": "## Let the computer search\n\nNow balance propane: C~3~H~8~ + *b* O~2~ → *c* CO~2~ + *d* H~2~O. We need *b*, *c* and *d*. Python can try every number from 1 to 10 for each. That takes one loop for each letter, with one loop inside another."
   },
   {
    "t": "run",
    "id": "search",
    "code": "for b in range(1, 11):\n    for c in range(1, 11):\n        for d in range(1, 11):\n            if 3 == c and 8 == 2*d and 2*b == 2*c + d:\n                print(\"b =\", b, \" c =\", c, \" d =\", d)"
   },
   {
    "t": "text",
    "md": "**In plain words.** `range(1, 11)` counts 1, 2, 3 up to 10. It stops just before the last number. The line with `if` checks carbon, then hydrogen, then oxygen, and `and` means that all three must be true. Only then does Python print. The loops turn like the wheels of a number lock: `d` runs through all its values before `c` moves on by one.\n\nPython tried 10 × 10 × 10 = 1000 combinations and found one that fits: C~3~H~8~ + 5 O~2~ → 3 CO~2~ + 4 H~2~O. Trying everything is called **brute force**.\n\nOne propane needs five oxygens. Air is only about 21 % oxygen, so each litre of propane needs roughly 5 ÷ 0.21 ≈ 24 litres of air. Block the air holes and you no longer have it."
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
    "t": "quiz",
    "q": "With 3 unknown numbers from 1 to 10 there are 1000 combinations. How many are there for 6 unknown numbers from 1 to 20?",
    "options": [
     {
      "ok": false,
      "text": "120"
     },
     {
      "ok": false,
      "text": "8000"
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
    "md": "The other half of cooking gas is butane: *a* C~4~H~10~ + *b* O~2~ → *c* CO~2~ + *d* H~2~O. The `if` line below is still the one for propane. Change **two numbers** in it.",
    "starter": "answer = 0\nfor a in range(1, 4):\n    for b in range(1, 14):\n        for c in range(1, 14):\n            for d in range(1, 14):\n                if 3*a == c and 8*a == 2*d and 2*b == 2*c + d:\n                    answer = [a, b, c, d]\nprint(answer)",
    "check": "assert answer != [2, 10, 6, 8], \"That is still propane. Butane has 4 carbons and 10 hydrogens, so change 3*a and 8*a.\"\nassert answer == [2, 13, 8, 10], \"Not yet. The conditions should be 4*a == c and 10*a == 2*d. Leave the oxygen part as it was.\"",
    "solution": "answer = 0\nfor a in range(1, 4):\n    for b in range(1, 14):\n        for c in range(1, 14):\n            for d in range(1, 14):\n                if 4*a == c and 10*a == 2*d and 2*b == 2*c + d:\n                    answer = [a, b, c, d]\nprint(answer)"
   },
   {
    "t": "text",
    "md": "The balanced equation is 2 C~4~H~10~ + 13 O~2~ → 8 CO~2~ + 10 H~2~O.\n\n## A cleverer way: algebra\n\nYou can also reason it out. Write a letter for each unknown coefficient: *a* C~3~H~8~ + *b* O~2~ → *c* CO~2~ + *d* H~2~O. Each element gives one equation:\n\n- Carbon: 3*a* = *c*\n- Hydrogen: 8*a* = 2*d*\n- Oxygen: 2*b* = 2*c* + *d*"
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
    "md": "Set *a* = 1 and the rest follow, one after another."
   },
   {
    "t": "run",
    "id": "algebra",
    "code": "a = 1\nc = 3 * a\nd = 8 * a / 2\nb = (2 * c + d) / 2\n\nprint(\"a =\", a, \" b =\", b, \" c =\", c, \" d =\", d)"
   },
   {
    "t": "text",
    "md": "Four short lines did the work of a thousand guesses. Change 3 and 8 to 4 and 10 for butane, and *b* comes out as 6.5. You cannot use half a molecule in an equation, so double everything: 2, 13, 8, 10. Chemistry programs balance long equations with the same grid."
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
    "md": "For ionic equations, such as MnO~4~^−^ with Fe^2+^ in acid, charge must balance as well as atoms. In the ion-electron method you balance each half-reaction, then make the electrons equal. The Lab Notebook shows how to check your answer."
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
    "md": "**Check the charge too.** For MnO~4~^−^ + 5 Fe^2+^ + 8 H^+^ → Mn^2+^ + 5 Fe^3+^ + 4 H~2~O, write a short program that adds up the charge on each side and compares the two. Then do the same for hydrogen and oxygen. Change the 5 in front of Fe^2+^ and Fe^3+^ to 4. Which check notices the mistake?",
    "answer": "iron = 5\n\ncharge_left = -1 + iron * 2 + 8 * 1\ncharge_right = 2 + iron * 3\nprint(\"Charge:\", charge_left, charge_right, charge_left == charge_right)\n\nprint(\"Hydrogen:\", 8 == 4 * 2)\nprint(\"Oxygen:\", 4 == 4 * 1)\n# With iron = 4 every atom still matches, but the charges are 15 and 14.\n# Only the charge check notices."
   }
  ],
  "title": "Teaching Python to balance",
  "question": "Why does a gas stove burn blue on some days and yellow on others?",
  "chem": "Conservation of mass, balancing equations, combustion",
  "python": "True or false with ==, if, loops inside loops",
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
    "md": "A common mistake is to say that the limiting reagent is the one with fewer moles. Try 4 H~2~ and 3 O~2~: there is more hydrogen, yet hydrogen runs out first, because the reaction uses it twice as fast. Compare **moles ÷ coefficient**, not moles alone.\n\nThe coefficient says how many you need each time the reaction happens once. Call that one \"round\". Dividing by the coefficient tells you how many rounds are possible before that reactant is gone. The smallest answer wins, because the reaction stops there."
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
    "md": "## Asking questions with if\n\nA program can choose what to do. `if` asks a question, and the line pushed in under it runs only when the answer is yes."
   },
   {
    "t": "run",
    "id": "limiting",
    "code": "hydrogen = 4\noxygen = 3\n\nhydrogen_rounds = hydrogen / 2\noxygen_rounds = oxygen / 1\n\nif hydrogen_rounds < oxygen_rounds:\n    print(\"Hydrogen is limiting\")\nelif hydrogen_rounds > oxygen_rounds:\n    print(\"Oxygen is limiting\")\nelse:\n    print(\"A perfect mixture\")"
   },
   {
    "t": "text",
    "md": "**In plain words.** `<` means \"is less than\" and `>` means \"is greater than\". `elif` is short for \"else if\": it asks a second question when the first answer was no. `else` catches whatever is left. Python takes the first line that fits and skips the others. Now give it 6 hydrogen and 3 oxygen. What will it say?\n\nThe number of rounds also tells you how much you make and how much is left over."
   },
   {
    "t": "run",
    "id": "made",
    "code": "rounds = min(hydrogen / 2, oxygen / 1)\n\nprint(\"Water made:\", 2 * rounds)\nprint(\"Hydrogen left:\", hydrogen - 2 * rounds)\nprint(\"Oxygen left:\", oxygen - 1 * rounds)"
   },
   {
    "t": "text",
    "md": "`min` picks the smaller number of rounds. Each round uses 2 hydrogens and 1 oxygen and makes 2 waters, so the three `print` lines come straight from the equation."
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
    "code": "oxide_grams = 1000\naluminium_grams = 300\n\noxide_moles = oxide_grams / 159.69\naluminium_moles = aluminium_grams / 26.98\n\nrounds = min(oxide_moles / 1, aluminium_moles / 2)\niron_grams = 2 * rounds * 55.85\n\nprint(\"Iron made:\", round(iron_grams), \"g\")"
   },
   {
    "t": "text",
    "md": "**In plain words.** Lines 1 and 2 are what you weigh. The next two divide by the molar masses. `rounds` finds the limiting reagent, as before. Each round makes 2 mol of iron, and one mole of iron weighs 55.85 g.\n\nChange the aluminium to 400 g, then to 500 g. The iron stops increasing, because now the iron oxide runs out first. To see where that happens, let a loop repeat the calculation and draw a graph."
   },
   {
    "t": "run",
    "id": "sweep",
    "code": "import matplotlib.pyplot as plt\n\naluminium = []\niron = []\nfor grams in range(0, 601, 10):\n    rounds = min(1000 / 159.69, grams / 26.98 / 2)\n    aluminium.append(grams)\n    iron.append(2 * rounds * 55.85)\n\nplt.plot(aluminium, iron)\nplt.xlabel(\"Aluminium added (g)\")\nplt.ylabel(\"Iron made (g)\")\nplt.show()"
   },
   {
    "t": "text",
    "md": "**In plain words.** `[]` is an empty list, like a clean results table. `range(0, 601, 10)` counts 0, 10, 20 up to 600. Each time round, `append` writes one more result at the end of each list. When the loop is finished, the two lists are ready to plot.\n\nThe line climbs steadily at first, because every extra gram of aluminium gives another 2.07 g of iron. Then it turns flat: there is no iron oxide left to react. The corner is at 338 g. On the left aluminium is limiting and on the right iron oxide is."
   },
   {
    "t": "try",
    "id": "mix",
    "md": "How much aluminium exactly uses up 1000 g of iron oxide? The equation needs 2 mol of Al for each mole of Fe~2~O~3~. Finish the last two calculations.",
    "starter": "oxide_moles = 1000 / 159.69\naluminium_moles = 0\naluminium_grams = 0\n\nprint(\"Aluminium needed:\", round(aluminium_grams), \"g\")",
    "check": "assert abs(aluminium_moles - 12.524) < 0.01, \"You need twice as many moles of aluminium: aluminium_moles = 2 * oxide_moles.\"\nassert abs(aluminium_grams - 337.9) < 0.5, \"The moles are right. Multiply them by 26.98 to get grams.\"",
    "solution": "oxide_moles = 1000 / 159.69\naluminium_moles = 2 * oxide_moles\naluminium_grams = aluminium_moles * 26.98\n\nprint(\"Aluminium needed:\", round(aluminium_grams), \"g\")"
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
    "md": "With 1000 g of iron oxide and 300 g of aluminium the theoretical yield is 621 g of iron. A workshop collects 545 g. Finish the calculation.",
    "starter": "theoretical = 621\nactual = 545\npercentage_yield = 0\n\nprint(\"Yield:\", round(percentage_yield, 1), \"%\")",
    "check": "assert percentage_yield != 0, \"Use the formula above: actual / theoretical * 100.\"\nassert abs(percentage_yield - 87.76) < 0.1, \"It should be about 87.8. Divide the actual yield by the theoretical one, not the other way round.\"",
    "solution": "theoretical = 621\nactual = 545\npercentage_yield = actual / theoretical * 100\n\nprint(\"Yield:\", round(percentage_yield, 1), \"%\")"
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
    "md": "**Yields multiply.** A medicine takes 5 steps to make and each step has a 90 % yield. What is the overall yield? Write a loop that starts with 100 g and keeps 90 % of it at each step. Then try 20 steps, and a yield of 70 %. Use the results to explain why chemists work hard to remove a single step.",
    "answer": "grams = 100\nfor step in range(1, 6):\n    grams = grams * 0.90\n    print(\"After step\", step, \"you have\", round(grams, 1), \"g\")\n# 59 g are left. At 70 % per step, five steps leave only 17 g."
   }
  ],
  "title": "The limiting reagent",
  "question": "How do you weld a railway line where there is no electricity?",
  "chem": "Mole ratios, limiting reagent, theoretical and percentage yield",
  "python": "Decisions with if and else, building lists in a loop",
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
    "md": "## Make your own calculator button\n\nA calculator has a √ button. You press it, a number goes in, and an answer comes out. In Python you can make your own buttons, called **functions**. This one uses *V* = *nRT*/*P*. With pressure in kilopascals and volume in litres, *R* is 8.314."
   },
   {
    "t": "run",
    "id": "ideal",
    "code": "def volume(n, T, P):\n    return n * 8.314 * T / P\n\nprint(\"At 0 C:\", round(volume(1, 273.15, 100), 1), \"L\")\nprint(\"At 25 C:\", round(volume(1, 298.15, 100), 1), \"L\")"
   },
   {
    "t": "text",
    "md": "**In plain words.** `def` means \"define\", or make, a function. `volume` is its name, and `n, T, P` are the values it needs. `return` hands back the answer. Making the function prints nothing. It works only when you use it, as in `volume(1, 273.15, 100)`: 1 mole, 273.15 kelvin, 100 kilopascals. Keep the values in that order.\n\nYou may know 22.4 L as the molar volume. That belongs to the old standard pressure of 1 atm. Since 1982 the IUPAC standard has been 1 bar (100 kPa), which gives 22.7 L.\n\n## The packet on the mountain\n\nAir pressure falls with height roughly as *P* = 101.3 e^−h/8400^, where *h* is the height in metres. Python writes e^x^ as `math.exp(x)`."
   },
   {
    "t": "run",
    "id": "leh",
    "code": "import math\n\ndef air_pressure(height):\n    return 101.3 * math.exp(-height / 8400)\n\nprint(\"Mumbai:\", round(air_pressure(14)), \"kPa\")\nprint(\"Delhi:\", round(air_pressure(216)), \"kPa\")\nprint(\"Leh:\", round(air_pressure(3500)), \"kPa\")\nprint(\"Everest:\", round(air_pressure(8849)), \"kPa\")"
   },
   {
    "t": "text",
    "md": "`import math` fetches Python's scientific calculator. Look up the height of your own town and add a line for it.\n\nDivide Delhi by Leh: 99 ÷ 67 is nearly one and a half. In Leh the gas wants nearly one and a half times its volume. The packet cannot stretch that far, so it goes tight instead.\n\n## Drawing the laws\n\nAt constant temperature *P* and *V* are inversely related (Boyle). Here are two temperatures on one graph."
   },
   {
    "t": "run",
    "id": "boyle",
    "code": "import matplotlib.pyplot as plt\n\nvolumes = []\ncold = []\nhot = []\nfor V in range(5, 51):\n    volumes.append(V)\n    cold.append(1 * 8.314 * 200 / V)\n    hot.append(1 * 8.314 * 500 / V)\n\nplt.plot(volumes, cold, label=\"200 K\")\nplt.plot(volumes, hot, \"--\", label=\"500 K\")\nplt.xlabel(\"Volume (L)\")\nplt.ylabel(\"Pressure (kPa)\")\nplt.legend()\nplt.show()"
   },
   {
    "t": "text",
    "md": "**In plain words.** The loop fills three lists, as in Chapter 4: the volume, the pressure at 200 K and the pressure at 500 K. `label` names each line, `\"--\"` draws it dashed, and `plt.legend()` shows the names. Each curve is called an **isotherm**, meaning \"same temperature\". The hotter curve lies further from the axes."
   },
   {
    "t": "try",
    "id": "charles",
    "md": "Charles's law: at constant pressure *V* grows in a straight line with *T*. The loop below writes down the temperatures but forgets the volumes. Add **one line** inside the loop that appends `volume(1, T, 100)` to `volumes`.",
    "starter": "temperatures = []\nvolumes = []\nfor T in range(0, 601, 50):\n    temperatures.append(T)\n\nprint(temperatures)\nprint(volumes)",
    "check": "assert len(temperatures) == 13, \"Leave the temperatures line as it was.\"\nassert len(volumes) == 13, \"volumes needs one value for each temperature. The new line must be pushed in by four spaces, like the one above it.\"\nassert abs(volumes[-1] - 49.884) < 0.01, \"At 600 K the volume should be 49.88 L. Use volumes.append(volume(1, T, 100)).\"",
    "solution": "temperatures = []\nvolumes = []\nfor T in range(0, 601, 50):\n    temperatures.append(T)\n    volumes.append(volume(1, T, 100))\n\nplt.plot(temperatures, volumes, \"o-\")\nplt.xlabel(\"Temperature (K)\")\nplt.ylabel(\"Volume (L)\")\nplt.show()"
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
    "t": "try",
    "id": "tyre",
    "md": "A car tyre is filled to 320 kPa on a 15 °C morning. After a long drive in May the air inside reaches 65 °C. The volume hardly changes, so *P* rises in step with *T*. This program gives an absurd answer. Change the first two lines so that they hold **kelvin**.",
    "starter": "T1 = 15\nT2 = 65\n\nnew_pressure = 320 * T2 / T1\nprint(\"Hot tyre:\", round(new_pressure), \"kPa\")",
    "check": "assert T1 > 200 and T2 > 200, \"Gas laws need kelvin. Write T1 = 15 + 273.15, and do the same for T2.\"\nassert abs(new_pressure - 375.5) < 0.5, \"It should be about 376 kPa. T1 is the cold morning and T2 the hot afternoon.\"",
    "solution": "T1 = 15 + 273.15\nT2 = 65 + 273.15\n\nnew_pressure = 320 * T2 / T1\nprint(\"Hot tyre:\", round(new_pressure), \"kPa\")"
   },
   {
    "t": "text",
    "md": "The faulty version claimed 1387 kPa, enough to burst any car tyre. When an answer looks absurd, check the units first.\n\n## When the ideal gas law fails\n\nThe ideal model pretends that molecules have no size and do not attract each other. Van der Waals corrected both in 1873. The constant *a* allows for attraction and *b* for the space the molecules take up:\n\n(*P* + *an*^2^/*V*^2^)(*V* − *nb*) = *nRT*\n\nRead it as two repairs. A molecule about to hit the wall is held back by its neighbours, so the measured pressure is a little low, and the *a* term adds the missing part. The molecules also fill some of the container themselves, so the free space is only *V* − *nb*."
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
    "code": "for V in [25, 5, 1, 0.2]:\n    ideal = 8.314 * 300 / V\n    real = 8.314 * 300 / (V - 0.0427) - 364 / V**2\n    print(V, \"L  ideal\", round(ideal), \" real\", round(real), \"kPa\")"
   },
   {
    "t": "text",
    "md": "This is one mole of CO~2~ at 300 K, with *a* = 364 and *b* = 0.0427. `V**2` means *V*^2^. The two equations are the same length as on paper, and the loop tries four volumes.\n\nAt 25 L, close to ordinary conditions, the two answers are nearly equal. Squeeze the gas into 0.2 L and the ideal law predicts nearly twice the true pressure. At that density the molecules themselves fill about a fifth of the space, and they are close enough to pull on each other. A good scientist knows the equation. A better one knows when to stop trusting it."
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
    "t": "notebook",
    "md": "**A weather balloon.** A balloon is released at sea level with 10 L of helium at 25 °C. Use `air_pressure` and assume that the temperature falls by 6.5 °C for each kilometre climbed. Print its volume at every kilometre from 0 to 11. If the rubber bursts at 25 L, how high does it get? Then name one thing your model leaves out.",
    "answer": "for km in range(0, 12):\n    T = 298.15 - 6.5 * km\n    P = air_pressure(1000 * km)\n    size = 10 * (101.3 / P) * (T / 298.15)\n    print(km, \"km:\", round(size, 1), \"L\")\n# It passes 25 L between 9 and 10 km.\n# Left out: stretched rubber squeezes the gas, so the balloon is smaller."
   }
  ],
  "title": "Gas laws you can push",
  "question": "Why does a packet of chips swell up on the road to Leh?",
  "chem": "Boyle's law, Charles's law, ideal gas equation, real gases",
  "python": "Making your own functions, two lines on one graph",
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
    "md": "Thermodynamics tells you whether a reaction *can* happen. Kinetics tells you *when*. In this chapter you will follow a reaction one small step at a time, and then find out why a few degrees matter so much.\n\n## Watch molecules decide\n\nEach molecule of A may turn into B at any moment. No molecule knows how long it has been waiting, and none can see the others. Start the reaction and watch what the crowd does."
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
    "md": "## One step at a time\n\nYou do not need calculus to follow a reaction. Work out how much reacts in one minute, take it away, and repeat. This is called **Euler's method**."
   },
   {
    "t": "run",
    "id": "euler",
    "code": "A = 1.0\nk = 0.10\n\nfor minute in range(1, 11):\n    reacted = k * A\n    A = A - reacted\n    print(\"After\", minute, \"min:\", round(A, 3), \"mol/L\")"
   },
   {
    "t": "text",
    "md": "**In plain words.** We start with 1.0 mol/L of A. In the first minute 0.10 × 1.0 = 0.100 reacts and 0.900 is left. In the second minute the rate has dropped, because less A remains: 0.10 × 0.900 = 0.090 reacts and 0.810 is left. The line `A = A - reacted` means \"the new A is the old A minus what reacted\". The loop does this ten times.\n\nThe exact answer from calculus is [A] = [A]~0~ e^−kt^. How close did our steps come?"
   },
   {
    "t": "run",
    "id": "compare",
    "code": "import math\nimport matplotlib.pyplot as plt\n\ntimes = []\nsteps = []\nexact = []\nA = 1.0\nfor minute in range(0, 31):\n    times.append(minute)\n    steps.append(A)\n    exact.append(math.exp(-0.10 * minute))\n    A = A - 0.10 * A\n\nplt.plot(times, exact, label=\"exact\")\nplt.plot(times, steps, \"--\", label=\"steps of 1 minute\")\nplt.xlabel(\"Time (min)\")\nplt.ylabel(\"[A] (mol/L)\")\nplt.legend()\nplt.show()"
   },
   {
    "t": "text",
    "md": "This is the same calculation, with three lists to remember the results. The dashed line lies a little too low, because each step uses the rate at its start while the real rate is already falling. Smaller steps repair this. With ten steps a minute, you could not tell the two lines apart."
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
    "t": "text",
    "md": "## Finding the half-life\n\nHow long until half the A is gone? We do not know how many steps that takes, so we use a **while loop**. It repeats *as long as* something is true."
   },
   {
    "t": "try",
    "id": "half",
    "md": "The loop should run while more than half of the A is left. Change **one number** in the `while` line.",
    "starter": "A = 1.0\nminutes = 0\nwhile A > 0.9:\n    A = A - 0.10 * A\n    minutes = minutes + 1\n\nprint(\"Half is gone after about\", minutes, \"minutes\")",
    "check": "assert minutes != 1, \"The loop stops too early. We start with 1.0, so half of it is 0.5.\"\nassert minutes == 7, \"It should take 7 steps. Write while A > 0.5: and leave the rest as it was.\"",
    "solution": "A = 1.0\nminutes = 0\nwhile A > 0.5:\n    A = A - 0.10 * A\n    minutes = minutes + 1\n\nprint(\"Half is gone after about\", minutes, \"minutes\")"
   },
   {
    "t": "text",
    "md": "The formula for a first-order reaction agrees: *t*~½~ = 0.693 ÷ *k* = 6.9 minutes."
   },
   {
    "t": "note",
    "kind": "python",
    "title": "If a program never stops",
    "md": "A `while` loop runs for ever if its question never becomes false. Press **Stop**, then look for the line that should change the value."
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
    "t": "text",
    "md": "A straight line goes up or down by the **same amount** at every step, so a table is enough to find it. These readings were taken every 10 minutes."
   },
   {
    "t": "run",
    "id": "order",
    "code": "readings = [0.500, 0.334, 0.250, 0.200, 0.167, 0.143, 0.125]\n\nprint(\"[A]    ln[A]   1/[A]\")\nfor A in readings:\n    print(A, \"  \", round(math.log(A), 2), \"  \", round(1 / A, 1))"
   },
   {
    "t": "text",
    "md": "**In plain words.** `math.log` is the natural logarithm, ln. Read down each column. [A] falls quickly at first and then slowly. So does ln[A]. But 1/[A] goes 2, 3, 4, 5, 6, 7, 8: equal steps, so a straight line. The reaction is **second order**.\n\nThe slope gives the rate constant. 1/[A] rises by 1 every 10 minutes, so *k* = 0.10 L mol^−1^ min^−1^. Look at the readings again. The first half-life is 20 minutes and the next is 40. Doubling half-lives are the mark of a second-order reaction."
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
    "code": "def times_faster(Ea, cold, hot):\n    return math.exp(Ea / 0.008314 * (1 / cold - 1 / hot))\n\nprint(\"Ea 50, 25 to 35 C:\", round(times_faster(50, 298, 308), 1))\nprint(\"Ea 80, 25 to 35 C:\", round(times_faster(80, 298, 308), 1))\nprint(\"Milk, 4 to 40 C:\", round(times_faster(80, 277, 313)))"
   },
   {
    "t": "text",
    "md": "**In plain words.** `times_faster` is a function, like `volume` in Chapter 5. Give it the activation energy in kJ/mol and two temperatures in kelvin, and it returns how many times faster the reaction goes at the higher one. The number 0.008314 is *R* in kilojoules.\n\nThis is why people say \"10 °C doubles the rate\". It is true only when *E*~a~ is near 50 kJ/mol. With 80 kJ/mol as a reasonable stand-in for spoilage, a kitchen at 40 °C is more than fifty times faster than a fridge. What takes days in the cold takes a few hours on the counter."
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
    "md": "A reaction goes 3 times faster at 40 °C (313 K) than at 25 °C (298 K). What is its activation energy? Find it by trial: change `Ea` until the answer is 3.0.",
    "starter": "Ea = 20\n\nprint(round(times_faster(Ea, 298, 313), 1), \"times faster\")",
    "check": "assert times_faster(Ea, 298, 313) > 2.9, \"Still too slow. A higher barrier makes temperature matter more, so try a larger Ea.\"\nassert times_faster(Ea, 298, 313) < 3.1, \"Now it is too fast. Try a smaller Ea.\"",
    "solution": "Ea = 57\n\nprint(round(times_faster(Ea, 298, 313), 1), \"times faster\")"
   },
   {
    "t": "note",
    "kind": "exam",
    "title": "Exam link",
    "md": "The board version of that last exercise uses log(*k*~2~/*k*~1~) = (*E*~a~/2.303*R*)(1/*T*~1~ − 1/*T*~2~). Solve it on paper too. You should get 57 kJ/mol. In the practical, sodium thiosulphate with hydrochloric acid shows the same effect."
   },
   {
    "t": "notebook",
    "md": "**A reaction in two stages.** In A → B → C, B is made and then used up. Take *k*~1~ = 0.10 and *k*~2~ = 0.05 per minute and start with 1 mol/L of A. Extend the one-minute steps to follow A and B for 30 minutes. When does B peak? Many medicines behave like B in the bloodstream. What does the peak mean for a patient?",
    "answer": "A = 1.0\nB = 0.0\nfor minute in range(1, 31):\n    A_to_B = 0.10 * A\n    B_to_C = 0.05 * B\n    A = A - A_to_B\n    B = B + A_to_B - B_to_C\n    print(minute, \"min  A\", round(A, 3), \"  B\", round(B, 3))\n# B is highest at about 13 to 14 minutes. For a medicine, the peak is\n# when the effect, and any side effect, is strongest."
   }
  ],
  "title": "Racing reactions",
  "question": "Why does milk spoil overnight in May but last for days in the fridge?",
  "chem": "Rate laws, order, half-life, Arrhenius equation",
  "python": "Repeating small steps, while loops",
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
    "md": "The label on a bottle of white vinegar says \"acetic acid 5 %\". How would you check? You cannot see the acid, and pH paper will not tell you how much there is. Chemists add an alkali of known strength, drop by drop, until the acid is exactly used up. One drop too many turns the whole flask pink.\n\nThis is a titration. In this chapter you will do one on screen, calculate its curve, and then find the exact end point from a table of readings."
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
    "code": "import math\n\ndef pH(H):\n    return -math.log10(H)\n\nprint(\"Stomach acid:\", round(pH(0.03), 1))\nprint(\"Lemon juice:\", round(pH(0.006), 1))\nprint(\"Pure water:\", round(pH(1e-7), 1))\nprint(\"Lime water:\", round(pH(4e-13), 1))"
   },
   {
    "t": "text",
    "md": "**In plain words.** `math.log10` is the log button of the calculator. We wrap it in a function called `pH`, so that a concentration goes in and a pH comes out. Python writes 10^−7^ as `1e-7`, and 4 × 10^−13^ as `4e-13`."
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
    "md": "## Strong acid, strong base\n\nHydrochloric acid ionises completely, so before the end point the leftover acid sets the pH. The flask starts with 25 mL of 0.100 M acid, which is 2.5 mmol. Each millilitre of base removes 0.1 mmol. Subtract, divide by the total volume, and take the pH."
   },
   {
    "t": "run",
    "id": "strong",
    "code": "for base in [0, 10, 20, 24, 24.9]:\n    acid_left = 2.5 - 0.1 * base\n    total_volume = 25 + base\n    print(base, \"mL  pH\", round(pH(acid_left / total_volume), 1))"
   },
   {
    "t": "text",
    "md": "After 24.9 mL the pH is still only 3.7. At 25 mL the acid is gone and the pH is 7. After 25.1 mL there is a little NaOH left over, and the pH is 10.3. In about four drops it jumps by more than six units.\n\nWhy so sudden? Early on there is plenty of acid, and a drop of base removes only a small share of it. Near the end hardly any is left, so one drop can remove most of what remains, and each tenfold fall in H^+^ moves the pH by a whole unit.\n\n## Weak acid: guess and halve"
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
    "md": "Acetic acid only partly ionises. In a 0.1 mol/L solution about one molecule in 75 has let go of its H^+^. The constant *K*~a~, here 1.8 × 10^−5^, measures how willing an acid is to split: the smaller it is, the weaker the acid. If *h* is the concentration of H^+^, then\n\n*h* × *h* ÷ (0.1 − *h*) = 1.8 × 10^−5^\n\nYou could solve this as a quadratic. Here is a way that needs no algebra. Guess a pH in the middle of the range. If the guess is too acidic, the answer lies above it. If not, it lies below. Keep that half and guess again."
   },
   {
    "t": "run",
    "id": "weak",
    "code": "low = 0\nhigh = 14\nfor guess in range(20):\n    middle = (low + high) / 2\n    h = 10 ** -middle\n    if h * h > 1.8e-5 * (0.1 - h):\n        low = middle\n    else:\n        high = middle\n\nprint(\"pH of 0.1 M acetic acid:\", round(middle, 2))"
   },
   {
    "t": "text",
    "md": "**In plain words.** `low` and `high` are the ends of the range that still holds the answer. `10 ** -middle` turns the guessed pH back into a concentration, because `**` means \"to the power of\". The `if` line asks \"is this too acidic?\" If so, `low` moves up to the middle. Otherwise `high` moves down. Twenty halvings are enough for five decimal places. This is called **bisection**, and it is how you find a word in a paper dictionary."
   },
   {
    "t": "figure",
    "id": "ch07-bisection",
    "no": "7.4",
    "alt": "Three rows show the pH range from 0 to 14 being halved: test 7, too basic; test 3.5, too basic; test 1.75, too acidic.",
    "caption": "Three guesses for the pH of acetic acid. The answer is always inside the thick bar.",
    "h": 290
   },
   {
    "t": "text",
    "md": "The answer is 2.88. Hydrochloric acid of the same concentration has pH 1.0.\n\n## The flat part and the steep part"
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
    "md": "Part-way through the titration the flask holds both acetic acid and its salt, sodium acetate. Then pH = p*K*~a~ + log([salt]/[acid]), where p*K*~a~ = −log *K*~a~ = 4.74."
   },
   {
    "t": "run",
    "id": "buffer",
    "code": "for base in [5, 10, 12.5, 15, 20]:\n    salt = 0.1 * base\n    acid = 2.5 - salt\n    print(base, \"mL  pH\", round(4.74 + math.log10(salt / acid), 2))"
   },
   {
    "t": "text",
    "md": "From 5 to 20 mL the pH changes by only about 1.2. A mixture that resists change like this is a **buffer**. Added base is mopped up by the acid, and added acid by the salt. Halfway to the end point, at 12.5 mL, salt and acid are equal. The log of 1 is zero, so the pH equals p*K*~a~.\n\nAt the end point only salt is left. Acetate is itself a weak base, so the pH there is 8.7, not 7. Phenolphthalein changes colour between about pH 8.2 and 10, which lies on the steep part of the curve. Methyl orange changes between 3.1 and 4.4. For acetic acid that comes after only a few millilitres, so it would be useless for vinegar.\n\n## Find the end point from readings\n\nYou dilute vinegar ten times, take 25.0 mL, and titrate it with 0.100 M NaOH. A pH meter gives these readings. The end point is where the pH rises fastest."
   },
   {
    "t": "run",
    "id": "slope",
    "code": "import matplotlib.pyplot as plt\n\nml = [0, 5, 10, 15, 18, 19, 20, 20.5, 21, 21.5, 22, 23, 25, 30]\nreading = [2.91, 4.24, 4.70, 5.14, 5.52, 5.72, 6.05,\n           6.36, 8.70, 11.03, 11.33, 11.62, 11.90, 12.21]\n\nplt.plot(ml, reading, \"o-\")\nplt.axhline(8.2, linestyle=\":\", label=\"phenolphthalein turns\")\nplt.xlabel(\"NaOH added (mL)\")\nplt.ylabel(\"pH\")\nplt.legend()\nplt.show()"
   },
   {
    "t": "text",
    "md": "The two lists belong together: the first volume goes with the first pH, and so on. `plt.axhline` draws a level line across the graph. The curve is steepest at 21 mL. There the pH leaps from 6.36 to 11.03 within one millilitre."
   },
   {
    "t": "try",
    "id": "vinegar",
    "md": "Use the end point to finish the calculation. The first three steps are done. Then find `grams`, the mass of acetic acid (60.05 g/mol) in 100 mL, which is 0.1 L, of the original vinegar.",
    "starter": "moles = 0.100 * 21 / 1000\ndiluted = moles / 0.025\noriginal = diluted * 10\ngrams = 0\n\nprint(\"Original vinegar:\", round(original, 2), \"mol/L\")\nprint(\"Acetic acid:\", round(grams, 1), \"g in 100 mL\")",
    "check": "assert abs(original - 0.84) < 0.001, \"Leave the first three lines as they were. The original vinegar is 0.84 mol/L.\"\nassert grams != 0, \"Moles in 100 mL are original * 0.1. Multiply by the molar mass, 60.05.\"\nassert abs(grams - 5.04) < 0.02, \"It should be about 5.0 g: original * 0.1 * 60.05.\"",
    "solution": "moles = 0.100 * 21 / 1000\ndiluted = moles / 0.025\noriginal = diluted * 10\ngrams = original * 0.1 * 60.05\n\nprint(\"Original vinegar:\", round(original, 2), \"mol/L\")\nprint(\"Acetic acid:\", round(grams, 1), \"g in 100 mL\")"
   },
   {
    "t": "text",
    "md": "**In plain words.** The moles of acid equal the moles of NaOH: 0.100 mol/L × 0.021 L. They were in 25 mL (0.025 L), which gives the diluted concentration. The vinegar was diluted ten times, so multiply by 10. The label told the truth: 5.0 g in every 100 mL."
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
    "md": "The buffer formula pH = p*K*~a~ + log([salt]/[acid]) is the Henderson-Hasselbalch equation, a favourite in exams. Your blood uses the same trick to stay near 7.4. Another classic trap: a 10^−8^ M acid does not have pH 8, because water itself supplies 10^−7^ mol/L of H^+^."
   },
   {
    "t": "notebook",
    "md": "**Design a buffer.** You need 100 mL of a solution at pH 5.0, made from 0.100 M acetic acid and 0.100 M NaOH. Use a loop to print the pH for 30 to 45 mL of NaOH, with acid making up the rest. Which mixture is closest? Then work out the pH if you add 1 mL more NaOH to it, and if you add 1 mL of NaOH to 100 mL of pure water.",
    "answer": "for base in range(30, 46):\n    salt = 0.1 * base\n    acid = 0.1 * (100 - base) - salt\n    print(base, \"mL  pH\", round(4.74 + math.log10(salt / acid), 2))\n\n# 39 mL of NaOH and 61 mL of acid give pH 4.99. One more mL of NaOH:\nprint(\"Buffer:\", round(4.74 + math.log10(4.0 / 2.1), 2))\nprint(\"Water:\", round(14 + math.log10(0.1 / 101), 1))\n# The buffer moves by 0.03 of a unit. The water jumps from 7 to 11."
   }
  ],
  "title": "pH and the perfect drop",
  "question": "Is the vinegar in your kitchen as strong as its label says?",
  "chem": "pH, strong and weak acids, titration, buffers, indicators",
  "python": "Logarithms, guess and halve, reading a graph",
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
    "md": "This chapter builds a gas from nothing but moving dots. You will not type in the gas laws. You will write the rules for one molecule, and watch pressure and temperature appear by themselves.\n\n## A box of gas"
   },
   {
    "t": "sim",
    "id": "box",
    "md": "Raise the temperature and watch the speed chart spread out. Follow the highlighted particle. Why does its path zigzag?"
   },
   {
    "t": "text",
    "md": "At any moment some particles are slow and some are very fast. Collisions constantly hand energy from one to another, but the *spread* of speeds keeps the same shape. This is the **Maxwell-Boltzmann distribution**. **Temperature** measures the average kinetic energy of the particles. It says nothing about any one of them.\n\n## One molecule, bouncing\n\nPressure is the push of molecules bouncing off a wall. Follow one of them between two walls that are 1000 nm apart. In each tiny step of time it moves 5 nm, which is right for a nitrogen molecule."
   },
   {
    "t": "figure",
    "id": "ch08-bounce",
    "no": "8.2",
    "alt": "A molecule at position 400 moves 5 to the right each step between a wall at 0 and a wall at 1000. At a wall its speed changes sign and the number of hits goes up by one.",
    "caption": "The three numbers the program keeps: position, speed and hits.",
    "h": 290
   },
   {
    "t": "run",
    "id": "bounce",
    "code": "box = 1000\nposition = 0\nspeed = 5\nhits = 0\n\nfor step in range(10000):\n    position = position + speed\n    if position >= box or position <= 0:\n        speed = -speed\n        hits = hits + 1\n\nprint(\"Hits on the walls:\", hits)"
   },
   {
    "t": "text",
    "md": "**In plain words.** The first four lines set the scene. The loop then takes 10 000 steps. In each one the molecule moves on by `speed`. If it has reached a wall, two things happen: `speed = -speed` turns it round, and `hits` goes up by one. A negative speed simply means \"moving to the left\".\n\nNow squeeze the gas. Change the first line to `box = 500` and run it again. The number of hits goes from 50 to 100. Nobody typed in **Boyle's law**, but there it is: half the space, twice the hits, twice the pressure."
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
    "t": "quiz",
    "q": "You squeeze a gas into half the volume at the same temperature. Why does the pressure double?",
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
    "why": "Temperature fixes the speeds, so each hit is just as hard as before. The walls are closer together, so there are more hits per second."
   },
   {
    "t": "try",
    "id": "hot",
    "md": "What does heating do? Here the push on the walls is the number of hits times how hard each one is, so `push = hits * speed`. With speed 5 the push was 50 × 5 = 250. Change **one number** to make the molecule twice as fast.",
    "starter": "speed = 5\nhits = 10000 * speed / 1000\npush = hits * speed\n\nprint(\"Hits:\", hits, \" Push:\", push)",
    "check": "assert speed == 10, \"Twice as fast as 5 is 10. Change the first line.\"\nassert push == 1000, \"Leave the other two calculations as they were.\"",
    "solution": "speed = 10\nhits = 10000 * speed / 1000\npush = hits * speed\n\nprint(\"Hits:\", hits, \" Push:\", push)"
   },
   {
    "t": "text",
    "md": "The push is four times as large, because the molecule hits twice as often *and* twice as hard. Its kinetic energy, ½*mv*^2^, is also four times as large. So pressure rises in step with energy, and energy is what temperature measures.\n\n## The spread of speeds\n\nIn a real gas the speeds are not equal, because collisions keep changing them. Python can imitate chance with **random numbers**. Here are 5000 nitrogen molecules at 298 K."
   },
   {
    "t": "run",
    "id": "spread",
    "code": "import random\nimport matplotlib.pyplot as plt\n\nspeeds = []\nfor molecule in range(5000):\n    x = random.gauss(0, 300)\n    y = random.gauss(0, 300)\n    z = random.gauss(0, 300)\n    speeds.append((x*x + y*y + z*z) ** 0.5)\n\nplt.hist(speeds, bins=30)\nplt.xlabel(\"Speed (m/s)\")\nplt.ylabel(\"Number of molecules\")\nplt.show()"
   },
   {
    "t": "text",
    "md": "**In plain words.** A molecule can move in three directions: left-right, forward-back and up-down. `random.gauss(0, 300)` picks a random velocity for one direction, usually within 300 m/s of zero. Pythagoras then gives the overall speed, and `** 0.5` is a square root. `plt.hist` sorts the 5000 speeds into 30 groups and draws a bar for each. Run it again and the bars change slightly, because the numbers are random.\n\nThe long tail on the right matters. Those few fast molecules are the ones with enough energy to react. This is the reason behind the Arrhenius equation in Chapter 6."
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
    "t": "try",
    "id": "fast",
    "md": "At 600 K the typical velocity in each direction is 422 m/s instead of 300. How many of 5000 molecules go faster than 1000 m/s? The program counts them for 298 K. Change it to 600 K.",
    "starter": "spread = 300\n\nfast = 0\nfor molecule in range(5000):\n    x = random.gauss(0, spread)\n    y = random.gauss(0, spread)\n    z = random.gauss(0, spread)\n    if (x*x + y*y + z*z) ** 0.5 > 1000:\n        fast = fast + 1\n\nprint(fast, \"of 5000 are faster than 1000 m/s\")",
    "check": "assert spread == 422, \"Change the first line to spread = 422.\"\nassert 450 < fast < 900, \"Leave the loop as it was. There should be several hundred fast molecules.\"",
    "solution": "spread = 422\n\nfast = 0\nfor molecule in range(5000):\n    x = random.gauss(0, spread)\n    y = random.gauss(0, spread)\n    z = random.gauss(0, spread)\n    if (x*x + y*y + z*z) ** 0.5 > 1000:\n        fast = fast + 1\n\nprint(fast, \"of 5000 are faster than 1000 m/s\")"
   },
   {
    "t": "text",
    "md": "At 298 K only about 50 molecules pass 1000 m/s. At 600 K it is more than 600. The temperature doubled, and the number of fast molecules rose more than tenfold.\n\n## Real speeds\n\nFor a real gas, the root mean square speed is √(3*RT*/*M*), with *M* in kilograms per mole. The formula follows from one idea: at the same temperature, all gases have the same average kinetic energy, ½*mv*^2^. If *m* is small, *v* must be large to make up for it."
   },
   {
    "t": "run",
    "id": "speeds",
    "code": "def average_speed(M):\n    return (3 * 8.314 * 298 / M) ** 0.5\n\nprint(\"Hydrogen:\", round(average_speed(0.002016)), \"m/s\")\nprint(\"Nitrogen:\", round(average_speed(0.02801)), \"m/s\")\nprint(\"Oxygen:\", round(average_speed(0.03200)), \"m/s\")\nprint(\"Carbon dioxide:\", round(average_speed(0.04401)), \"m/s\")"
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
    "code": "place = 0\nfor step in range(100):\n    place = place + random.choice([-1, 1])\n\nprint(\"After 100 steps:\", place, \"steps from the start\")"
   },
   {
    "t": "text",
    "md": "`random.choice` picks one item from the list, like tossing a coin: one step left or one step right. Run it several times. After 100 steps the molecule is usually only about 10 steps from where it began. After 400 steps it is about 20 away. Four times as many steps take it only twice as far, because the distance grows with the *square root* of the time."
   },
   {
    "t": "try",
    "id": "days",
    "md": "The time to diffuse *x* metres is roughly *x*^2^ ÷ 2*D*. For a scent in air, *D* is about 0.00001 m^2^/s. Finish the last calculation to get **hours**.",
    "starter": "x = 5\nD = 0.00001\nseconds = x**2 / (2 * D)\nhours = 0\n\nprint(\"To cross\", x, \"m takes\", round(hours), \"hours\")",
    "check": "assert hours != 0, \"There are 3600 seconds in an hour, so divide seconds by 3600.\"\nassert abs(hours - 347.2) < 0.5, \"For 5 m you should get about 347 hours. Leave the first three lines as they were.\"",
    "solution": "x = 5\nD = 0.00001\nseconds = x**2 / (2 * D)\nhours = seconds / 3600\n\nprint(\"To cross\", x, \"m takes\", round(hours), \"hours\")"
   },
   {
    "t": "text",
    "md": "Five metres of perfectly still air would take two weeks. The smell reaches you in a minute or so because moving air carries it, which is why opening a door or switching on a fan makes such a difference."
   },
   {
    "t": "notebook",
    "md": "**Heat and the fast few.** Copy the program that counts fast molecules. Run it for `spread` values of 300, 350, 400, 450 and 500 m/s, which correspond to about 300, 410, 540, 680 and 840 K, and write the results in a table. Does the number of fast molecules rise in step with the temperature, or faster? Use your table to explain why food cooks so much faster in a pressure cooker.",
    "answer": "for spread in [300, 350, 400, 450, 500]:\n    fast = 0\n    for molecule in range(5000):\n        x = random.gauss(0, spread)\n        y = random.gauss(0, spread)\n        z = random.gauss(0, spread)\n        if (x*x + y*y + z*z) ** 0.5 > 1000:\n            fast = fast + 1\n    print(spread, \"m/s:\", fast, \"fast molecules\")\n# The number rises much faster than the temperature. A pressure cooker is\n# only about 20 degrees hotter than an open pan, but many more molecules\n# have enough energy to react."
   }
  ],
  "title": "Particles in a box",
  "question": "If gas molecules fly at 500 m/s, why does the smell of tadka take a minute to reach you?",
  "chem": "Kinetic theory, temperature, pressure, Maxwell-Boltzmann distribution, diffusion",
  "python": "Counting inside a loop, random numbers, bar charts",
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
    "md": "The letters stand for valence shell electron pair repulsion, and the name is the whole theory. Pairs in the outer shell repel, so they get as far apart as they can. Two pairs sit on opposite sides, three form a flat triangle, and four point to the corners of a tetrahedron. Balloons tied together at their necks do the same.\n\n## A molecule is a list of points\n\nEvery molecule on a screen is stored as positions, like points on a graph. Here is water, in ångströms (1 Å = 10^−10^ m), with oxygen at the origin."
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
    "code": "from molview import show_molecule\n\nwater = [\n    [\"O\", 0, 0, 0],\n    [\"H\", 0.757, 0.586, 0],\n    [\"H\", -0.757, 0.586, 0],\n]\nshow_molecule(water)"
   },
   {
    "t": "text",
    "md": "**In plain words.** Each line is one atom: its symbol, then how far right, how far up and how far forward it sits. Water is flat, so the last number is always 0. The first line fetches `show_molecule`, a ready-made viewer that comes with this book. Drag the molecule to turn it.\n\n## Measuring a bond and an angle\n\nThe hydrogen is 0.757 to the side of the oxygen and 0.586 above it. The bond is the long side of a right-angled triangle, so Pythagoras gives its length."
   },
   {
    "t": "run",
    "id": "length",
    "code": "import math\n\nside = 0.757\nup = 0.586\n\nbond = (side**2 + up**2) ** 0.5\nhalf_angle = math.degrees(math.atan(side / up))\n\nprint(\"O-H bond:\", round(bond, 3), \"angstrom\")\nprint(\"H-O-H angle:\", round(2 * half_angle, 1), \"degrees\")"
   },
   {
    "t": "text",
    "md": "**In plain words.** `** 2` squares a number and `** 0.5` takes the square root. For the angle, split the molecule down the middle. In each half, tan θ = side ÷ up, so θ is the inverse tangent, which Python calls `math.atan`. Python measures angles in radians, and `math.degrees` converts them. The two halves together make the full angle, 104.5°."
   },
   {
    "t": "try",
    "id": "methane",
    "md": "In a perfect tetrahedron the four hydrogens sit at alternate corners of a cube, 0.629 Å from the carbon in each direction. The bond length uses Pythagoras in three directions. Change **one number** so that the bond comes out right.",
    "starter": "d = 0.629\nbond = (2 * d**2) ** 0.5\ngap = (8 * d**2) ** 0.5\n\nhalf_angle = math.degrees(math.asin(gap / 2 / bond))\nprint(\"C-H bond:\", round(bond, 2), \"angstrom\")\nprint(\"H-C-H angle:\", round(2 * half_angle, 1), \"degrees\")",
    "check": "assert abs(bond - 1.0895) < 0.002, \"Two directions gave 2 * d**2. Methane needs three: side, up and forward.\"\nassert abs(2 * half_angle - 109.47) < 0.05, \"The bond is right. Leave the other lines as they were.\"",
    "solution": "d = 0.629\nbond = (3 * d**2) ** 0.5\ngap = (8 * d**2) ** 0.5\n\nhalf_angle = math.degrees(math.asin(gap / 2 / bond))\nprint(\"C-H bond:\", round(bond, 2), \"angstrom\")\nprint(\"H-C-H angle:\", round(2 * half_angle, 1), \"degrees\")"
   },
   {
    "t": "text",
    "md": "Here `gap` is the distance between two hydrogens. The famous 109.5° did not come from a table. It came from the geometry of a cube.\n\n## Predicting shapes\n\nVSEPR is a set of rules, so it can be a program. Count the electrons that the central atom keeps for itself, turn them into lone pairs, and choose the shape."
   },
   {
    "t": "run",
    "id": "vsepr",
    "code": "outer = 6      # outer electrons of the central atom\nshared = 2     # electrons it shares with its neighbours\natoms = 2      # atoms attached to it\n\nlone_pairs = (outer - shared) / 2\nprint(\"Lone pairs:\", lone_pairs)\n\nif atoms == 4:\n    print(\"tetrahedral, 109.5 degrees\")\nelif atoms == 3 and lone_pairs == 0:\n    print(\"trigonal planar, 120 degrees\")\nelif atoms == 3:\n    print(\"trigonal pyramidal, about 107 degrees\")\nelif lone_pairs == 0:\n    print(\"linear, 180 degrees\")\nelse:\n    print(\"bent\")"
   },
   {
    "t": "text",
    "md": "**In plain words.** The first three lines describe water. Oxygen has 6 outer electrons, shares 2 of them (1 with each hydrogen) and has 2 atoms attached. It keeps 4 electrons, which make 2 lone pairs. The rest is one question after another. Now try these:\n\n| Molecule | outer | shared | atoms |\n|---|---|---|---|\n| CO~2~ | 4 | 4 | 2 |\n| SO~2~ | 6 | 4 | 2 |\n| BF~3~ | 3 | 3 | 3 |\n| NH~3~ | 5 | 3 | 3 |\n| CH~4~ | 4 | 4 | 4 |\n\nCompare CO~2~ and SO~2~. Both have two oxygens on double bonds. Carbon uses all 4 of its outer electrons. Sulphur has 6 and keeps 2, so it has a lone pair, and that lone pair bends the molecule. The same thinking gives the shapes with five and six bonds."
   },
   {
    "t": "figure",
    "id": "ch09-shapes",
    "no": "9.3",
    "alt": "Five shapes: carbon dioxide linear, boron trifluoride trigonal planar, sulphur dioxide bent with a lone pair, phosphorus pentachloride trigonal bipyramidal and sulphur hexafluoride octahedral.",
    "caption": "Five more shapes. The last two have five and six bonds.",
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
    "why": "Nitrogen starts with 5 outer electrons and loses 1 for the positive charge. The other 4 all form bonds, so there are four bonds and no lone pairs. Check with outer = 4, shared = 4, atoms = 4."
   },
   {
    "t": "text",
    "md": "## Why water is wet\n\nOxygen pulls shared electrons towards itself more strongly than hydrogen does. Chemists say that it is more **electronegative**. In each O−H bond the oxygen end becomes slightly negative and the hydrogen end slightly positive. Each bond is an arrow, called a **dipole**, and the arrows of a molecule add up."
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
    "md": "Take two arrows of length 1 with an angle between them. The sideways parts cancel. Each arrow leaves cos(half the angle) along the middle."
   },
   {
    "t": "run",
    "id": "dipole",
    "code": "def total_arrow(angle):\n    return 2 * math.cos(math.radians(angle / 2))\n\nprint(\"CO2, 180 degrees:\", round(total_arrow(180), 2))\nprint(\"H2O, 104.5 degrees:\", round(total_arrow(104.5), 2))"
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
    "md": "Is BF~3~ polar? Its three bond arrows point at 0°, 120° and 240°. The program adds up their sideways parts and their upward parts. The last angle is wrong. Change **one number**.",
    "starter": "side = 0\nup = 0\nfor degrees in [0, 120, 180]:\n    side = side + math.cos(math.radians(degrees))\n    up = up + math.sin(math.radians(degrees))\n\ntotal = (side**2 + up**2) ** 0.5\nprint(\"Total arrow:\", round(total, 2))",
    "check": "assert total < 0.001, \"The arrows should cancel to zero. Three equal angles in a circle are 0, 120 and 240 degrees.\"",
    "solution": "side = 0\nup = 0\nfor degrees in [0, 120, 240]:\n    side = side + math.cos(math.radians(degrees))\n    up = up + math.sin(math.radians(degrees))\n\ntotal = (side**2 + up**2) ** 0.5\nprint(\"Total arrow:\", round(total, 2))"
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
    "md": "## Into the professional tools\n\nIn Jupyter Notebook or Google Colab you can use the library that drug companies use every day. **RDKit** reads a molecule from a short text code called SMILES. You do not need to understand every line here. Copy the program and change the SMILES. It runs in the chapter notebook, but not in the interactive edition."
   },
   {
    "t": "colab",
    "id": "",
    "code": "!pip install -q rdkit\nfrom rdkit import Chem\nfrom rdkit.Chem import Descriptors, Draw\n\nmolecule = Chem.MolFromSmiles(\"CC(=O)Nc1ccc(O)cc1\")\nprint(\"Molar mass:\", round(Descriptors.MolWt(molecule), 2))\nDraw.MolToImage(molecule)"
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
    "md": "SMILES has few rules. Letters are atoms, `=` is a double bond, and brackets hold a branch. The two `1`s mark the atoms that join to close a ring, and small letters mean a benzene-type ring. Hydrogens are left out, because RDKit can work out where they belong. This is paracetamol, and its molar mass matches the one you calculated in Chapter 2. Try `CCO` (ethanol) or `CC(=O)O` (acetic acid)."
   },
   {
    "t": "notebook",
    "md": "**What if water had no hydrogen bonds?** The boiling points of its heavier relatives are H~2~S −60 °C, H~2~Se −41 °C and H~2~Te −2 °C, with molar masses 34, 81 and 130 g/mol. Plot boiling point against molar mass and extend the line back to water at 18 g/mol. What boiling point would you expect? How far is the real one from it?",
    "answer": "import matplotlib.pyplot as plt\n\nmolar_mass = [34, 81, 130]\nboiling = [-60, -41, -2]\nplt.plot(molar_mass, boiling, \"o-\", label=\"H2S, H2Se, H2Te\")\nplt.plot([18], [100], \"s\", label=\"water\")\nplt.xlabel(\"Molar mass (g/mol)\")\nplt.ylabel(\"Boiling point (C)\")\nplt.legend()\nplt.show()\n# The line points to about -70 C for water. The real value is 170 degrees\n# higher, and hydrogen bonds are the reason."
   }
  ],
  "title": "Seeing molecules",
  "question": "Water and carbon dioxide both have three atoms. Why is one a liquid and the other a gas?",
  "chem": "VSEPR shapes, bond lengths and angles, polarity, hydrogen bonding",
  "python": "Simple geometry, choosing with if and elif, 3D views",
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
    "md": "You have calculated molar masses, balanced equations and found limiting reagents. You have used the gas laws, followed reactions, read titration curves, bounced a molecule and measured a bond. Each program solves one kind of problem. A laboratory is what you get when they work together.\n\nIn this chapter you will turn your programs into apps that someone else can use without seeing any code. Then you will plan your own investigation.\n\n## A function becomes an app\n\nThe book's `labapp` module puts sliders on any function. You write the function, and `app` does the rest."
   },
   {
    "t": "run",
    "id": "gasapp",
    "code": "from labapp import app\n\ndef gas_lab(moles, celsius):\n    kelvin = celsius + 273.15\n    pressure = moles * 8.314 * kelvin / 10\n    print(\"Pressure in a 10 L bottle:\", round(pressure), \"kPa\")\n\napp(\"Gas lab\", {\"moles\": (1, 5, 1), \"celsius\": (-100, 300, 25)}, gas_lab)"
   },
   {
    "t": "figure",
    "id": "ch10-app",
    "no": "10.1",
    "alt": "Sliders for moles and celsius feed the function gas_lab, which works out the pressure in a 10 litre bottle.",
    "caption": "What happens each time a slider moves.",
    "h": 280
   },
   {
    "t": "text",
    "md": "**In plain words.** `gas_lab` is an ordinary function: two values go in, and it prints a pressure. The last line makes the app. It gives a title, then the sliders, then the name of the function. `\"moles\": (1, 5, 1)` means \"the slider for moles runs from 1 to 5 and starts at 1\". The slider names must be the same as the names in the `def` line. Move the sliders, and Python runs your function again each time.\n\n## An app that answers a question\n\nA good app answers something people really want to know. This one asks: a patient takes a tablet every few hours. Does the medicine stay at a useful level without becoming harmful? The body removes most medicines by first-order kinetics, as in Chapter 6."
   },
   {
    "t": "figure",
    "id": "ch10-dose",
    "no": "10.2",
    "alt": "The amount of medicine in the body rises with each tablet at 0, 6, 12 and 18 hours and falls in between, against lines marked too much and too little. Tara asks whether every 6 hours is enough.",
    "caption": "500 mg every six hours, with a half-life of 3 hours.",
    "h": 330
   },
   {
    "t": "run",
    "id": "dose",
    "code": "import matplotlib.pyplot as plt\n\ndef dose_lab(dose, gap, half_life):\n    in_body = 0\n    hours = []\n    amounts = []\n    for hour in range(48):\n        if hour % gap == 0:\n            in_body = in_body + dose\n        hours.append(hour)\n        amounts.append(in_body)\n        in_body = in_body * 0.5 ** (1 / half_life)\n    plt.plot(hours, amounts, \"o-\")\n    plt.axhline(1000, linestyle=\"--\", label=\"too much\")\n    plt.axhline(300, linestyle=\":\", label=\"enough to work\")\n    plt.xlabel(\"Time (h)\")\n    plt.ylabel(\"In the body (mg)\")\n    plt.legend()\n    plt.show()\n\napp(\"Tablet lab\", {\"dose\": (100, 1000, 500), \"gap\": (2, 12, 6),\n                   \"half_life\": (1, 8, 3)}, dose_lab)"
   },
   {
    "t": "text",
    "md": "**In plain words.** The loop counts 48 hours. `hour % gap` is the remainder after dividing, so `hour % 6 == 0` is true at 0, 6, 12, 18 and so on. That is when a tablet is swallowed. At the end of each hour some medicine is removed. After one full half-life, `0.5` is left, and the power `1 / half_life` gives the share left after a single hour. Everything after that is the graph you already know.\n\nAt first each dose adds more than the body removes. As the level rises, removal speeds up, until the two match and the pattern repeats."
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
    "md": "## Test it before you trust it\n\nAn app that gives wrong answers confidently is worse than no app. Before you share one, check it against cases where you already know the answer.\n\nDilution adds water but no solute, so the moles before and after are equal. Moles are concentration times volume, which gives *c*~1~*V*~1~ = *c*~2~*V*~2~."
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
    "t": "run",
    "id": "tests",
    "code": "def stock_needed(stock, target, ml):\n    return target * ml / stock\n\nprint(\"Ten times weaker:\", stock_needed(1.0, 0.1, 100) == 10)\nprint(\"No change:\", stock_needed(2.0, 2.0, 50) == 50)\nprint(\"None at all:\", stock_needed(12, 1, 0) == 0)"
   },
   {
    "t": "text",
    "md": "Each line compares the function with an answer you can work out in your head, and should print `True`. Good tests include an ordinary case, a case where nothing should change, and an extreme one. The **Check** buttons in this book work the same way."
   },
   {
    "t": "try",
    "id": "dilute",
    "md": "Turn `stock_needed` into an app. Finish the line for `water`: the rest of the mixture is water.",
    "starter": "def dilution_lab(stock, target, ml):\n    v = stock_needed(stock, target, ml)\n    water = 0\n    print(\"Measure\", round(v, 1), \"mL of stock solution\")\n    print(\"Mix it with\", round(water, 1), \"mL of water\")\n    return water\n\napp(\"Dilution lab\", {\"stock\": (1, 12, 2), \"target\": (0.05, 1.0, 0.1),\n                     \"ml\": (50, 1000, 250)}, dilution_lab)",
    "check": "assert dilution_lab(2.0, 0.1, 250) != 0, \"The water is the total volume minus the stock.\"\nassert abs(dilution_lab(2.0, 0.1, 250) - 237.5) < 1e-6, \"For 250 mL with 12.5 mL of stock you need 237.5 mL of water: water = ml - v.\"\nassert abs(dilution_lab(12.0, 1.0, 600) - 550) < 1e-6, \"Use ml and v, not fixed numbers.\"",
    "solution": "def dilution_lab(stock, target, ml):\n    v = stock_needed(stock, target, ml)\n    water = ml - v\n    print(\"Measure\", round(v, 1), \"mL of stock solution\")\n    print(\"Mix it with\", round(water, 1), \"mL of water\")\n    return water\n\napp(\"Dilution lab\", {\"stock\": (1, 12, 2), \"target\": (0.05, 1.0, 0.1),\n                     \"ml\": (50, 1000, 250)}, dilution_lab)"
   },
   {
    "t": "text",
    "md": "If the stock is an acid, always add the acid to the water, never water to acid.\n\n## Combine your tools\n\nHere the molar masses of Chapter 2 and the limiting reagent of Chapter 4 work as one app. It answers the railway worker's question for any mixture."
   },
   {
    "t": "run",
    "id": "combine",
    "code": "def iron_lab(oxide_grams, aluminium_grams):\n    oxide_rounds = oxide_grams / 159.69\n    aluminium_rounds = aluminium_grams / 26.98 / 2\n\n    if oxide_rounds < aluminium_rounds:\n        print(\"Iron oxide is limiting\")\n    else:\n        print(\"Aluminium is limiting\")\n\n    rounds = min(oxide_rounds, aluminium_rounds)\n    print(\"Iron made:\", round(2 * rounds * 55.85), \"g\")\n\napp(\"Thermite lab\", {\"oxide_grams\": (100, 2000, 1000),\n                     \"aluminium_grams\": (0, 800, 300)}, iron_lab)"
   },
   {
    "t": "text",
    "md": "To build your own, choose a reaction from your textbook, balance it, and change the molar masses and coefficients.\n\n## Your investigation\n\nCBSE sets aside about 10 periods for an investigatory project. Choose a question that has a measurable answer, and that a model and an experiment can both approach. These are starting points:\n\n| Question | Model it with | Measure it with |\n|---|---|---|\n| Which antacid tablet neutralises the most acid for one rupee? | Chapters 4 and 7 | A back titration |\n| How does temperature change the rate of a reaction? | Chapter 6 | Sodium thiosulphate and dilute HCl, timing the cloudy cross |\n| Do different brands of vinegar match their labels? | Chapter 7 | A titration with standard NaOH |\n| How fast does a drop of ink spread in hot and cold water? | Chapter 8 | A ruler, a phone camera and a stopwatch |\n| How much vitamin C do fruit juices lose after a day in the open? | Chapter 6 | An iodine titration |"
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
    "md": "**Your project plan.** Write down: 1. your question in one sentence, 2. what you will change and what you will measure, 3. which programs from this book you will use, 4. what you predict and why, 5. one thing that your model ignores."
   },
   {
    "t": "note",
    "kind": "note",
    "title": "You finished",
    "md": "Ten chapters ago your first program added 11 and 12. You now have a set of tools that you ran, changed and understand. Save your notebooks, put them on GitHub or in your project file, and show somebody. The best way to find out what you know is to explain it."
   }
  ],
  "title": "Build your virtual lab",
  "question": "What will you make with everything you know?",
  "chem": "Bringing the toolkit together in one investigation",
  "python": "Turning functions into apps, testing, planning a project",
  "cbse": "Class XI and XII project work (10 periods, 4 marks in the practical exam)",
  "colour": "#30343f",
  "substance": "graphite",
  "time": "3 to 5 hours"
 }
];
