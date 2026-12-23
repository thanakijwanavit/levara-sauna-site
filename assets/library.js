// Drawing viewer: drag to move, wheel or pinch to enlarge, buttons and keys do the same.
(() => {
  const box = document.querySelector(".viewer"), pane = box.querySelector(".v-pane"), img = pane.querySelector("img"), title = box.querySelector("strong"), link = box.querySelector("a")
  let w = 1, h = 1, s = 1, x = 0, y = 0, low = 1, back
  const draw = () => { img.style.transform = `translate(${x}px,${y}px) scale(${s})` }
  const hold = () => { // keep the sheet in view
    const W = pane.clientWidth, H = pane.clientHeight, a = w * s, b = h * s
    x = a <= W ? (W - a) / 2 : Math.min(0, Math.max(W - a, x)); y = b <= H ? (H - b) / 2 : Math.min(0, Math.max(H - b, y)); draw()
  }
  const fit = () => { low = Math.min(pane.clientWidth / w, pane.clientHeight / h) * 0.96; s = low; x = y = 0; hold() }
  const zoom = (k, px = pane.clientWidth / 2, py = pane.clientHeight / 2) => { const n = Math.min(low * 14, Math.max(low, s * k)); x = px - (px - x) * n / s; y = py - (py - y) * n / s; s = n; hold() }
  document.querySelectorAll(".open").forEach((b) => b.addEventListener("click", () => {
    back = b; const scale = b.dataset.src.includes(".svg") ? 3 : 1 // vector drawings stay sharp
    w = b.dataset.w * scale; h = b.dataset.h * scale; img.width = w; img.height = h; img.src = b.dataset.src; img.alt = title.textContent = b.dataset.name; link.href = b.dataset.src
    box.showModal(); fit(); pane.focus()
  }))
  box.addEventListener("click", (e) => { const d = e.target.dataset?.do; if (d === "in") zoom(1.5); if (d === "out") zoom(1 / 1.5); if (d === "fit") fit(); if (d === "close") box.close() })
  box.addEventListener("close", () => back?.focus())
  pane.addEventListener("wheel", (e) => { e.preventDefault(); const r = pane.getBoundingClientRect(); zoom(Math.exp(-e.deltaY * 0.0022), e.clientX - r.left, e.clientY - r.top) }, { passive: false })
  pane.addEventListener("dblclick", (e) => { const r = pane.getBoundingClientRect(); zoom(2.2, e.clientX - r.left, e.clientY - r.top) })
  const on = new Map()
  pane.addEventListener("pointerdown", (e) => { pane.setPointerCapture(e.pointerId); on.set(e.pointerId, e) })
  pane.addEventListener("pointermove", (e) => {
    const p = on.get(e.pointerId); if (!p) return
    if (on.size === 2) {
      const q = [...on.values()].find((v) => v.pointerId !== e.pointerId), r = pane.getBoundingClientRect()
      zoom(Math.hypot(e.clientX - q.clientX, e.clientY - q.clientY) / Math.max(1, Math.hypot(p.clientX - q.clientX, p.clientY - q.clientY)), (e.clientX + q.clientX) / 2 - r.left, (e.clientY + q.clientY) / 2 - r.top)
    } else { x += e.clientX - p.clientX; y += e.clientY - p.clientY; hold() }
    on.set(e.pointerId, e)
  })
  for (const n of ["pointerup", "pointercancel"]) pane.addEventListener(n, (e) => on.delete(e.pointerId))
  pane.addEventListener("keydown", (e) => {
    const m = { ArrowLeft: [60, 0], ArrowRight: [-60, 0], ArrowUp: [0, 60], ArrowDown: [0, -60] }[e.key]
    if (m) { e.preventDefault(); x += m[0]; y += m[1]; hold() } else if (e.key === "+" || e.key === "=") zoom(1.4); else if (e.key === "-") zoom(1 / 1.4); else if (e.key === "0") fit()
  })
  addEventListener("resize", () => { if (box.open) fit() })
  for (const n of ["pointerdown", "keydown"]) addEventListener(n, () => document.documentElement.classList.toggle("by-hand", n === "pointerdown"), true)
  const asked = () => { const d = document.getElementById(location.hash.slice(1))?.closest("details"); if (d) d.open = true } // a link to one document opens it
  addEventListener("hashchange", asked); asked()
  addEventListener("click", (e) => { if (e.target.closest("a")?.hash === location.hash) asked() }) // the same link again: the address stays, so nothing else tells
})()
