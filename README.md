# The Molecule Lab

![Periodic Table of the Molecule Lab](jupyter-book/_static/idea_table.png)

Learning chemistry by coding in Python: ten chapters for Classes 11 and 12, matched to the CBSE Chemistry (043) syllabus for 2026-27.

| Folder | What is in it |
|---|---|
| `offline/molecule-lab-offline.html` | The interactive book in one file. Download it and open it in a browser. It needs no internet and no installation. |
| `jupyter-book/` | The Jupyter Book edition, set up like [Coding Molecules](https://bahadursk.github.io/molecules-data-python/intro.html). Every program's results are stored in it. |
| `notebooks/` | One notebook per chapter for students, for Google Colab or Jupyter. |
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

GitHub also builds it after every push. Open the **Actions** tab, choose the latest run, and download `molecule-lab-website`. Unzip it and open `intro.html`.

## Open a chapter in Colab

Go to https://colab.research.google.com, choose **File > Open notebook > GitHub**, and tick **Include private repos**. After you sign in to GitHub, pick this repository and a file from `notebooks/`. Students cannot open notebooks from a private repository, so send them the `.ipynb` files, or make the repository public when you are ready.

## Change the book

Edit a chapter in `src/ch/` or its exercises in `src/extra/`. You need Node.js 22 or later. Then:

```bash
node src/build.js           # rebuilds the website, offline file and notebooks
python src/execute.py       # runs the Jupyter Book chapters and stores the results
python tests/test_code.py   # checks solutions, unfinished answers and exercise results
```

`node src/build.js` clears the stored results in `jupyter-book/chapters/`, so always run `execute.py` after it. The front pages and appendices are ordinary Markdown files in `jupyter-book/`. `node src/tools/make_art.js` redraws the logo and the title picture.

## Publishing it

GitHub Pages needs a public repository, or a paid GitHub plan for a private one. The Colab, Binder and Live Code buttons also need a public repository before they work for readers. The website folder from the Actions tab works on any static host.

## Software inside

The interactive book runs Python with [Brython](https://brython.info) 3.15.1 (BSD licence, in `vendor/`), with three small number-formatting fixes described in `src/patch_brython.py`. It includes book-sized versions of numpy and matplotlib that cover the commands used in the chapters.

No licence has been chosen for the book's own text and code yet, so all rights stay with the author.
