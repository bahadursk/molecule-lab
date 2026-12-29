# The Molecule Lab: Learning Chemistry by Coding in Python

```{image} _static/idea_table.png
:alt: "Periodic Table of the Molecule Lab: coloured tiles for every idea and tool in the book, such as loops, molar mass, gas laws, titration, random numbers and RDKit, each labelled with the chapter that introduces it"
:width: 100%
```

## An interactive chemistry book for Classes 11 and 12

*The Molecule Lab* teaches school chemistry and Python together. Each chapter opens with a mystery from everyday life, such as why a packet of chips swells on the road to Leh. You then write the program that solves it. No coding experience is needed. The programs are short, and each one is explained in plain words. Your first program describes a sodium atom, and your last is a virtual laboratory that you designed.

Every chapter is a Jupyter notebook. You can read it here, or run, edit and break the code yourself in either of two free tools:

- **Jupyter Notebook**, on your own computer. Your work stays with you, and after the set-up most chapters need no internet. This is the tool that working scientists use. [Start with Jupyter Notebook](front/jupyter_notebook.md), or <a href="notebooks/molecule-lab-notebooks.zip" download>download all ten chapters</a>.
- **Google Colab**, in your browser. There is nothing to install, but you need a Google account and an internet connection.

Both open the same notebooks. The two buttons are at the top of every chapter.

There is also an <a href="interactive/index.html">**interactive edition**</a> with ten simulations. It runs Python inside your browser, even without internet.

## Who this book is for

| Reader | Start at | Typical path |
|---|---|---|
| Class 11 students | Chapter 1 | Parts I to III in order, alongside your textbook |
| Class 12 students | Chapter 1, quickly | Chapters 1 to 4 for the Python, then Chapter 6 (kinetics) and a project from Chapter 10 |
| JEE and NEET students | Chapter 2 | the graded exercises, and the exam links in each chapter |
| Teachers | [For Teachers](appendices/A4_teachers.md) | each chapter is one or two lessons, with checks and solutions |

Every chapter carries a level badge:

```{admonition} 🟢 Beginner · Class 11
:class: level-1
Short programs and core syllabus chemistry.
```
```{admonition} 🟡 Intermediate · Classes 11 and 12
:class: level-2
Longer programs that build on earlier chapters.
```
```{admonition} 🔴 Challenge · projects and beyond the syllabus
:class: level-3
Bigger ideas, for project work and curious readers.
```

## What makes this book different

- **Built for the school syllabus.** Each chapter names the CBSE Chemistry (043) unit it covers for 2026-27.
- **Chemistry first.** Every Python idea arrives because a chemical question needs it.
- **Indian kitchens, roads and railways.** The examples are gas stoves, vinegar, tadka, thermite welding and mountain roads.
- **You find out at once.** A check cell after every task tells you whether your code works, and gives a hint if it does not.
- **It works without internet.** The interactive edition is a single file that fits on a pen drive.

## Organisation of the book

The book has ten chapters in four parts. Read Part I first, and after that follow your interests. Each chapter answers one question and ends with a **Summary**, **Further reading** and graded **Exercises** (★ to ★★★) with worked solutions in drop-downs.

<div class="book-map">
<section class="map-part map-teal">
<div class="map-head"><span class="map-tag">Part I</span><strong role="heading" aria-level="3">Atoms, Formulas and Equations</strong><span class="map-about">Start here. These chapters teach the Python that the rest of the book uses.</span></div>
<a class="map-row" href="chapters/chapter-01.html"><span class="map-num">1</span><span class="map-text"><b>Atoms as data</b><span>How did Mendeleev describe an element nobody had found?</span><small><i>Chemistry</i> atomic structure, periodic trends</small><small><i>Python</i> variables, lists, loops</small></span><span class="map-level level-1">Beginner</span></a>
<a class="map-row" href="chapters/chapter-02.html"><span class="map-num">2</span><span class="map-text"><b>The molar mass machine</b><span>How many molecules are in one paracetamol tablet?</span><small><i>Chemistry</i> moles, percentage composition</small><small><i>Python</i> naming values, dictionaries</small></span><span class="map-level level-1">Beginner</span></a>
<a class="map-row" href="chapters/chapter-03.html"><span class="map-num">3</span><span class="map-text"><b>Teaching Python to balance</b><span>Why does a gas stove burn blue on some days and yellow on others?</span><small><i>Chemistry</i> balancing equations, combustion</small><small><i>Python</i> true or false, loops inside loops</small></span><span class="map-level level-2">Intermediate</span></a>
<a class="map-row" href="chapters/chapter-04.html"><span class="map-num">4</span><span class="map-text"><b>The limiting reagent</b><span>How do you weld a railway line where there is no electricity?</span><small><i>Chemistry</i> mole ratios, percentage yield</small><small><i>Python</i> decisions with if and else</small></span><span class="map-level level-1">Beginner</span></a>
</section>
<section class="map-part map-violet">
<div class="map-head"><span class="map-tag">Part II</span><strong role="heading" aria-level="3">Gases, Rates and Equilibrium</strong><span class="map-about">Draw graphs and simulate how things change.</span></div>
<a class="map-row" href="chapters/chapter-05.html"><span class="map-num">5</span><span class="map-text"><b>Gas laws you can push</b><span>Why does a packet of chips swell up on the road to Leh?</span><small><i>Chemistry</i> gas laws, real gases</small><small><i>Python</i> your own functions, graphs</small></span><span class="map-level level-1">Beginner</span></a>
<a class="map-row" href="chapters/chapter-06.html"><span class="map-num">6</span><span class="map-text"><b>Racing reactions</b><span>Why does milk spoil overnight in May but last for days in the fridge?</span><small><i>Chemistry</i> rate laws, half-life, Arrhenius equation</small><small><i>Python</i> small steps, while loops</small></span><span class="map-level level-2">Intermediate</span></a>
<a class="map-row" href="chapters/chapter-07.html"><span class="map-num">7</span><span class="map-text"><b>pH and the perfect drop</b><span>Is the vinegar in your kitchen as strong as its label says?</span><small><i>Chemistry</i> pH, titration, buffers</small><small><i>Python</i> logarithms, guess and halve</small></span><span class="map-level level-2">Intermediate</span></a>
</section>
<section class="map-part map-amber">
<div class="map-head"><span class="map-tag">Part III</span><strong role="heading" aria-level="3">Down to the Molecules</strong><span class="map-about">See what single molecules do, and what shape they have.</span></div>
<a class="map-row" href="chapters/chapter-08.html"><span class="map-num">8</span><span class="map-text"><b>Particles in a box</b><span>If gas molecules fly at 500 m/s, why does the smell of tadka take a minute to reach you?</span><small><i>Chemistry</i> kinetic theory, diffusion</small><small><i>Python</i> counting, random numbers</small></span><span class="map-level level-2">Intermediate</span></a>
<a class="map-row" href="chapters/chapter-09.html"><span class="map-num">9</span><span class="map-text"><b>Seeing molecules</b><span>Water and carbon dioxide both have three atoms. Why is one a liquid and the other a gas?</span><small><i>Chemistry</i> VSEPR shapes, polarity</small><small><i>Python</i> simple geometry, 3D views</small></span><span class="map-level level-2">Intermediate</span></a>
</section>
<section class="map-part map-rose">
<div class="map-head"><span class="map-tag">Part IV</span><strong role="heading" aria-level="3">Your Own Laboratory</strong><span class="map-about">Put your programs together and plan an investigation.</span></div>
<a class="map-row" href="chapters/chapter-10.html"><span class="map-num">10</span><span class="map-text"><b>Build your virtual lab</b><span>What will you make with everything you know?</span><small><i>Chemistry</i> your own project</small><small><i>Python</i> apps with sliders, testing</small></span><span class="map-level level-3">Challenge</span></a>
</section>
<section class="map-part map-grey">
<div class="map-head"><strong role="heading" aria-level="3">Appendices</strong><span class="map-about">Look things up whenever you need them.</span></div>
<a class="map-row" href="appendices/A1_cheatsheets.html"><span class="map-num">A</span><span class="map-text"><b>Python cheat sheets</b><span>Python and graphs on one page, with common errors</span></span></a>
<a class="map-row" href="appendices/A2_glossary.html"><span class="map-num">B</span><span class="map-text"><b>Glossary</b><span>Chemistry and programming terms</span></span></a>
<a class="map-row" href="appendices/A3_data.html"><span class="map-num">C</span><span class="map-text"><b>Data and constants</b><span>The numbers used in the book, and where they come from</span></span></a>
<a class="map-row" href="appendices/A4_teachers.html"><span class="map-num">D</span><span class="map-text"><b>For teachers</b><span>Syllabus map, lesson plan and marking</span></span></a>
<a class="map-row" href="appendices/A5_references.html"><span class="map-num">E</span><span class="map-text"><b>References</b><span>Sources and further reading</span></span></a>
</section>
</div>

## Copyright

This book is © 2026 Dr. Bahadur Sk. All rights reserved.

## How to cite this book

> Sk, B. (2026). *The Molecule Lab: Learning Chemistry by Coding in Python* [Interactive book].

```bibtex
@book{sk2026moleculelab,
  author = {Sk, Bahadur},
  title  = {The Molecule Lab: Learning Chemistry by Coding in Python},
  year   = {2026}
}
```
