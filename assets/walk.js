// The walk: eight pictures of one suite on a pinned stage, driven by the scroll position.
// All pictures come from one scale model, so doors sit where the plan has them. That lets the
// camera pass through a door: the door glass becomes a window that grows over the screen.
(() => {
  const root = document.documentElement, walk = document.querySelector(".walk")
  const stage = walk.querySelector(".stage"), scenes = [...stage.querySelectorAll(".scene")]
  const says = scenes.map((s) => s.querySelector(".say")), clips = scenes.map((s) => s.querySelector(".clip")), cams = scenes.map((s) => s.querySelector(".cam"))
  const facade = stage.querySelector(".facade"), veil = stage.querySelector(".veil.heat"), cut = stage.querySelector(".veil.cut")
  const head = stage.querySelector(".head"), mini = stage.querySelector(".mini"), me = mini.querySelector(".me"), gauge = stage.querySelector(".gauge"), temp = gauge.querySelector("output")
  const next = stage.querySelector(".next"), plan = stage.querySelector(".to-plan")
  const calm = matchMedia("(prefers-reduced-motion: reduce)"), inner = stage.querySelector(".inner"), lights = inner.querySelectorAll("img") // the wall as seen from the pool, and in the light of the passage
  const world = document.createElement("div"), glow = stage.querySelector(".glow"), scrim = stage.querySelector(".scrim"); world.className = "world" // holds all pictures, so that one blur can cover a turn
  stage.prepend(world); world.append(...scenes, facade, ...stage.querySelectorAll(".leafcam"))
  stage.append(...says) // above the shade, which lies over all pictures

  // Door glass in percent of the picture: left, top, right, bottom. Pane: the window pane in front of door one. Wall: the wall behind the window, which is made from the picture of door one.
  const wide = { ratio: 1672 / 941, pool: [35.7, 45.56, 42.05, 78.78], pane: [34.39, 24.55, 43.48, 71.63], wall: [17.997, 18.278, 77.173, 88.83],
    1: [41.75, 15.7, 58.35, 93.8], 3: [42.05, 15.5, 57.85, 92], 5: [40.25, 13.6, 56.95, 93.2] }
  const tall = { ratio: 1024 / 1536, pool: [24.28, 44.23, 35.71, 66.65], pane: [18.65, 29.95, 38.38, 61.5], wall: [12.891, 26.042, 87.109, 76.526],
    1: [30.5, 21.4, 69.2, 89.1], 3: [33.4, 22.6, 66.6, 83.7], 5: [30.5, 20.3, 64.4, 85.8] }
  const one = { wide: [42.11, 13.71, 57.89, 96.19], tall: [32.31, 19.47, 67.69, 88.86] }
  const leafs = { 1: { hinge: 0, turn: -104 }, 3: { hinge: 1, turn: 104 }, 5: { hinge: 0, turn: 76 } }

  // Pictures come in the order of the walk: the first one has a slow line to itself, then two rooms are under way at a time, so the line never rests. What the visitor reaches sooner comes at once.
  const parts = scenes.map((s, i) => i ? [s, ...stage.querySelectorAll(`.leafcam[data-i="${i}"]`)] : [cams[0].firstElementChild]); parts[1].unshift(facade, inner)
  const load = (i) => parts[i].forEach((e) => e.classList.remove("later")), there = (img) => img.complete && img.naturalWidth > 0
  const come = (i) => Promise.all(parts[i].flatMap((e) => [...e.querySelectorAll("img")]).filter((m) => !m.complete).map((m) => new Promise((done) => { m.addEventListener("load", done); m.addEventListener("error", done) })))
  const bring = async () => {
    let before
    for (const i of parts.keys()) { load(i); const here = Promise.race([come(i), new Promise((done) => setTimeout(done, 4000))]).then(() => paint(true)); await (before || here); before = here }
  }

  // hold = standing still, then the way on to the next picture
  const temps = [26, 26, 55, 60, 90, 90, 26, 26]
  const ways = ["dolly", "door", "turn", "door", "turn", "door", "turn"]
  const LEN = { dolly: 1.7, door: 1.5, turn: 0.4 }, HOLD = 0.6, PACE = { dolly: 2500, door: 1900 }, TURN = 700 // screens to scroll; milliseconds after a tap; a turn always takes 700 ms
  const track = []
  let total = 0
  scenes.forEach((_, i) => {
    track.push({ kind: "hold", i, from: total, to: total += i ? HOLD : 0.06 })
    if (ways[i]) track.push({ kind: ways[i], i, from: total, to: total += LEN[ways[i]] })
  })
  // Where the visitor stands (metres along the suite, metres from the pool wall) and looks (degrees).
  const spots = [[2.31, -0.95, -90], [1.12, 0.42, -90], [1.12, 1.75, -90], [1.9, 1.98, 0], [3.0, 1.95, 0], [3.5, 1.95, 90], [3.5, 0.55, 90], [2.7, 0.5, 180]]

  const mix = (a, b, t) => a + (b - a) * t
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
  const part = (v, a, b) => clamp((v - a) / (b - a))
  const soft = (t) => t * t * (3 - 2 * t)
  const rush = (t) => t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2
  let W = 1, H = 1, g = wide, name = "wide", leaves = {}, rise = [0, 0]

  // blur in the direction of the turn only, in eight steps
  const defs = document.createElement("div"); defs.style.cssText = "position:absolute;width:0;height:0;overflow:hidden"; defs.setAttribute("aria-hidden", "true")
  world.before(defs)
  const smear = () => { defs.innerHTML = `<svg>${[1, 2, 3, 4, 5, 6, 7, 8].map((k) => `<filter id="pan${k}" x="-0.06" y="0" width="1.12" height="1" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="${(k * W / 620 + k * 0.35).toFixed(1)} 0"/></filter>`).join("")}</svg>` }

  function box(rect) { // percent of a picture that covers the stage -> pixels on the stage
    const w = Math.max(W, H * g.ratio), h = w / g.ratio, x = (W - w) / 2, y = (H - h) / 2
    const l = x + rect[0] / 100 * w, t = y + rect[1] / 100 * h
    return { l, t, w: (rect[2] - rect[0]) / 100 * w, h: (rect[3] - rect[1]) / 100 * h, x: l + (rect[2] - rect[0]) / 200 * w, y: t + (rect[3] - rect[1]) / 200 * h }
  }
  const put = (el, x, y, sx, sy = sx) => { el.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) scale(${sx.toFixed(5)},${sy.toFixed(5)})` }
  const about = (el, px, py, cx, cy, s) => put(el, cx - px * s, cy - py * s, s) // point p of the layer lands on c, at scale s

  function measure() {
    W = stage.clientWidth; H = stage.clientHeight
    name = W / H < 0.86 ? "tall" : "wide"; g = name === "tall" ? tall : wide
    walk.style.height = calm.matches ? `${scenes.length * 60 + 100}vh` : `${(total + 1) * 100}vh`
    for (const i of [1, 3, 5]) {
      const holder = stage.querySelector(`.leafcam[data-i="${i}"]`), leaf = holder.firstElementChild, b = box(g[i])
      Object.assign(leaf.style, { left: b.l + "px", top: b.t + "px", width: b.w + "px", height: b.h + "px", transformOrigin: leafs[i].hinge ? "100% 50%" : "0 50%" })
      const img = leaf.querySelector("img")
      Object.assign(img.style, { left: -b.l + "px", top: -b.t + "px", width: W + "px", height: H + "px" })
      holder.style.clipPath = `inset(${b.t}px ${W - b.l - b.w}px ${H - b.t - b.h}px ${b.l}px)` // the leaf shows only inside its frame
      holder.style.perspective = 3.25 * b.w + "px"; holder.style.perspectiveOrigin = `${W / 2}px ${H * 0.52}px` // the eye is 2.6 m away from a door of 0.8 m
      leaves[i] = { holder, leaf, b }
    }
    const r = box(g.wall); for (const m of lights) Object.assign(m.style, { left: r.l + "px", top: r.t + "px", width: r.w + "px", height: r.h + "px" })
    rise = W > 760 ? [mini.getBoundingClientRect().width + 34, 30 - gauge.offsetTop] : [0, 0]
    smear(); paint(true)
  }

  function show(on, op = {}) {
    on.forEach(load)
    scenes.forEach((s, i) => { const v = on.includes(i); s.style.visibility = v ? "visible" : "hidden"; s.style.zIndex = i + 1; s.style.opacity = v ? (op[i] ?? 1) : 0 })
  }
  // Two pictures as two walls of one room that meet in a corner. The eye stands still and turns by angle a; z keeps the corner as tall as the screen.
  const swing = (el, a, z, d) => { el.style.transform = `scale(${z.toFixed(4)}) perspective(${d.toFixed(1)}px) translateZ(${d.toFixed(1)}px) rotateY(${a.toFixed(4)}rad) translateZ(${(-d).toFixed(1)}px) scale(1.003)` }
  const still = (i, s = 1) => { put(clips[i], 0, 0, 1); about(cams[i], W / 2, H / 2, W / 2, H / 2, s) }
  const say = (i) => says.forEach((el, k) => el.classList.toggle("on", k === i)) // -1: nobody speaks while the picture moves
  const hideLeaves = () => Object.values(leaves).forEach((l) => { l.holder.style.visibility = "hidden" })

  let last = -1, now = 0, label = -1, since = 0
  const pan = { k: -1, p: 0, at: 0 }, melt = { p: 0, at: 0 } // the turn beside the visitor and the change of pictures on the way in: how far, and the time of the last frame
  const run = (it, goal, ms) => { // the scroll only starts it, then it runs by itself: nobody can stop half way
    if (it.p !== goal) {
      const time = performance.now(), step = (time - (it.at || time - 16)) / ms
      it.p = goal ? Math.min(1, it.p + step) : Math.max(0, it.p - step); it.at = it.p === goal ? 0 : time
      requestAnimationFrame(() => paint(true))
    }
    return it.p
  }
  function paint(force) {
    const y = clamp(-walk.getBoundingClientRect().top / H, 0, calm.matches ? 99 : total)
    if (!force && y === last) return
    last = y
    let seg, u, i
    if (calm.matches) {
      i = clamp(Math.round(y / 0.6), 0, scenes.length - 1); seg = { kind: "hold", i }; u = 0.5
    } else {
      seg = track.find((s) => y <= s.to) || track[track.length - 1]; u = clamp((y - seg.from) / (seg.to - seg.from)); i = seg.i
    }
    scenes.forEach((s) => { s.style.transform = "" }); world.style.filter = ""
    facade.style.visibility = inner.style.visibility = "hidden"; hideLeaves()
    let t, near, talk = -1, a = i, b = i, q = 0, out = +(i === 0) // out: still outside, where a wide screen shows no plan
    const k = calm.matches || !["hold", "turn"].includes(seg.kind) ? -1 : ways[i] === "turn" ? i : ways[i - 1] === "turn" ? i - 1 : -1
    if (k >= 0) { // the turn starts half way through its stretch and then runs by itself
      const goal = seg.kind === "turn" ? +(u >= 0.5) : i - k
      if (k !== pan.k) { pan.k = k; pan.p = goal; pan.at = 0 }
      run(pan, goal, TURN)
      i = a = b = k + (pan.p === 1); if (pan.p > 0 && pan.p < 1) { i = a = k; b = k + 1; q = rush(pan.p) }
    } else pan.k = -1
    if (seg.kind !== "dolly") { melt.p = +(i > 0); melt.at = 0 }

    if (b === a && (k >= 0 || seg.kind === "hold")) { show([i]); still(i); t = temps[i]; near = talk = i }
    if (b > a) { // the head turns right: the old wall leaves to the left, the new one follows it round the corner
      const d = W * (name === "tall" ? 1.15 : 0.86), A = 2 * Math.atan(W / 2 / d), turned = q * A, z = Math.cos(A / 2 - turned) / Math.cos(A / 2)
      show([a, b]); still(a); still(b)
      swing(scenes[a], turned, z, d); swing(scenes[b], turned - A, z, d)
      const f = Math.round(8 * Math.sin(Math.PI * pan.p) ** 1.5); if (f) world.style.filter = `url(#pan${f})`
      t = mix(temps[a], temps[b], q); near = q < 0.5 ? a : b
    }
    if (seg.kind === "dolly") { // from the pool, through the window, to door one
      const from = box(g.pool), to = box(one[name]), pane = box(g.pane), K = to.h / from.h, F = 1.25 * Math.max(W / pane.w, H / pane.h), v = soft(Math.min(1, u / 0.92))
      const p = 1 / (1 - v * (1 - 1 / K)), m = (p - 1) / (K - 1), cx = mix(from.x, to.x, m), cy = mix(from.y, to.y, m)
      show([0, 1], { 1: soft(run(melt, +(u >= 0.865 && there(cams[1].querySelector("img"))), 180)) }) // the change comes when both show the same view: the wall in the light of the passage is that picture
      inner.style.visibility = there(lights[0]) ? "visible" : "hidden" // until the sharp wall has come, the wall in the pool picture stays
      lights[1].style.opacity = soft(part(u, 0.4, 0.82)) // the eye gets used to the light inside
      put(clips[0], 0, 0, 1); put(clips[1], 0, 0, 1)
      about(cams[0], from.x, from.y, cx, cy, p)
      about(cams[1], to.x, to.y, cx, cy, p / K)
      const f = 1 / (1 - v * (1 - 1 / F)), n = (f - 1) / (F - 1)
      facade.style.visibility = "visible"; facade.style.opacity = 1 - part(u, 0.86, 0.92)
      about(facade, pane.x, pane.y, mix(pane.x, W / 2, n), mix(pane.y, H / 2, n), f)
      t = 26; near = u < 0.5 ? 0 : 1; talk = u < 0.05 ? 0 : -1; b = 1; q = soft(u); out = 1 - soft(part(u, 0.05, 0.3))
    }
    if (seg.kind === "door") { // the leaf swings, then the door frame passes on both sides
      const { b: o, leaf, holder } = leaves[i], open = soft(part(u, 0, 0.42)), v = soft(part(u, 0.16, 1))
      const S = 1.1 * Math.max(W / o.w, H / o.h), s = 1 / (1 - v * (1 - 1 / S)), m = (s - 1) / (S - 1)
      const cx = mix(o.x, W / 2, m), cy = mix(o.y, H / 2, m)
      show([i, i + 1]); put(clips[i], 0, 0, 1)
      about(cams[i], o.x, o.y, cx, cy, s); about(holder, o.x, o.y, cx, cy, s)
      const w = o.w * s, h = o.h * s, l = cx - w / 2, tp = cy - h / 2
      put(clips[i + 1], l, tp, w / W, h / H)
      const k = mix(1.1, 1, soft(part(u, 0.1, 1)))
      put(cams[i + 1], (W / 2 * (1 - k) - l) * W / w, (H / 2 * (1 - k) - tp) * H / h, k * W / w, k * H / h)
      holder.style.visibility = u > 0.001 && u < 0.8 ? "visible" : "hidden"; holder.style.zIndex = i + 2
      leaf.style.transform = `rotateY(${(leafs[i].turn * open).toFixed(2)}deg)`
      leaf.style.opacity = mix(1, 0.5, open) * (1 - part(u, 0.6, 0.8))
      t = mix(temps[i], temps[i + 1], soft(part(u, 0.18, 0.92))); near = u < 0.5 ? i : i + 1; talk = u < 0.04 ? i : -1; b = i + 1; q = soft(u)
    }

    // the page follows the heat: the figure climbs, everything else steps back
    const heat = clamp((t - 26) / 64), quiet = part(t, 66, 86)
    temp.textContent = Math.round(t) + "°"
    temp.style.color = `rgb(${mix(207, 255, heat) | 0},${mix(230, 148, heat) | 0},${mix(232, 92, heat) | 0})`
    veil.style.opacity = heat * 0.12; glow.style.opacity = part(t, 50, 90)
    // Lift all aligned layers together, returning to the original framing on entry.
    stage.style.setProperty("--outside", out.toFixed(3))
    stage.air?.(a, b, q, t)
    head.style.opacity = 1 - quiet; mini.style.opacity = 1 - Math.max(rise[0] ? part(t, 62, 72) : quiet, rise[0] && out)
    const up = soft(part(t, 62, 90)); gauge.style.transform = `translate3d(${(rise[0] * Math.max(up, out)).toFixed(1)}px,${(rise[1] * up).toFixed(1)}px,0)` // heat rises: the figure leaves the stones free
    scrim.style.setProperty("--up", up.toFixed(3))
    head.style.pointerEvents = quiet > 0.6 ? "none" : ""
    say(talk)
    now = near
    if (near !== label) {
      label = near; since = performance.now()
      next.textContent = says[near].dataset.next
      plan.hidden = near !== scenes.length - 1
    }
    const A = spots[a], B = spots[b]
    me.setAttribute("transform", `translate(${mix(A[0], B[0], q) * 100} ${(2.95 - mix(A[1], B[1], q)) * 100}) rotate(${mix(A[2], B[2], q)})`)
  }

  // where picture i stands still, in heights of the stage (innerHeight changes when a phone folds its address bar)
  const rest = (i) => calm.matches ? i * 0.6 : (track.find((s) => s.kind === "hold" && s.i === i).from + (i ? HOLD / 2 : 0))
  let ride = 0
  const stop = () => { cancelAnimationFrame(ride); ride = 0 }
  function glide(i) { // starts with the first moving frame, so the picture answers at once
    const home = () => scrollTo(0, walk.offsetTop + rest(i) * H)
    if (calm.matches) { home(); return }
    stop()
    const here = (scrollY - walk.offsetTop) / H, back = rest(i) < here, seg = track.find((s) => s.kind !== "hold" && s.i === (back ? i : i - 1))
    if (!seg || seg.kind === "turn") { home(); return } // a turn runs by itself
    const inside = here > seg.from && here < seg.to, a = inside ? here : back ? seg.to : seg.from, b = back ? seg.from : seg.to
    const ms = Math.max(360, PACE[seg.kind] * Math.abs(b - a) / (seg.to - seg.from)), t0 = performance.now()
    const step = (t) => {
      const v = clamp((t - t0) / ms); scrollTo(0, walk.offsetTop + mix(a, b, v) * H)
      if (v < 1) ride = requestAnimationFrame(step); else { ride = 0; home() }
    }
    ride = requestAnimationFrame(step)
  }
  const target = (d) => clamp(now + d, 0, scenes.length - 1)
  function again() { // back to the first door without running through every room in reverse; a second quick tap was meant for the turn before
    if (performance.now() - since < 900) return
    since = performance.now()
    if (calm.matches) { glide(1); return }
    cut.style.opacity = 1
    setTimeout(() => { scrollTo(0, walk.offsetTop + rest(1) * H); setTimeout(() => { cut.style.opacity = 0 }, 60) }, 300)
  }
  next.addEventListener("click", () => { now === scenes.length - 1 ? again() : glide(target(1)) })
  for (const e of ["wheel", "touchstart", "pointerdown"]) addEventListener(e, (ev) => { if (!ev.target.closest?.(".next")) stop() }, { passive: true })
  addEventListener("keydown", (e) => {
    if (/^(Page|Home|End|Arrow(Up|Down)| )/.test(e.key) && !e.target.closest("button")) stop() // these keys scroll by themselves
    const r = walk.getBoundingClientRect()
    if (r.bottom < innerHeight * 0.9 || r.top > innerHeight * 0.1 || e.altKey || e.metaKey || e.ctrlKey || e.target.closest("input,select,textarea,[role=dialog]")) return
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); const d = e.key === "ArrowRight" ? 1 : -1; if (d < 0 || now < scenes.length - 1) glide(target(d)); else if (!e.repeat) again() }
  })
  // the whole view follows the pointer a little, as a head does; the depth of each room follows in air.js
  const look = { x: 0, y: 0, tx: 0, ty: 0, on: 0 }
  const follow = () => {
    look.x += (look.tx - look.x) * 0.12; look.y += (look.ty - look.y) * 0.12
    world.style.transform = `translate3d(${(look.x * -W * 0.006).toFixed(2)}px,${(look.y * -H * 0.006).toFixed(2)}px,0) scale(1.04)`
    look.on = Math.abs(look.tx - look.x) + Math.abs(look.ty - look.y) > 0.002 ? requestAnimationFrame(follow) : 0
  }
  stage.addEventListener("pointermove", (e) => {
    if (calm.matches || e.pointerType !== "mouse") return
    look.tx = e.clientX / W * 2 - 1; look.ty = e.clientY / H * 2 - 1; look.on ||= requestAnimationFrame(follow)
  }, { passive: true })
  let asked = 0
  const ask = () => { if (!asked) asked = requestAnimationFrame(() => { asked = 0; paint() }) }
  // A turned phone changes every height. The visitor stays at the place they were looking at.
  let wide0 = root.clientWidth, place = null, later = 0
  const spot = (e) => { const r = e.getBoundingClientRect(); return { e, part: (innerHeight / 2 - r.top) / r.height } }
  const note = () => { // in the walk: how far; below it: what stands in the middle of the screen, and in which section
    const e = root.clientWidth === wide0 && document.elementFromPoint(wide0 / 2, innerHeight / 2), s = e && e.closest("main>*,footer")
    if (s) place = s === walk ? -walk.getBoundingClientRect().top / H : [spot(e), spot(s)]
  }
  const back = () => {
    if (place === null) return
    let top = walk.offsetTop + place * H
    if (place.length) { const { e, part } = place.find((p) => p.e.getClientRects().length), r = e.getBoundingClientRect(); top = scrollY + r.top + part * r.height - innerHeight / 2 }
    scrollTo({ top, behavior: "instant" })
  }
  addEventListener("scroll", () => { ask(); clearTimeout(later); later = setTimeout(note, 150) }, { passive: true })
  addEventListener("resize", () => { if (root.clientWidth !== wide0 || stage.clientHeight !== H) { wide0 = root.clientWidth; measure(); back(); requestAnimationFrame(back) } }) // again, when the sections below have their new height
  calm.addEventListener("change", measure)
  document.fonts?.ready.then(() => paint(true)); addEventListener("air", () => paint(true))
  measure(); bring()
})()
