# Levara sauna site: notes for agents

Read `README.md` first (what the suite is, the two versions, how to build), then `docs/design-book/README.md`.

- **Never edit `index.html`, `index-th.html`, `docs.html` or `docs-th.html` by hand.** They are written by `python3 -B build/build.py`. The pages need no packages and no bundler; Python 3 and cwebp. Only the one library file, `assets/pixi-*.js`, is made from a package, in `build/pixi/`.
- **Truth**: the front page shows design v1.0 (2.95 x 4.62 x 3.50 m). Every number in `build/words.py` and `build/drawings.py` comes from `pool-view-dual-sauna-suite-design-specs.md` or `specifications/`. Do not mix in numbers of the v4 study (5.70 x 4.00 m). What the documents leave open is said to be open.
- **Both languages always**: a new sentence is a pair (English, Thai) in `build/words.py` or `build/library.py`. A changed schedule or calculation needs its Thai text in `build/thai.py`; the build stops with "no Thai for" when one is missing.
- **Type and colour** are variables at the top of `assets/site.css`. One family, Anuphan, hosted in `assets/fonts/` with its licence. Nothing is loaded from another server.
- **Pictures of the walk** all come from one scale model. The door and window positions in `assets/walk.js` (percent of the picture) belong to these pictures: a new picture needs the door at the same place, or new numbers.
- Reading text is at least 17 px, nothing is under 13 px, contrast at least 4.5:1. Motion uses transform and opacity only, and everything works with reduced motion and with the keyboard.
- **The moving layer** (`assets/air.js`) draws with PixiJS on WebGPU only, never WebGL. The finished pictures always stand under it, so the page is whole without it. After a change run `build/pixi/air.test.mjs` against the published folder, also with a planted fault.
- Units: metres, centimetres and millimetres, °C, kW, Thai baht.
- Old addresses stay alive: the four pages, all Markdown files, PDFs, SVGs and photos. The pages forward from github.io to levara-sauna.tenxor.sh.
