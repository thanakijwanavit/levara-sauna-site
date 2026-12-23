// Stones, plan, section and evening planner.
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)]
  const T = JSON.parse($("#words").textContent), th = document.documentElement.lang === "th"

  // ---- pour water
  const stones = $(".stones"), pour = $(".pour"), told = $(".stones p")
  let off = 0, sound
  function hiss() { // filtered noise, only after a tap
    try {
      sound ||= new (window.AudioContext || window.webkitAudioContext)()
      const n = sound.sampleRate * 3.4, buf = sound.createBuffer(1, n, sound.sampleRate), d = buf.getChannelData(0)
      for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (0.55 + 0.45 * Math.random())
      const src = sound.createBufferSource(), band = sound.createBiquadFilter(), vol = sound.createGain(), t = sound.currentTime
      src.buffer = buf; band.type = "bandpass"; band.frequency.setValueAtTime(5200, t); band.frequency.exponentialRampToValueAtTime(2600, t + 3.2); band.Q.value = 0.6
      vol.gain.setValueAtTime(0.0001, t); vol.gain.exponentialRampToValueAtTime(0.11, t + 0.09); vol.gain.exponentialRampToValueAtTime(0.0001, t + 3.3)
      src.connect(band).connect(vol).connect(sound.destination); src.start()
    } catch { /* no sound on this device: the picture still answers */ }
  }
  pour.addEventListener("click", () => {
    stones.classList.add("on"); told.textContent = T.steam; pour.textContent = T.again; hiss()
    clearTimeout(off); off = setTimeout(() => { stones.classList.remove("on"); told.textContent = T.dry }, 7000)
  })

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
  const line = (pts, w) => `<path d="M${pts.map(([x, y]) => `${x.toFixed(1)} ${(floor - y).toFixed(1)}`).join("L")}" stroke-width="${w.toFixed(1)}"/>`
  const ball = (x, y, r) => `<circle cx="${x.toFixed(1)}" cy="${(floor - y).toFixed(1)}" r="${r.toFixed(1)}"/>`
  function stand() {
    const h = +tallIn.value, up = upper.checked, seat = up ? 85 : 45, x = 50
    tallOut.textContent = `${h} ${T.cm}`
    $("#standing").innerHTML = ball(x - 1, h * 0.932, h * 0.066) + line([[x, h * 0.775], [x + 1, h * 0.53]], h * 0.125) + line([[x + 1, h * 0.5], [x + 1, h * 0.27], [x + 2, h * 0.035]], h * 0.078) + line([[x + 1, h * 0.022], [x - h * 0.075, h * 0.018]], h * 0.036) + line([[x + 2, h * 0.79], [x + 5, h * 0.62], [x - 2, h * 0.48]], h * 0.042)
    const hip = up ? 277 : 268, back = hip + h * 0.055, top = seat + h * 0.52, knee = hip - h * 0.245, base = up ? 45 : 0
    const foot = Math.max(base + h * 0.04, seat - h * 0.2), fx = up ? Math.max(knee, 248) : knee + 2
    $("#sitting").innerHTML = ball(back - h * 0.012, top - h * 0.066, h * 0.066) + line([[back, seat + h * 0.36], [hip, seat + h * 0.075]], h * 0.12) + line([[hip, seat + h * 0.05], [knee, seat + h * 0.052]], h * 0.084) + line([[knee, seat + h * 0.045], [fx, foot]], h * 0.066) + line([[fx, foot - h * 0.01], [fx - h * 0.07, foot - h * 0.016]], h * 0.034) + line([[back - 1, seat + h * 0.365], [hip - h * 0.03, seat + h * 0.2], [hip - h * 0.15, seat + h * 0.115]], h * 0.04)
    $("#upper-bench").style.opacity = up ? 1 : 0; $("#low-back").style.opacity = up ? 0 : 1
    const eye = top - h * 0.07, ex = back - h * 0.07, gap = Math.round(225 - top), lintel = 200 - h
    const slope = Math.max((eye - 50) / ex, 0.02)
    const far = Math.min(540, 65 / slope) // the line of sight ends on the water
    $("#sight").setAttribute("d", `M${ex} ${floor - eye}L${-far} ${floor - Math.max(-15, 50 - slope * far)}`)
    const a = $("#air"); a.setAttribute("d", `M${back + 2} ${floor - top - 3}V${floor - 225 + 3}`); $("#air-n").textContent = `${gap} ${T.cm}`; $("#air-n").setAttribute("y", floor - top - gap / 2 + 4)
    $("#r-door").textContent = lintel > 0 ? `${lintel} ${T.cm}` : T.duck
    $("#r-air").textContent = `${gap} ${T.cm}`
  }
  tallIn.addEventListener("input", stand); upper.addEventListener("change", stand); stand()

  // ---- an evening
  const at = $("#at"), first = $("#first"), bars = $$(".bar button"), sky = $(".sky"), who = $(".step .me")
  const coolOut = $("#cool"), day = $(".sky .day"), night = $(".sky .night"), play = $(".play")
  let cool = 10, sel = 1, timer = 0
  const clock = (m) => `${String(Math.floor(m / 60) % 24).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`
  const part = (v, a, b) => Math.min(1, Math.max(0, (v - a) / (b - a)))
  const spots = [[210, 252], [118, 118], [205, 245], [318, 118], [262, 250]]
  function evening() {
    const heat = first.checked ? 5 : 15, mins = [45, heat, cool, heat, 30], start = +at.value - 45
    let t = start
    const times = mins.map((m) => { const s = t; t += m; return s })
    $("#at-out").textContent = clock(+at.value); $("#cool").textContent = `${cool} ${T.min}`
    bars.forEach((b, i) => { b.style.setProperty("--m", mins[i]); b.setAttribute("aria-pressed", String(i === sel)); $("b", b).textContent = clock(times[i]); $("small", b).textContent = `${mins[i]} ${T.min}` })
    const s = T.steps[sel], when = times[sel] + mins[sel] / 2
    $("#s-title").textContent = s.title.replace("#", mins[sel]); $("#s-text").textContent = first.checked && s.first ? s.first : s.text; $("#s-src").innerHTML = first.checked && s.src1 ? s.src1 : s.src
    $("#ends").textContent = T.ends.replace("#", clock(t)).replace("@", clock(start))
    who.style.transform = `translate(${spots[sel][0]}px,${spots[sel][1]}px)`
    day.style.opacity = 1 - part(when, 17 * 60 + 10, 18 * 60); night.style.opacity = part(when, 18 * 60 + 40, 19 * 60 + 25)
  }
  const quietly = () => { clearInterval(timer); timer = 0; play.textContent = T.play }
  bars.forEach((b, i) => b.addEventListener("click", () => { quietly(); sel = i; evening() }))
  at.addEventListener("input", () => { evening() }); first.addEventListener("change", evening)
  $(".less").addEventListener("click", () => { cool = Math.max(5, cool - 5); evening() }); $(".more").addEventListener("click", () => { cool = Math.min(30, cool + 5); evening() })
  play.addEventListener("click", () => {
    if (timer) { quietly(); return }
    sel = 0; evening(); play.textContent = T.stop
    timer = setInterval(() => { if (sel === 4) { quietly(); return } sel++; evening() }, 2600)
  })
  evening()
})()
