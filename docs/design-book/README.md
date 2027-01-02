# Design book: Levara sauna suite

**Who it is for.** The owner of a house with a pool, and the people who will build the suite. The owner wants to feel it, the builder wants the numbers.
**One idea.** Three doors, three temperatures. On the plan every turn of the walk is a right turn, so the suite is a ring: pool, passage, infrared, hot, water, passage.
**One memorable moment.** You scroll and pass through the glass of each door. The figure climbs from 26 to 90 degrees; the light warms and the page falls silent. Heat rises: on a wide screen the figure floats from the bottom corner to the top one, and the stones stay free.

## Look

| | |
|---|---|
| Type | Anuphan, one family for Latin and Thai. Light 300 for headlines up to 6 rem, 200 for the temperature, 400 for text at 17 to 18 px |
| Colour | morning grey-green `#e4e9e7`, paper `#f3f6f4`, ink `#14201f`, deep pool `#17363c`, pool `#2f6f7a`, hinoki `#d9b382`, ember `#e2502a` (focus and route only), night `#120c09` |
| Heat | 26° `#c4dcdd`, 55° `#ecc88f`, 85° `#ea8f4b`: the same three colours in the plan, the evening bar and the figure |
| Pictures | photographic, eye height 1.55 m, one lens, blue hour outside and warm light inside. One scale model, so doors, benches and stones stay where the plan has them. No people |
| Slow line | until a picture has come, a soft stamp of it stands in its place (`tone` in `build/build.py`, 90 to 400 bytes each). Never a white or empty box, and never the text of a missing picture over the site name (screen readers still read it). The pictures of the walk load in its order (`bring` in `assets/walk.js`): the first one alone, then two rooms at a time. The walk has its full height in `site.css`, so the pictures far below wait |
| Turned phone | the visitor stays at the same step of the walk, or at the same line below it (`place` in `assets/walk.js`) |
| Small windows | 320 and 360 px wide: name, links and button stay on one line, in Thai too. A small phone on its side: no plan, a smaller figure, the title beside it |
| Quick hands | a second tap right after the last turn does nothing. Page keys and the finger always stop a running step |
| Shape | square corners, no cards, no icons, no shadows. Full-bleed pictures beside quiet flat colour |
| Edges | one margin, `--gap`: headings, the plan, the section and the loose pictures start or end on it. Full pictures touch the edge of the screen. Nothing stops in between |
| Words | short and plain. The number first, then what it means for the body |
| Line ends | no line ends inside a Thai word or between a number and its unit. `build/build.py` keeps the rule and the words (`nb`, `LOAN`, `OWN`); a new text may need a new word there |
| Contrast | text on a picture is measured against the worst twentieth of what lies under it (dark edges count, text shadows do not): 4.5, large text 3 |

## Screens, and what a visitor can do there

1. **The walk** (8 pictures, wide and tall): scroll, tap the button, or use the arrow keys. A small plan shows where you stand. The view follows the pointer a little; the water takes rings from your hand, the hot air stirs.
2. **What your hands meet**: handle, boards, floor, towel. Point or press, and the picture comes closer at that place.
3. **The stones**: tap a stone or the button; steam rises where the water fell and you hear it.
4. **The plan**: tap a room; its picture and its measures open. Drawn from v1.0.
5. **Stand in it**: set your height, choose the upper bench; two people, drawn as outlines at true scale, stand and sit, with the air above the head in centimetres.
6. **An evening**: choose when the first heat starts; the light over the pool and five steps follow, with minutes and their sources. Names and times stand above their blocks, joined by a thin line, so a block of five minutes stays readable. First visit and cool-down can be changed.
7. **The library** (`docs.html`): enlarge ten drawings (drag, wheel, pinch, keys), read 18 documents with real tables, download PDFs with their size.

On a phone: own tall pictures (the infrared room shows its corner with a panel, the hot room its stones: `object-position` in `site.css`, which `air.js` reads), figure and plan at the top, words and button at the bottom, the evening as a column with its heading on the water, so both doors stay free, the section cropped to the person. The dot in the evening's list is the dot in its plan.

## Motion

- **The way in** is one picture from the pool to the first door: the window frame passes, the wall behind it stays sharp, and the light changes as the eye gets used to it. The wall is the picture of door one itself, kept in two lights with the same geometry, so nothing jumps when the room begins. The same wall stands behind the window in all four pool pictures.
- **A door** opens outward, as the documents ask for safety. The leaf shows only inside its frame, so nothing hangs over the wall.
- **A turn** is one pan of 700 ms from wall to wall. The two pictures are two sides of one room and meet in a corner. It blurs sideways, never fades, and cannot stop half way.
- **Words** wait until the picture stands, then come in 220 ms.
- **Heat** is felt from 60 degrees on: the air shimmers, the edges of the picture warm up, steam moves over the stones.
- **Depth**: near things move against far things, with the pointer, with a finger, and slowly by themselves. The wall with the door stands still, so the door fits its frame. The move stops as soon as the walk goes on.
- **Without a graphics card**, or when it goes away in the middle of a visit, the finished picture stands at once; the layer comes back by itself. Nobody sees a black or empty stage.
- With reduced motion the eight pictures change without any of this.

## Never

A menu bar full of links, badges, icon grids, rounded cards, gradients as decoration, small capitals above headlines, two type families, claims the documents do not carry.

## References

- [NCDA](https://refero.design/styles/fa76fccf-223e-44a8-9c8b-c220e5379f06): architecture first, words second
- [Josephmark](https://refero.design/styles/8325ac5f-c044-4b27-98fb-b16b09a75a00): one large light grotesque does all the work
- [Unknown Untitled](https://refero.design/styles/27cdae81-bc01-4303-8d7c-76e2a229da51): dark, quiet, full picture
- [KOBU](https://mobbin.com/sites/sections/79b3c5a4-83c8-46f4-a63a-fcd4697964cd) and [Co_Mory Sacko](https://mobbin.com/sites/sections/96a5a485-2b70-48b4-b3d4-f6e94e1cbc25): one picture, one sentence

## Known limits

The passage temperature of 26 °C, the exact place of door D2, the wall thickness and the window edges are our reading; the page says so. The cool-down minutes are the visitor's choice, because no source we read gives a number.
