# Levara sauna suite

The website of a private sauna suite beside a pool: https://levara-sauna.tenxor.sh (English and Thai).
Three doors, three temperatures. The visitor walks from the pool window through the infrared room to the hot room.

| | |
|---|---|
| Footprint | 2.95 x 4.62 m, 3.50 m high |
| Rooms | passage with the pool window, infrared room (45 to 60 °C), hot room with stones (75 to 90 °C) |
| Places | 10 people at most, 8 in comfort |
| Wood | hinoki, no varnish |

## Two versions of the design live here

- **v1.0** is the suite on the front page: `pool-view-dual-sauna-suite-design-specs.md`, most of `specifications/`, the four SVG drawings.
- **v4** is a later room planner study: 5.70 x 4.00 m, birch floor. `schedules/` (room, finish, material, equipment), `drawings/sauna-v4.pdf`, `floor-plans/sauna4.jpg`.
- The steam room PDF is a separate study.

## Change a page

The four pages are generated. The build needs Python 3 and cwebp (it makes the small stamp that stands in for each picture until it has come). Edit `build/`, then run:

```bash
python3 -B build/build.py            # writes index.html, index-th.html, docs.html, docs-th.html
python3 -B build/build.py OUT_DIR    # also copies everything that is published into OUT_DIR
python3 -B ~/ai/scripts/demo-site/demo_site.py update levara-sauna OUT_DIR    # publish, on m128
```

| File | What is in it |
|---|---|
| `build/words.py` | every sentence of the front page in English and Thai, with the source of each number |
| `build/drawings.py` | plan and section as SVG, drawn from the numbers of v1.0 |
| `build/library.py`, `build/markdown.py`, `build/thai.py` | the document page: Markdown files become tables; Thai text of schedules and calculations |
| `assets/walk.js`, `assets/suite.js`, `assets/library.js` | the walk; plan, section and evening planner; drawing viewer |
| `assets/air.js` | depth, hot air from 60 °C on, steam, leaves and pool water, drawn over the finished pictures by PixiJS with WebGPU. Without WebGPU, on a software graphics card, or with reduced motion, the plain pictures stay and nothing more is loaded. If the graphics card goes away, the plain picture stands at once and the layer comes back by itself, three times in a visit |
| `assets/pixi-*.js`, `build/pixi/` | the part of PixiJS that `air.js` uses, in one file under the name of its content, and how it is made and tested |
| `assets/people.js` | outlines of a standing and a seated person, traced once; `suite.js` scales them to the visitor's height |
| `assets/img/` | pictures as WebP, a wide and a tall version of each. The build adds `?v=` made from the content: browsers keep a picture for a day, and a changed one is fetched again |
| `assets/depth/` | one depth map per picture of the walk (red: near is bright, green: leaves, blue: what fills the strip that opens beside a frame). `build/depth.py` makes them from the raw maps in `build/depth/`. A new picture needs a new map, or none: then it stays flat |
| `docs/design-book/` | what the design is for and how it looks |

## The drawing layer: newer PixiJS, and its test

`build/pixi/pixi.lock.json` names the version, its source and the day it was checked. For a newer one change `package.json` there, then:

```bash
cd build/pixi && npm ci --ignore-scripts && node bundle.mjs    # writes assets/pixi-HASH.js and puts its name into assets/air.js
node air.test.mjs OLD_DIR NEW_DIR 1440x900 chromium            # two built folders; also 390x844, and webkit for Safari's engine
```

The test needs Playwright (`PLAYWRIGHT_AT` is a folder that has it) and a computer with a real graphics card. It walks through both folders with one clock and compares every room, the rings, the hot air, the steam and the room view point by point, then takes the graphics card away, removes WebGPU, asks for less motion, changes the window and measures the pace. `PLANT=hide`, `dead`, `gl`, `noback` or `run` puts a fault into the new folder: then it must say FAIL.

Two PDFs exist twice in `drawings/`: the names with spaces keep old GitHub links alive, the names without spaces are the published ones.
The pictures are visualisations made with AI over a scale model of v1.0. They are not photographs.
