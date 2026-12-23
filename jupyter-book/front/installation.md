# Getting Python Running

## Option 1: the interactive edition (nothing to install, no internet)

Open the <a href="../interactive/index.html">interactive edition</a> and press **Run** under any program. To use it offline, download <a href="../interactive/molecule-lab-offline.html" download>the one-file version</a>. You can carry it on a pen drive and open it in Chrome, Edge or Firefox.

## Option 2: Google Colab (nothing to install)

Click the 🚀 rocket icon at the top of any chapter and choose **Colab**. You need a Google account and an internet connection. Colab already has NumPy and matplotlib, and the notebooks install the molecule viewer when they need it.

## Option 3: on your own computer

1. Install [Miniforge](https://github.com/conda-forge/miniforge), a free distribution of Python.
2. In its terminal, run:

```bash
pip install jupyterlab numpy matplotlib ipywidgets py3Dmol rdkit
jupyter lab
```

3. Download a chapter with the ⬇️ button at the top of its page. Open it and run each cell with **Shift + Enter**.

If you are using a family or school computer, ask before you install software.

## Checking your setup

```python
import numpy, matplotlib
print("NumPy", numpy.__version__, "is ready")
```
