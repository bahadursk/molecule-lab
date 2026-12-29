"""Runs the Jupyter Book chapters and stores their results, so that the book builds without running code.
Usage: python src/execute.py   (needs requirements.txt)"""
import glob, os, pathlib, sys, tempfile
from concurrent.futures import ThreadPoolExecutor
import nbformat
from nbclient import NotebookClient

os.environ['MOLECULE_LAB_STATIC'] = '1'
root = pathlib.Path(__file__).resolve().parent.parent / 'jupyter-book' / 'chapters'

def run(f):
    nb = nbformat.read(f, 4)
    with tempfile.TemporaryDirectory() as d:
        NotebookClient(nb, timeout=120, allow_errors=True, resources={'metadata': {'path': d}}).execute()
    problems = []
    for c in nb.cells:
        if c.cell_type != 'code':
            continue
        c.metadata.pop('execution', None)
        first = c.source.split('\n')[0]
        if 'check' in c.metadata.get('tags', []):      # unfinished exercises fail by design
            c.outputs, c.execution_count = [], None
            continue
        if first.startswith('%%writefile'):
            c.outputs = []
        problems += [f'{first[:60]}: {o.ename}: {o.evalue}' for o in c.outputs if o.output_type == 'error']
        c.outputs = [o for o in c.outputs if not (o.output_type == 'stream' and (o.name == 'stderr' or 'pip install' in o.text or '\x1b[' in o.text or '/pip' in o.text))]
    nbformat.write(nb, f)
    return os.path.basename(f), problems

with ThreadPoolExecutor(3) as pool:
    results = list(pool.map(run, sorted(glob.glob(str(root / '*.ipynb')))))
for name, problems in results:
    print(name, 'ok' if not problems else problems)
sys.exit(any(p for _, p in results))
