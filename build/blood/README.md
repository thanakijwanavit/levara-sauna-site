# Levara sauna R087

Base 383b4a4 matches the published English and Thai pages, walk, air, suite and viewer.
Keep the four documents, original eight shots, room controls, labels, keyboard
and pointer navigation, reduced motion, drawing focus return and PixiJS 8.24.0
WebGPU layer. Pool effects begin automatically. The scroll and button tour
must still answer the visitor. No saved state added.

From the repository root on the build Mac, run `sh build/blood/build.sh`
with BLOOD_TOOLS set to the directory containing blood, std-store and bin
(Blood 037eb2aa, WASI SDK 35). Run `node build/blood/check.mjs` for
boundary, motion, schedule, height and zoom equivalence. The unported tree
fails this check because assets/sauna.js does not exist.

Run blood-port's `./bloodport compare ORIGINAL CANDIDATE` against the two
served folders at 390 and 1440. Inspect the pictures and transferred bytes,
first picture, motion and WebGPU draws. Also run the existing
`node build/pixi/air.test.mjs ORIGINAL_DIR . 390x844 chromium` and repeat
at 1440x900. Compare the two builds on one machine, with identical network
conditions. Require all eight views, Thai, return, device loss, fallbacks
and timing. Keep the public original unchanged.

Install the pinned minifier with `npm ci --prefix build/pixi`. The staged walk and viewer each include the compiled module, saving a separate request.
Use `node build/blood/stage.mjs ORIGINAL_DIR NEW_EMPTY_PATH` to stage the
exact upload. It checks all four documents against the reference and keeps
the public technical files at their original addresses. Never publish the
checkout or the build directory. Run
`node build/blood/compare.mjs ORIGINAL_DIR STAGED_DIR BLOOD_PORT_DIR` with
the dependencies installed in BLOOD_PORT_DIR. The ephemeral test listener
binds only to loopback and closes on exit. The pool probe checks real water
pixels and hardware draw calls before input, even when the generic report
detects the lower evening planner's Play button.
