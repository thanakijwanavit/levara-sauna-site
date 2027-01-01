// Stones, plan, section and evening planner.
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)]
  const T = JSON.parse($("#words").textContent), th = document.documentElement.lang === "th"

  // ---- pictures two screens away are fetched now: Safari would wait until they are on the screen
  const soon = new IntersectionObserver((v) => v.forEach((e) => { if (e.isIntersecting) { e.target.loading = "eager"; soon.unobserve(e.target) } }), { rootMargin: "200% 0%" })
  $$("img[loading=lazy]").forEach((im) => soon.observe(im))

  // ---- what your hands meet: the picture comes closer where you point or press
  $$(".touch .im").forEach((im) => {
    const near = (e) => {
      const r = im.getBoundingClientRect(); im.classList.add("near")
      im.style.setProperty("--x", `${((e.clientX - r.left) / r.width * 100).toFixed(1)}%`); im.style.setProperty("--y", `${((e.clientY - r.top) / r.height * 100).toFixed(1)}%`)
    }
    for (const n of ["pointermove", "pointerdown"]) im.addEventListener(n, near, { passive: true })
    for (const n of ["pointerleave", "pointercancel"]) im.addEventListener(n, () => im.classList.toggle("near", false))
  })

  // ---- pour water
  const stones = $(".stones"), pour = $(".pour"), told = $(".stones p")
  let off = 0, sound
  function hiss() { // filtered noise, only after a tap
    try {
      sound ||= new (window.AudioContext || window.webkitAudioContext)(); sound.resume() // an iPhone holds the sound after a look at another app
      const n = sound.sampleRate * 3.4, buf = sound.createBuffer(1, n, sound.sampleRate), d = buf.getChannelData(0)
      for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (0.55 + 0.45 * Math.random())
      const src = sound.createBufferSource(), band = sound.createBiquadFilter(), vol = sound.createGain(), t = sound.currentTime
      src.buffer = buf; band.type = "bandpass"; band.frequency.setValueAtTime(5200, t); band.frequency.exponentialRampToValueAtTime(2600, t + 3.2); band.Q.value = 0.6
      vol.gain.setValueAtTime(0.0001, t); vol.gain.exponentialRampToValueAtTime(0.11, t + 0.09); vol.gain.exponentialRampToValueAtTime(0.0001, t + 3.3)
      src.connect(band).connect(vol).connect(sound.destination); src.start()
    } catch { /* no sound on this device: the picture still answers */ }
  }
  function splash(x) { // on the stone you touch, or in the middle with the button
    stones.classList.add("on"); told.textContent = T.steam; pour.textContent = T.again; hiss()
    stones.dispatchEvent(new CustomEvent("pour", { detail: x }))
    clearTimeout(off); off = setTimeout(() => { stones.classList.remove("on"); told.textContent = T.dry }, 7000)
  }
  pour.addEventListener("click", () => splash(null))
  stones.addEventListener("click", (e) => { if (!e.target.closest("button,h2,p")) { const r = stones.getBoundingClientRect(); splash((e.clientX - r.left) / r.width) } })

  // ---- plan: a room opens its picture and its measures
  const rooms = $$(".plan .room"), views = $$(".view [data-room]")
  function open(id) {
    rooms.forEach((r) => r.setAttribute("aria-pressed", String(r.dataset.room === id)))
    views.forEach((v) => { v.tagName === "IMG" ? v.classList.toggle("on", v.dataset.room === id) : (v.hidden = v.dataset.room !== id) })
  }
  rooms.forEach((r) => {
    r.addEventListener("click", () => open(r.dataset.room))
    r.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(r.dataset.room) } })
  })
  open("infrared")

  // ---- section: a person of your height, true to scale (centimetres)
  const tallIn = $("#height"), tallOut = $("#height-out"), upper = $("#upper"), floor = 350
  const { part, headroom, duration, start: stepStart, clamp } = window.sauna
  function outline(list, at) { // a traced outline: straight between its points, a little round at each of them
    return list.map((flat) => {
      const q = []; for (let i = 0; i < flat.length; i += 2) q.push(at(flat[i] / 1000, flat[i + 1] / 1000))
      const near = (a, b) => { const k = Math.min(0.5, 1.3 / (Math.hypot(b[0] - a[0], b[1] - a[1]) || 1)); return `${(a[0] + (b[0] - a[0]) * k).toFixed(1)} ${(a[1] + (b[1] - a[1]) * k).toFixed(1)}` }
      return q.map((c, i) => `${i ? "L" : "M"}${near(c, q[(i || q.length) - 1])}Q${c[0].toFixed(1)} ${c[1].toFixed(1)} ${near(c, q[(i + 1) % q.length])}`).join("") + "Z"
    }).join("")
  }
  const figure = (who, at) => `<path class="towel" d="${outline(window.PEOPLE[who].towel, at)}"/><path fill-rule="evenodd" d="${outline(window.PEOPLE[who].body, at)}"/>`
  function stand() {
    const h = +tallIn.value, up = upper.checked, seat = window.sauna.seat(up), lintel = 200 - h
    tallOut.textContent = `${h} ${T.cm}`
    // standing: 0.929 of the picture is the whole body. Sitting: 0.602 of it is the height over the seat, which is 52% of the body.
    const k = h / 0.929, g = 0.52 * h / 0.6023, back = 291
    $("#standing").innerHTML = figure("stand", (x, y) => [52 + (x - 0.289) * k, floor - (0.9557 - y) * k])
    const legs = up ? 1 : Math.min(1.08, seat / (0.2851 * g)) // on the low bench the feet stand on the floor, on the high one they hang
    $("#sitting").innerHTML = figure("sit", (x, y) => [back - (0.6016 - x) * g, floor - seat - (0.655 - y) * g * (y > 0.655 ? legs : 1)])
    $("#upper-bench").style.opacity = up ? 1 : 0; $("#low-back").style.opacity = up ? 0 : 1
    const top = seat + 0.52 * h, gap = headroom(h, up), crown = back - 0.1 * g, ex = back - 0.154 * g, eye = seat + 0.507 * g
    const slope = Math.max((eye - 50) / ex, 0.02), far = Math.min(540, 65 / slope) // the line of sight ends on the water
    $("#sight").setAttribute("d", `M${ex} ${floor - eye}L${-far} ${floor - Math.max(-15, 50 - slope * far)}`)
    $("#air").setAttribute("d", `M${crown} ${floor - top - 3}V${floor - 225 + 3}`); $("#air-n").textContent = `${gap} ${T.cm}`; $("#air-n").setAttribute("x", crown - 7); $("#air-n").setAttribute("y", floor - top - gap / 2 + 4)
    $("#r-door").textContent = lintel > 0 ? `${lintel} ${T.cm}` : T.duck
    $("#r-air").textContent = `${gap} ${T.cm}`
  }
  tallIn.addEventListener("input", stand); upper.addEventListener("change", stand); stand()

  // ---- an evening
  const at = $("#at"), first = $("#first"), bars = $$(".bar button"), sky = $(".sky"), who = $(".step .me")
  const coolOut = $("#cool"), day = $(".sky .day"), night = $(".sky .night"), play = $(".play")
  let cool = 10, sel = 1, timer = 0
  const clock = (m) => `${String(Math.floor(m / 60) % 24).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`
  const strip = $$(".strip i"), ties = $$(".ties path"), bar = $(".bar")
  const spots = [[210, 252], [118, 118], [205, 245], [318, 118], [262, 250]]
  function evening() {
    const arrival = +at.value, short = first.checked
    const mins = bars.map((_, i) => duration(i, short, cool))
    const times = bars.map((_, i) => stepStart(i, arrival, short, cool))
    const start = times[0], t = stepStart(bars.length, arrival, short, cool)
    $("#at-out").textContent = clock(+at.value); $("#cool").textContent = `${cool} ${T.min}`
    bars.forEach((b, i) => { b.style.setProperty("--m", mins[i]); b.setAttribute("aria-pressed", String(i === sel)); $("b", b).textContent = clock(times[i]); $("small", b).textContent = `${mins[i]} ${T.min}` })
    strip.forEach((b, i) => { b.style.setProperty("--m", mins[i]); b.classList.toggle("on", i === sel) })
    if (innerWidth > 760) { // names stand above their blocks and make room for each other; a thin line joins the two
      const W = bar.clientWidth, all = mins.reduce((a, b) => a + b, 0), wide = bars.map((b) => b.offsetWidth + 18); let sum = 0
      const x = mins.map((m) => { const v = Math.round(sum / all * W); sum += m; return v }), X = [...x]
      for (let i = 1; i < 5; i++) X[i] = Math.max(X[i], X[i - 1] + wide[i - 1])
      X[4] = Math.min(X[4], W - wide[4] + 18); for (let i = 3; i >= 0; i--) X[i] = Math.min(X[i], X[i + 1] - wide[i])
      X.forEach((v, i) => { if (Math.abs(v - x[i]) < 4) X[i] = x[i] }) // a line stands straight or clearly leans
      bars.forEach((b, i) => { b.style.setProperty("--x", `${X[i].toFixed(1)}px`); ties[i].setAttribute("d", `M${X[i] + 0.5} 92V104L${x[i] + 0.5} 128V${i === sel ? 138 : 150}`) })
    }
    const s = T.steps[sel], when = times[sel] + mins[sel] / 2
    $("#s-title").textContent = s.title.replace("#", mins[sel]); $("#s-text").textContent = first.checked && s.first ? s.first : s.text; $("#s-src").innerHTML = first.checked && s.src1 ? s.src1 : s.src
    $("#ends").textContent = T.ends.replace("#", clock(t)).replace("@", clock(start))
    who.style.transform = `translate(${spots[sel][0]}px,${spots[sel][1]}px)`
    day.style.opacity = 1 - part(when, 17 * 60 + 10, 18 * 60); night.style.opacity = part(when, 18 * 60 + 40, 19 * 60 + 25)
  }
  const quietly = () => { clearInterval(timer); timer = 0; play.textContent = T.play }
  for (const set of [bars, strip]) set.forEach((b, i) => b.addEventListener("click", () => { quietly(); sel = i; evening() }))
  addEventListener("resize", evening); document.fonts?.ready.then(evening)
  at.addEventListener("input", () => { evening() }); first.addEventListener("change", evening)
  $(".less").addEventListener("click", () => { cool = clamp(cool - 5, 5, 30); evening() }); $(".more").addEventListener("click", () => { cool = clamp(cool + 5, 5, 30); evening() })
  play.addEventListener("click", () => {
    if (timer) { quietly(); return }
    sel = 0; evening(); play.textContent = T.stop
    timer = setInterval(() => { if (sel === 4) { quietly(); return } sel++; evening() }, 2600)
  })
  evening()

  // ---- the appearance symbol takes the text colour of the part it lies on
  const dark = $$(".walk,.stones,.stand,.evening"); let due = 0
  const tone = () => { due = 0; const y = innerHeight - 24; document.body.classList.toggle("on-dark", dark.some((d) => { const r = d.getBoundingClientRect(); return r.top < y && r.bottom > y })) }
  addEventListener("scroll", () => { due ||= requestAnimationFrame(tone) }, { passive: true }); addEventListener("resize", tone); tone()
})()
