# Your First Jupyter Notebook

A Jupyter notebook is a lab record that can calculate. Your notes, your code, your graphs and your results sit together on one page, in the order you did them. Scientists use notebooks to analyse data and to show others exactly how they reached a result. Everything you learn here will still be useful at university.

```{image} ../_static/jupyter_notebook.png
:alt: A chapter of this book open in Jupyter Notebook, with a program, its printed result and a graph below it
:width: 100%
```

## Install it once

You need a computer with Windows, macOS or Linux, and an internet connection for this step. If it is a family or school computer, ask before you install software.

1. Download and install [Miniforge](https://conda-forge.org/download/), which gives you Python. Accept the choices it suggests.
2. Open its terminal. On Windows, open the Start menu and choose **Miniforge Prompt**. On macOS or Linux, open **Terminal**.
3. Copy this line into the terminal and press Enter. It installs Jupyter Notebook and the libraries used in this book.

```bash
pip install notebook numpy matplotlib ipywidgets py3Dmol rdkit
```

## Open a chapter

1. Download <a href="../notebooks/molecule-lab-notebooks.zip" download>all ten chapters</a> and unzip the file. Put the `molecule-lab-notebooks` folder in your home folder, next to Documents and Downloads.
2. In the same terminal, type this and press Enter:

```bash
jupyter notebook
```

3. Jupyter opens in your web browser and shows your files. Open the `molecule-lab-notebooks` folder, then `chapter-01.ipynb`.

Leave the terminal window open while you work, because it is running Jupyter. Next time, you only need steps 2 and 3.

## Five things to know

| To do this | Do this |
|---|---|
| Run a cell and move to the next | **Shift + Enter** |
| Change a program | Click in the cell, type, and run it again |
| Add a cell of your own | Press **Esc**, then **B** |
| Write notes in a cell | Press **Esc**, then **M**, type your notes, and run the cell |
| Save | **Ctrl + S**, or **Cmd + S** on a Mac |

Run the cells from top to bottom. A later cell often uses names that an earlier one made.

## Keep a lab record

Save a copy of each chapter under your own name with **File > Save Notebook As**. Before you hand it in, choose **Kernel > Restart Kernel and Run All Cells**. If every cell still works, someone else can repeat your work. That is what makes a result scientific. The check cells of exercises you have not finished will show an error, which is expected.

## If something goes wrong

| What you see | What to do |
|---|---|
| `ModuleNotFoundError` | A library is missing. Run the `pip install` line above again, then restart the kernel |
| `NameError` | An earlier cell has not been run. Choose **Run > Run All Above Selected Cell** |
| `[*]` stays beside a cell | The program is still running. Press the square **stop** button to end it |
| `jupyter` is not recognised | You are in a different terminal. On Windows, open **Miniforge Prompt** |
| A 3D molecule does not appear | The 3D viewer needs an internet connection |
