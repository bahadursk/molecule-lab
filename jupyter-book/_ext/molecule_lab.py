"""Small additions to the website.

* The Colab, Binder and download buttons use the clean student notebooks in
  notebooks/, not the Jupyter Book page source, which contains box markup that
  Jupyter Notebook and Colab cannot show.
* After the build, the student notebooks (single and as one zip file) are
  copied into notebooks/ and the interactive edition into interactive/.
"""
import re
import shutil
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]


def student_url(url):
    if "colab.research.google.com" in url:
        return url.replace("/jupyter-book/chapters/", "/notebooks/")
    if "mybinder.org" in url:
        return url.replace("urlpath=lab/tree/jupyter-book/chapters/", "urlpath=tree/notebooks/")
    return re.sub(r"^.*_sources/chapters/(chapter-\d+\.ipynb)$", r"../notebooks/\1", url)


def student_notebook(app, pagename, templatename, context, doctree):
    def fix(items):
        for item in items:
            if isinstance(item, dict):
                if item.get("url"):
                    item["url"] = student_url(str(item["url"]))
                fix(item.get("buttons", []))
    fix(context.get("header_buttons", []))


def copy_extras(app, exception):
    if exception is not None or app.builder.format != "html":
        return
    out = Path(app.outdir)
    shutil.copytree(ROOT / "site", out / "interactive", dirs_exist_ok=True)
    (out / "notebooks").mkdir(exist_ok=True)
    with zipfile.ZipFile(out / "notebooks" / "molecule-lab-notebooks.zip", "w", zipfile.ZIP_DEFLATED) as z:
        for nb in sorted((ROOT / "notebooks").glob("*.ipynb")):
            shutil.copy(nb, out / "notebooks")
            z.write(nb, f"molecule-lab-notebooks/{nb.name}")


def no_second_number(app, config):
    config.numfig = False       # captions already carry their number (Figure 3.1)


def setup(app):
    app.connect("config-inited", no_second_number, priority=900)
    app.connect("html-page-context", student_notebook, priority=900)
    app.connect("build-finished", copy_extras)
    return {"parallel_read_safe": True}
