// The walk: eight pictures of one suite on a pinned stage, driven by the scroll position.
// All pictures come from one scale model, so doors sit where the plan has them. That lets the
// camera pass through a door: the door glass becomes a window that grows over the screen.
(() => {
  const root = document.documentElement, walk = document.querySelector(".walk")
  const stage = walk.querySelector(".stage"), scenes = [...stage.querySelectorAll(".scene")]
  const says = scenes.map((s) => s.querySelector(".say")), clips = scenes.map((s) => s.querySelector(".clip")), cams = scenes.map((s) => s.querySelector(".cam"))
  const facade = stage.querySelector(".facade"), veil = stage.querySelector(".veil.heat"), cut = stage.querySelector(".veil.cut")
  const head = stage.querySelector(".head"), mini = stage.querySelector(".mini"), me = mini.querySelector(".me"), temp = stage.querySelector(".gauge output")
  const next = stage.querySelector(".next"), plan = stage.querySelector(".to-plan")
  const calm = matchMedia("(prefers-reduced-motion: reduce)"), inner = stage.querySelector(".inner"), blend = stage.querySelector(".blend"), clean = blend.nextElementSibling
  stage.append(...says) // above the shade, which lies over all pictures

  // Door glass in percent of the picture: left, top, right, bottom. Pane: the window pane in front of door one.
  const wide = { ratio: 1672 / 941, pool: [35.7, 45.56, 42.05, 78.78], pane: [34.39, 24.55, 43.48, 71.63],
    1: [41.75, 15.7, 58.35, 93.8], 3: [42.05, 15.5, 57.85, 92], 5: [40.25, 13.6, 56.95, 93.2] }
  const tall = { ratio: 1024 / 1536, pool: [24.28, 44.23, 35.71, 66.65], pane: [18.65, 29.95, 38.38, 61.5],
    1: [30.5, 21.4, 69.2, 89.1], 3: [33.4, 22.6, 66.6, 83.7], 5: [30.5, 20.3, 64.4, 85.8] }
  const one = { wide: [42.11, 13.71, 57.89, 96.19], tall: [32.31, 19.47, 67.69, 88.86] }
  const leafs = { 1: { hinge: 0, turn: -104 }, 3: { hinge: 1, turn: 104 }, 5: { hinge: 0, turn: 76 } }

  // hold = standing still, then the way on to the next picture
  const temps = [26, 26, 55, 60, 90, 90, 26, 26]
  const ways = ["dolly", "door", "turn", "door", "turn", "door", "turn"]
  const LEN = { dolly: 1.7, door: 1.55, turn: 0.9 }, HOLD = 0.42
  const track = []
  let total = 0
  scenes.forEach((_, i) => {
    track.push({ kind: "hold", i, from: total, to: total += HOLD })
    if (ways[i]) track.push({ kind: ways[i], i, from: total, to: total += LEN[ways[i]] })
  })
  // Where the visitor stands (metres along the suite, metres from the pool wall) and looks (degrees).
  const spots = [[2.31, -0.95, -90], [1.12, 0.42, -90], [1.12, 1.75, -90], [1.9, 1.98, 0], [3.0, 1.95, 0], [3.5, 1.95, 90], [3.5, 0.55, 90], [2.7, 0.5, 180]]

  const mix = (a, b, t) => a + (b - a) * t
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
  const part = (v, a, b) => clamp((v - a) / (b - a))
  const soft = (t) => t * t * (3 - 2 * t)
  let W = 1, H = 1, g = wide, name = "wide", leaves = {}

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
      holder.style.perspective = 3.25 * b.w + "px"; holder.style.perspectiveOrigin = `${W / 2}px ${H * 0.52}px` // the eye is 2.6 m away from a door of 0.8 m
      leaves[i] = { holder, leaf, b }
    }
    paint(true)
  }

  function show(on, op = {}) {
    scenes.forEach((s, i) => { const v = on.includes(i); s.style.visibility = v ? "visible" : "hidden"; s.style.zIndex = i + 1; s.style.opacity = v ? (op[i] ?? 1) : 0 })
  }
  const still = (i, s = 1) => { put(clips[i], 0, 0, 1); about(cams[i], W / 2, H / 2, W / 2, H / 2, s) }
  const say = (i, o) => says.forEach((el, k) => { const v = k === i ? o : 0; el.style.opacity = v; el.style.visibility = v > 0.01 ? "visible" : "hidden"; el.style.transform = `translate3d(0,${(1 - v) * 14}px,0)` })
  const hideLeaves = () => Object.values(leaves).forEach((l) => { l.holder.style.visibility = "hidden" })

  let last = -1, now = 0, label = -1
  function paint(force) {
    const y = clamp(-walk.getBoundingClientRect().top / innerHeight, 0, calm.matches ? 99 : total)
    if (!force && y === last) return
    last = y
    let seg, u, i
    if (calm.matches) {
      i = clamp(Math.round(y / 0.6), 0, scenes.length - 1); seg = { kind: "hold", i }; u = 0.5
    } else {
      seg = track.find((s) => y <= s.to) || track[track.length - 1]; u = clamp((y - seg.from) / (seg.to - seg.from)); i = seg.i
    }
    facade.style.visibility = inner.style.visibility = blend.style.visibility = "hidden"; clean.style.opacity = 1; hideLeaves()
    let t = temps[i], near = i, o = 1

    if (seg.kind === "hold") {
      show([i]); still(i, 1)
      if (leaves[i]) { leaves[i].holder.style.visibility = "hidden" }
    }
    if (seg.kind === "dolly") { // from the pool, through the window, to door one
      const from = box(g.pool), to = box(one[name]), pane = box(g.pane), K = to.h / from.h, F = 1.25 * Math.max(W / pane.w, H / pane.h), v = soft(u)
      const p = 1 / (1 - v * (1 - 1 / K)), m = (p - 1) / (K - 1), cx = mix(from.x, to.x, m), cy = mix(from.y, to.y, m)
      show([0, 1], { 1: soft(part(u, 0.5, 0.74)) })
      inner.style.visibility = "visible"; blend.style.visibility = "inherit"; clean.style.opacity = soft(part(u, 0.84, 1))
      put(clips[0], 0, 0, 1); put(clips[1], 0, 0, 1)
      about(cams[0], from.x, from.y, cx, cy, p)
      about(cams[1], to.x, to.y, cx, cy, p / K)
      const f = 1 / (1 - v * (1 - 1 / F)), n = (f - 1) / (F - 1)
      facade.style.visibility = "visible"; facade.style.opacity = 1 - part(u, 0.93, 1)
      about(facade, pane.x, pane.y, mix(pane.x, W / 2, n), mix(pane.y, H / 2, n), f)
      t = 26; near = u < 0.5 ? 0 : 1; o = u < 0.5 ? 1 - part(u, 0.02, 0.2) : part(u, 0.84, 0.98)
    }
    if (seg.kind === "door") { // the leaf swings, then the door frame passes on both sides
      const { b, leaf, holder } = leaves[i], open = soft(part(u, 0, 0.42)), v = soft(part(u, 0.16, 1))
      const S = 1.1 * Math.max(W / b.w, H / b.h), s = 1 / (1 - v * (1 - 1 / S)), m = (s - 1) / (S - 1)
      const cx = mix(b.x, W / 2, m), cy = mix(b.y, H / 2, m)
      show([i, i + 1]); put(clips[i], 0, 0, 1)
      about(cams[i], b.x, b.y, cx, cy, s); about(holder, b.x, b.y, cx, cy, s)
      const w = b.w * s, h = b.h * s, l = cx - w / 2, tp = cy - h / 2
      put(clips[i + 1], l, tp, w / W, h / H)
      const k = mix(1.1, 1, soft(part(u, 0.1, 1)))
      put(cams[i + 1], (W / 2 * (1 - k) - l) * W / w, (H / 2 * (1 - k) - tp) * H / h, k * W / w, k * H / h)
      holder.style.visibility = u > 0.001 && u < 0.8 ? "visible" : "hidden"; holder.style.zIndex = i + 2
      leaf.style.transform = `rotateY(${(leafs[i].turn * open).toFixed(2)}deg)`
      leaf.style.opacity = mix(1, 0.5, open) * (1 - part(u, 0.6, 0.8))
      t = mix(temps[i], temps[i + 1], soft(part(u, 0.18, 0.92))); near = u < 0.5 ? i : i + 1; o = u < 0.5 ? 1 - part(u, 0.02, 0.2) : part(u, 0.84, 0.98)
    }
    if (seg.kind === "turn") { // a quarter turn to the right
      const v = soft(u), a = mix(1, 1.34, v), c = mix(1.34, 1, v)
      show([i, i + 1], { [i + 1]: soft(part(u, 0.44, 0.56)) })
      put(clips[i], 0, 0, 1); put(clips[i + 1], 0, 0, 1)
      about(cams[i], W / 2, H / 2, W / 2 - W * (a - 1) / 2, H / 2, a)
      about(cams[i + 1], W / 2, H / 2, W / 2 + W * (c - 1) / 2, H / 2, c)
      t = mix(temps[i], temps[i + 1], v); near = u < 0.5 ? i : i + 1; o = u < 0.5 ? 1 - part(u, 0.02, 0.26) : part(u, 0.74, 0.98)
    }

    // the page follows the heat: the figure climbs, everything else steps back
    const heat = clamp((t - 26) / 64), quiet = part(t, 66, 86)
    temp.textContent = Math.round(t) + "°"
    temp.style.color = `rgb(${mix(207, 255, heat) | 0},${mix(230, 148, heat) | 0},${mix(232, 92, heat) | 0})`
    veil.style.opacity = heat * 0.12
    head.style.opacity = mini.style.opacity = 1 - quiet
    head.style.pointerEvents = quiet > 0.6 ? "none" : ""
    say(near, o)
    now = near
    if (near !== label) {
      label = near
      next.textContent = says[near].dataset.next
      plan.hidden = near !== scenes.length - 1
    }
    const A = spots[i], B = seg.kind === "hold" ? A : spots[i + 1], q = seg.kind === "hold" ? 0 : soft(u)
    me.setAttribute("transform", `translate(${mix(A[0], B[0], q) * 100} ${(2.95 - mix(A[1], B[1], q)) * 100}) rotate(${mix(A[2], B[2], q)})`)
  }

  // scroll position (in screens) at which picture i stands still
  const rest = (i) => calm.matches ? i * 0.6 : (track.find((s) => s.kind === "hold" && s.i === i).from + (i ? HOLD / 2 : 0))
  let ride = 0
  const stop = () => { cancelAnimationFrame(ride); ride = 0 }
  function glide(i) {
    const top = walk.offsetTop + rest(i) * innerHeight
    if (calm.matches) { scrollTo(0, top); return }
    stop()
    const from = scrollY, far = Math.abs(top - from) / innerHeight, ms = clamp(far * 1350, 700, 3000), t0 = performance.now()
    const step = (t) => { const v = clamp((t - t0) / ms), e = v < 0.5 ? 2 * v * v : 1 - (-2 * v + 2) ** 2 / 2; scrollTo(0, mix(from, top, e)); ride = v < 1 ? requestAnimationFrame(step) : 0 }
    ride = requestAnimationFrame(step)
  }
  const target = (d) => { let i = now; if (ride) i = clamp(i + 0, 0, 7); return clamp(i + d, 0, scenes.length - 1) }
  function again() { // back to the first door without running through every room in reverse
    if (calm.matches) { glide(1); return }
    cut.style.opacity = 1
    setTimeout(() => { scrollTo(0, walk.offsetTop + rest(1) * innerHeight); setTimeout(() => { cut.style.opacity = 0 }, 60) }, 300)
  }
  next.addEventListener("click", () => { now === scenes.length - 1 ? again() : glide(target(1)) })
  for (const e of ["wheel", "touchstart", "pointerdown"]) addEventListener(e, (ev) => { if (!ev.target.closest?.(".next")) stop() }, { passive: true })
  addEventListener("keydown", (e) => {
    const r = walk.getBoundingClientRect()
    if (r.bottom < innerHeight * 0.9 || r.top > innerHeight * 0.1 || e.altKey || e.metaKey || e.ctrlKey || e.target.closest("input,select,textarea,[role=dialog]")) return
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); const d = e.key === "ArrowRight" ? 1 : -1; if (d > 0 && now === scenes.length - 1) again(); else glide(target(d)) }
  })
  let asked = 0
  const ask = () => { if (!asked) asked = requestAnimationFrame(() => { asked = 0; paint() }) }
  addEventListener("scroll", ask, { passive: true })
  let wide0 = 0
  addEventListener("resize", () => { if (innerWidth !== wide0 || stage.clientHeight !== H) { wide0 = innerWidth; measure() } })
  calm.addEventListener("change", measure)
  document.fonts?.ready.then(() => paint(true))
  measure()
})()
