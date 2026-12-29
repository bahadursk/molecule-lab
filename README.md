# The Molecule Lab

![Periodic Table of the Molecule Lab](jupyter-book/_static/idea_table.png)

**[Read the book online](https://bahadursk.github.io/molecule-lab/intro.html)** · [Interactive edition with simulations](https://bahadursk.github.io/molecule-lab/interactive/index.html)

By Dr. Bahadur Sk. Learning chemistry by coding in Python: ten chapters for Classes 11 and 12, matched to the CBSE Chemistry (043) syllabus for 2026-27.

| Folder | What is in it |
|---|---|
| `offline/molecule-lab-offline.html` | The interactive book in one file. Download it and open it in a browser. It needs no internet and no installation. |
| `jupyter-book/` | The Jupyter Book edition, set up like [Coding Molecules](https://bahadursk.github.io/molecules-data-python/intro.html). Every program's results are stored in it. |
| `notebooks/` | One notebook per chapter for students, for Jupyter Notebook or Google Colab. |
| `site/` | The interactive book as a website folder. |
| `src/` | The source. The chapters are the text files in `src/ch/`. The summaries, AI corners and graded exercises are in `src/extra/`. |
| `tests/` | Runs every program, exercise and solution in the book. |

## Build the Jupyter Book

You need Python 3.12 or later.

```bash
pip install -r requirements.txt
jupyter-book build jupyter-book   # makes the website in jupyter-book/_build/html
```

Open `jupyter-book/_build/html/intro.html` in a browser. The interactive book is copied into its `interactive` folder.

GitHub also builds the website after every push to `main` and puts it online.

## Run a chapter

**Jupyter Notebook:** the first time, install it with the libraries. Then start it inside the `notebooks/` folder:

```bash
pip install notebook numpy matplotlib ipywidgets py3Dmol rdkit
cd notebooks
jupyter notebook
```

**Google Colab:** press the Google Colab button at the top of any chapter [online](https://bahadursk.github.io/molecule-lab/intro.html).

## Change the book

Edit a chapter in `src/ch/` or its exercises in `src/extra/`. You need Node.js 22 or later. Then:

```bash
node src/build.js           # rebuilds the website, offline file and notebooks
python src/execute.py       # runs the Jupyter Book chapters and stores the results
python tests/test_code.py   # checks solutions, unfinished answers and exercise results
```

`node src/build.js` clears the stored results in `jupyter-book/chapters/`, so always run `execute.py` after it. The front pages and appendices are ordinary Markdown files in `jupyter-book/`. `node src/tools/make_art.js` redraws the logo and the title picture.

The figures are drawn by code. `python src/tools/make_figures.py` writes `src/figures/*.svg` and `node src/tools/make_pngs.js` makes the copies for the student notebooks. A chapter shows a figure with a `::: figure name` block that holds an `alt:` line and a caption. All drawings, including the characters Tara and Moli, were made for this book, and every figure must also be readable in black and white.

## Software inside

The interactive book runs Python with [Brython](https://brython.info) 3.15.1 (BSD licence, in `vendor/`), with three small number-formatting fixes described in `src/patch_brython.py`. It includes book-sized versions of numpy and matplotlib that cover the commands used in the chapters.

No licence has been chosen for the book's own text and code yet, so all rights stay with the author.
