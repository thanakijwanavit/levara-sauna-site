# 1 January 2027: the moving layer is drawn with PixiJS on WebGPU

## The question
Hot air, steam, pool water, leaves and the depth under the hand were drawn by `assets/air.js` with WebGL 2. The owner's rule of 31 December 2026 is: web graphics use WebGPU only, PixiJS for everything flat. This page has no 3D scene, it moves finished pictures, so PixiJS it is.

## What was possible
1. Write the two drawing programs straight against WebGPU, without a library. Smallest download, but own code for pictures, uniforms and a lost device.
2. The whole PixiJS package. 230 KB more on the line, and it opens a WebGL context by itself to ask what the computer can do.
3. PixiJS 8.24.0 cut down to its WebGPU side, as one file with its hash in its name.

## Chosen: 3
67 KB on the line (brotli). It is fetched only when a place with a moving layer comes near and never with reduced motion. `build/pixi/` makes the file again, byte for byte; `pixi.lock.json` names version, commit and source.

## What was learned
- PixiJS throws a picture away that was not drawn for a minute, also when it cannot be loaded again. `gcActive: false` keeps it.
- PixiJS asks for a small WebGL context when it starts. The bundle answers that question itself.
- A graphics device that is lost does not come back by itself, as it did with WebGL. The layer asks for another one, three times in a visit; the finished picture stands there meanwhile.
- Where an edge of the depth map runs exactly through a point of the screen, the two shader languages round differently: 3 of 3 million points on one phone-sized picture in Safari's engine.
- A test clock has to drive the time stamps of the animation frames too. Else no step of the walk ends, and "both pages are the same" proves nothing. The test names the room that was reached.

## How it was checked
`build/pixi/air.test.mjs` compares the old page and the new one at the same moments: seven rooms by the page's own button, rings on the water, steam .4, 1.6 and 4 seconds after a press, a resize, a hidden page, a lost device, no WebGPU, a card reckoned in software, reduced motion, the Thai page, and how even the pictures come. Chromium and Safari's engine, 1440x900, 390x844 and 844x390. Five faults planted on purpose are all found. Somebody other than the builder ran it and looked at 62 pairs of pictures before the release.

Pictures that took longer than 25 ms while scrolling the whole page, old and new on the same computer:

| Window | WebGL 2 | WebGPU |
|---|---|---|
| 1440x900 | 4 of 1,420, longest 200 ms | 0 of 1,442, longest 17 ms |
| 390x844 | 3 of 1,431, longest 167 ms | 1 of 1,441, longest 33 ms |

## What follows
- A browser without WebGPU shows the finished pictures without movement. There is no second way with WebGL.
- Way back: publish the folder that `build/build.py` makes from commit d6862ef.
- Not tested: a real phone, a Windows computer.
