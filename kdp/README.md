# The Amazon KDP and Indian print editions

One build makes every file from the same chapters as the website, so nothing is typed twice.

```bash
pip install -r kdp/requirements.txt          # also needs the Carlito, Inter, JetBrains Mono and DejaVu fonts
node src/build.js                            # refreshes book.json
node kdp/shots.js kdp/build/shots            # still pictures of the simulations (needs playwright-core and Chrome)
python kdp/build.py                          # or name parts: colour kindle black
```

| File in `kdp/build/` | For |
|---|---|
| `molecule-lab-paperback-colour.pdf` and `-colour-cover.pdf` | Amazon KDP paperback, 6 x 9 in, standard colour, white paper, no bleed |
| `molecule-lab-kindle.epub` and `molecule-lab-kindle-cover.jpg` | Amazon KDP eBook |
| `molecule-lab-paperback-black.pdf` and `-black-cover.pdf` | Indian printer, 6 x 9 in, black and white. The margins, spine and bleed follow Pothi.com's rules |

- Lines marked `CHECK` at the end of the build need a look: a screen-only sentence, or a replacement in `wording.json` that no longer matches its chapter.
- The spine width comes from the measured page count. Never reuse an old cover after the text changes.
- `front/` holds the copyright page and the print version of "How to Use This Book". The preface and appendices come from `jupyter-book/`.
- Chapter 8 uses random numbers with a fixed start, so its printed results are the same in every build.

## Two printers, two sets of rules

The colour paperback follows Amazon KDP's rules. The black and white one follows Pothi.com's: wider margins (`print-india.css`), greyscale pages, a CMYK cover with 0.2 inch bleed and a thinner spine (`PRINTER` in `cover.py`), and a title on the spine. The KDP cover has no spine text, because KDP flags it on a spine this thin, and no barcode box, because KDP prints its own. Ghostscript does the greyscale and CMYK conversion, so `gs` must be installed. `python kdp/check.py` checks page size, margins, letter size, picture resolution, fonts and cover size for both. `front/logo.png` is the website's logo drawn three times larger.
