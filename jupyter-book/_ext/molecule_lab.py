"""Two small additions to the website.

* The Colab button opens the clean student notebook in notebooks/, not the
  Jupyter Book page source, which contains box markup that Colab cannot show.
* The interactive edition is copied into interactive/ after the build.
"""
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]


def student_notebook(app, pagename, templatename, context, doctree):
    def fix(items):
        for item in items:
            if isinstance(item, dict):
                if "colab.research.google.com" in str(item.get("url", "")):
                    item["url"] = item["url"].replace("/jupyter-book/chapters/", "/notebooks/")
                fix(item.get("buttons", []))
    fix(context.get("header_buttons", []))


def copy_interactive(app, exception):
    if exception is None and app.builder.format == "html":
        shutil.copytree(ROOT / "site", Path(app.outdir) / "interactive", dirs_exist_ok=True)


def setup(app):
    app.connect("html-page-context", student_notebook, priority=900)
    app.connect("build-finished", copy_interactive)
    return {"parallel_read_safe": True}
