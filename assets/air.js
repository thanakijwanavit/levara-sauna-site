// Air and water. A canvas lies over a finished picture and draws the same picture again, with what moves in it:
// hot air from 60 degrees on, steam over the stones, the surface of the pool, leaves in the wind. A depth map lets near things
// move against far things under the hand (assets/depth: red is near, green is leaves, blue says what fills a gap). PixiJS draws it with WebGPU. Without WebGPU the plain pictures stay.
(() => {
  const calm = matchMedia("(prefers-reduced-motion: reduce)")
  const here = document.currentScript.src
  const LIB = `struct U{F:vec4f,Y:vec4f,G:vec4f,K:vec4f,H:vec4f,M:vec4f,B:array<vec4f,3>,C:array<vec4f,6>};
@group(0) @binding(0) var<uniform> u:U;
@group(0) @binding(1) var s:sampler;
@group(0) @binding(2) var Z:texture_2d<f32>;
@group(0) @binding(3) var I:texture_2d<f32>;
struct V{@builtin(position) at:vec4f,@location(0) p:vec2f};
@vertex fn vs(@location(0) aPosition:vec2<f32>)->V{return V(vec4f(aPosition*2.-1.,0.,1.),vec2f(aPosition.x,1.-aPosition.y));}
fn near(v:vec2f)->f32{return textureSampleLevel(Z,s,v,0.).r;}
// Where the eye finds this point of the picture when it moves aside by Y.xy; what lies at depth Y.z stands still, and so do the outer edges. The look goes from near to
// far and ends at the first thing it meets, so a door frame hides what is behind it. On the other side of the frame a strip opens that no picture shows. The blue of the
// depth map says what fills it: 0 the edge is drawn out, .04 the first colour behind it runs on, 1 leaves are mirrored, else the boards run on to the point where they meet (G: x, y above, y below), up to that height.
fn eye(b:vec2f)->vec2f{let y=u.Y.xy*smoothstep(0.,.09,min(b.x,1.-b.x));let O=u.Y.z;var d=1.;for(var i=0;i<12;i++){let z=near(b+y*(d-O));if(z>=d){break;}
if(z>d-1./12.&&near(b+y*(z-O))>=z-.002){d=z;break;}d-=1./12.;}
var f=d+1./12.;for(var i=0;i<5;i++){let m=(d+f)*.5;if(near(b+y*(m-O))>=m){d=m;}else{f=m;}}
var q=b+y*(d-O);if(u.G.x>0.&&y.x!=0.){let k=vec2i(textureDimensions(Z));let e=sign(y.x)*4./f32(k.x);let x=q.x+e;let z=near(vec2f(x,b.y));let n=near(vec2f(q.x-e,b.y));
if(n-z>.05&&n-z>2.5*abs(z-near(vec2f(x+e,b.y)))&&n-d>.03&&d-z>.003){let w=b.x+y.x*(z-O);let c=textureLoad(Z,clamp(vec2i(vec2f(x,b.y)*vec2f(k)),vec2i(0),k-vec2i(1)),0).b;let up=b.y<.5;
if(c>.1&&c<1.){let v=select(u.G.z,u.G.y,up);let h=v+(b.y-v)*(x-u.G.x)/(w-u.G.x);q.y=select(max(h,c),min(h,c),up);}if(c>0.){q.x=select(x+q.x-w,x,c<1.);}}}return q;}
fn lod(t:texture_2d<f32>)->f32{return max(0.,log2(f32(textureDimensions(t).x)*u.F.z/u.K.y));} // one size of the picture for every pixel, else some jump to a coarse copy
fn hs(v:vec2i)->f32{let q=vec2u(v)*vec2u(1597334677u,3812015801u);return f32((q.x^q.y)*1597334677u)/4294967295.;} // whole numbers: neighbours agree exactly
fn n(v:vec2f)->f32{let c=floor(v);var f=clamp(v-c,vec2f(0.),vec2f(1.));let i=vec2i(c);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2i(1,0)),f.x),mix(hs(i+vec2i(0,1)),hs(i+vec2i(1)),f.x),f.y);}
fn fb(v:vec2f)->f32{return n(v)*.52+n(v*2.1+7.)*.3+n(v*4.3+3.)*.18;}
`
  // Where each number lies in U, four to a line: F crop, Y eye, G the point where the boards meet, T time, Q shape of the picture, R points across
  const AT = { F: 0, Y: 4, G: 8, T: 11, Q: 12, R: 13, A: 14, S: 15, H: 16, W: 19, M: 20, N: 23, B: 24, C: 36, E: 17, X: 18 }
  // Rooms and pool. A heat, H stones (x, y, half width), S steam, M hand, W water, B water fields, N depth from which things stand before the water, C rings
  const ROOM = LIB + `@fragment fn fs(@location(0) p:vec2f)->@location(0) vec4f{let T=u.G.w;let Q=u.K.x;let A=u.K.z;let H=u.H.xyz;let W=u.H.w;let M=u.M.xyz;let N=u.M.w;
let e=eye(u.F.xy+p*u.F.zw);let a=vec2f(e.x*Q,e.y);var add=vec3f(0.);var mul=1.;var g=e;
if(u.Y.w>0.){let l=textureSampleLevel(Z,s,e,0.).g*u.Y.w*(.3+1.1*n(vec2f(T*.23+a.x*.8,3.)));g+=l*vec2f(n(vec2f(a.x*3.+T*.4,a.y*3.-T*.3))-.5+(n(vec2f(a.x*12.-T*1.1,a.y*10.+T*.8))-.5)*.6,(n(vec2f(a.x*5.+9.,a.y*5.+T*.5))-.5)*.7);}
if(A>0.){let r=n(vec2f(a.x*8.,a.y*15.+T*1.5))-.5;let q=n(vec2f(a.x*19.+7.,a.y*33.+T*3.1))-.5;
let h=(H.y-e.y)/.5;var k=0.;if(H.z>0.){let w=(e.x-H.x)/(H.z*(1.+1.5*max(h,0.)));k=exp(-w*w*1.5)*smoothstep(-.02,.06,h)*(1.-smoothstep(.3,1.,h));}
let v=vec2f((e.x-M.x)*Q,e.y-M.y);let m=M.z*exp(-dot(v,v)*26.);
g+=vec2f(r*.68+q*.32,(r-q)*.22)*A*(1.+k*.9+m*4.6);
let d=fb(vec2f(a.x*5.+sin(T*.5+e.y*6.)*.25,e.y*5.+T*.62));add=vec3f(1.,.87,.74)*k*smoothstep(.36,.82,d)*u.K.w;}
if(W>0.){for(var i=0;i<3;i++){let b=u.B[i];if(e.x>b.x&&e.x<b.z&&e.y>b.y&&e.y<b.w&&near(e)<N){
let y=(e.y-b.y)/(u.B[0].w-b.y);let z=1./(y+.16);let r=vec2f((e.x-.5)*Q*z*3.2,z*5.4);
let j=n(r*vec2f(1.,2.)+vec2f(T*.22,-T*.62))-.5;let f=n(r*vec2f(2.3,4.4)+vec2f(-T*.34,-T*.95)+4.)-.5;
var d=vec2f(j*.75+f*.35,j*.9+f*.7);
for(var c=0;c<6;c++){let o=u.C[c];let t=T-o.z;if(o.z>0.&&t<5.){let v=vec2f((e.x-o.x)*Q,(e.y-o.y)*3.4);let l=length(v)+1e-4;let x=l-t*.085*(1.+.4*o.y);
let q=sin(x*150.)*exp(-x*x*900.)*exp(-t*.75);d+=v/max(l-1e-4,1e-6)*q*1.7;mul+=q*.42;}}
g=clamp(e+d*vec2f(.011,.02)*(.22+y)*W,b.xy+vec2f(.002,.004),b.zw-vec2f(.002,.004));if(near(g)>N){g=e;}mul+=(j*.5+f*.45)*.55*(.4+y)*W;}}}
let c=textureSampleLevel(I,s,g,lod(I)).rgb*mul;return vec4f(c+add*(1.-c),1.);}`
  // Stones. I dry, J with steam, W how much (here H.x), E seconds since the water, X where it fell
  const STONES = LIB + `@group(0) @binding(4) var J:texture_2d<f32>;
fn df(q:vec2f,l:f32)->vec3f{return textureSampleLevel(J,s,q,l).rgb-textureSampleLevel(I,s,q,l).rgb;}
@fragment fn fs(@location(0) p:vec2f)->@location(0) vec4f{let T=u.G.w;let Q=u.K.x;let M=u.H.x;let E=u.H.y;let X=u.H.z;let e=eye(u.F.xy+p*u.F.zw);let a=vec2f(e.x*Q,e.y);
let w=n(vec2f(a.x*9.,a.y*15.+T*1.9))-.5;let b=e+vec2f(w*.0024*(1.-smoothstep(.4,.8,e.y)),0.);
let rise=smoothstep(0.,.3,e.y-(.66-E*.62));let v=(e.x-X)/.22;let close=.62+.38*exp(-v*v);
let L=lod(I);var c=textureSampleLevel(I,s,b,L).rgb;let soft=df(e,5.);c+=(textureSampleLevel(J,s,b,L).rgb-c-soft)*clamp(M,0.,1.)*mix(rise*.45,1.,smoothstep(.42,.66,e.y));
let k=vec2f(fb(a*2.6+vec2f(0.,T*.34)),fb(a*2.6+vec2f(5.,T*.29)))-.5;
let f=fract(T*.13);let g=fract(T*.13+.5);let h=abs(f*2.-1.);
let s0=max(df(e+vec2f(k.x*.34*f,.26*f+k.y*.1*f-.02),4.),vec3f(0.));let s1=max(df(e+vec2f(k.y*.34*g,.26*g+k.x*.1*g-.02),4.),vec3f(0.));
let puff=smoothstep(.24,.78,fb(a*vec2f(2.7,2.2)+k*1.5+vec2f(0.,T*.42)));
var t=(mix(s0,s1,h)*(.12+1.05*puff)+soft*.14)*rise*close*M*(1.-.75*smoothstep(.5,.78,e.y));t/=1.+t*.85;
return vec4f(c+t*(1.-c*.7),1.);}`

  // Ask for the adapter while the first picture loads. Only fetch Pixi once
  // the picture is available, and only for a real hardware adapter.
  const layers = new Set(); let card = null, falls = 0
  const first = () => new Promise((go) => { const img = document.querySelector(".scene img"); if (img.complete) return go(); for (const k of ["load", "error"]) img.addEventListener(k, go, { once: true }); setTimeout(go, 4000) })
  let pendingAdapter
  const adapterForPage = () => pendingAdapter ||= navigator.gpu.requestAdapter({ powerPreference: "high-performance" }).catch(() => null)
  const open = () => card ||= (async () => {
    const adapter = await adapterForPage(); pendingAdapter = null; if (!adapter || adapter.info?.isFallbackAdapter) throw Error("no WebGPU here")
    const [device, P] = await Promise.all([adapter.requestDevice(), import(new URL("pixi-ca1defe9cb.js", here))])
    device.lost.then(() => { // another one is asked for, three times in a visit; until it is there the plain pictures stand
      card = null; for (const it of layers) { it.lost = true; it.canvas.style.visibility = "hidden" }
      if (++falls < 4) setTimeout(() => { for (const it of layers) it.born().then(() => it.back?.(), (e) => console.warn("still pictures:", e.message)) }, 600)
    })
    return { P, gpu: { adapter, device } }
  })()

  async function make(canvas, source) {
    const u = new Float32Array(60), it = { canvas, lost: true }; let then = 0, late = 0, fine = 1, pictures, P, r, all, mesh, shader, root
    it.set = (k, v) => { if (typeof v === "number") u[AT[k]] = v; else u.set(v, AT[k]) }
    it.born = async () => {
      let gpu; ({ P, gpu } = await open()); r = new P.WebGPURenderer(); pictures = new Map(); mesh = null
      await r.init({ canvas, gpu, width: canvas.width, height: canvas.height, resolution: 1, antialias: false, backgroundAlpha: 1, skipExtensionImports: true, gcActive: false })
      root = new P.Container(); all = new P.UniformGroup({ v: { value: u, type: "vec4<f32>", size: 15 } }); it.lost = false
    }
    it.texture = (img) => { // one upload for every picture
      const key = img.currentSrc || img.src, had = pictures.get(key)
      if (had) return had.on
      if (!img.complete || !img.naturalWidth) return null
      const p = { on: null }, mine = pictures; mine.set(key, p) // PixiJS keeps it for the whole visit (gcActive: false), so the copy it came from can go
      createImageBitmap(img).then((b) => { if (mine !== pictures || it.lost) return b.close(); const t = new P.ImageSource({ resource: b, autoGenerateMipmaps: true, autoGarbageCollect: false, alphaMode: "no-premultiply-alpha" }); r.texture.initSource(t); b.close(); p.on = t }).catch(() => mine.delete(key))
      return null
    }
    it.draw = (Z, I, J) => {
      if (!mesh) {
        shader = new P.Shader({ gpuProgram: P.GpuProgram.from({ vertex: { source, entryPoint: "vs" }, fragment: { source, entryPoint: "fs" } }), resources: { u: all, s: new P.TextureStyle({ addressMode: "mirror-repeat", scaleMode: "linear" }), Z, I, ...J ? { J } : {} } })
        mesh = new P.Mesh({ geometry: new P.Geometry({ attributes: { aPosition: { buffer: new Float32Array([0, 0, 2, 0, 0, 2]), format: "float32x2" } } }), shader }); root.addChild(mesh)
      }
      shader.resources.Z = Z; shader.resources.I = I; if (J) shader.resources.J = J
      all.update(); r.render({ container: root })
    }
    it.fit = (img, px, py) => { // the same crop as object-fit: cover
      const ratio = img.naturalWidth / img.naturalHeight, W = canvas.clientWidth, H = canvas.clientHeight, most = Math.min(devicePixelRatio || 1, W < 700 ? 1.75 : 1.5), t = performance.now(), dt = t - then; then = t
      late = dt > 42 && dt < 1000 ? late + 1 : Math.max(0, late - 2); if (late > 20) { late = 0; fine *= 0.8 } // a weak device draws fewer points, so the walk stays smooth
      const d = Math.max(Math.min(1, most), most * fine), cw = Math.round(W * d), ch = Math.round(H * d)
      if (canvas.width !== cw || canvas.height !== ch) r.resize(cw, ch)
      const w = Math.max(W, H * ratio), h = w / ratio, x = (W - w) * px, y = (H - h) * py
      it.map = [-x / w, -y / h, W / w, H / h]; it.set("F", it.map); it.set("Q", ratio); it.set("R", canvas.width)
    }
    it.share = (img) => { // which part of the width the style sheet shows: 0 left, 1 right
      const k = (img.currentSrc || img.src) + innerWidth; if (img.k !== k) { img.k = k; img.px = parseFloat(getComputedStyle(img).objectPosition) / 100 }
      return img.px
    }
    it.picture = (img, head, stand) => { // a picture and its depth, seen from where the eye is; false while it loads
      const t = it.texture(img); if (!t) return false
      const map = depth(img), z = map && it.texture(map), [x] = head.step(stand, canvas.clientWidth < 760), ratio = img.naturalWidth / img.naturalHeight
      it.fit(img, it.share(img), 0.5); it.both = [z || t, t]
      const reach = ratio < 1 ? Math.min(1, 0.4 + 4 * Math.min(it.map[0], 1 - it.map[0] - it.map[2])) : 1 // a tablet shows a tall picture to its outer edges: there the eye moves less
      it.set("Y", [z ? x * reach * 0.03 / ratio : 0, 0, map ? map.focus : 0, z ? 0.006 * head.power : 0]) // only from side to side: boards and the edge of the pool stay straight
      it.set("G", map?.meet || [0.5, 0.5, 0.5])
      return true
    }
    await it.born(); layers.add(it); return it
  }
  // One depth map for every picture. FOCUS: the depth that stands still, which is the wall with the door
  const FOCUS = { "pool-wide": 0.25, "pool-tall": 0.17, "door1-wide": 0.46, "door1-tall": 0.58, "infrared-wide": 0.3, "infrared-tall": 0.2, "door3-wide": 0.33, "door3-tall": 0.25,
    "hot-wide": 0.3, "hot-tall": 0.18, "look-wide": 0.51, "look-tall": 0.59, "water-wide": 0.85, "water-tall": 0.85, "vestibule-wide": 0.4, "vestibule-tall": 0.4, "stones-dry": 0.4 }
  // Where the boards of ceiling and floor meet in the distance: x, height for the ceiling, height for the floor
  const MEET = { "door1-tall": [0.49, 0.48, 0.52], "door1-wide": [0.5, 0.47, 0.52], "door3-tall": [0.506, 0.47, 0.47], "door3-wide": [0.505, 0.45, 0.45] }
  const maps = new Map()
  const depth = (img) => {
    const [, dir, name, v] = (img.currentSrc || img.src).match(/^(.*)img\/([a-z0-9]+-[a-z]+)-\d+\.webp(.*)$/) || []
    if (!(name in FOCUS)) return null
    if (!maps.has(name)) { const m = new Image(); m.src = `${dir}depth/${name}.webp${v}`; m.focus = FOCUS[name]; m.meet = MEET[name]; maps.set(name, m) }
    return maps.get(name)
  }
  // The eye: it follows the pointer or the finger, and sways a little by itself. "power" goes to 0 while the walk moves on.
  function eye(el) {
    const v = { x: 0, y: 0, power: 0, then: 0 }; let tx = 0, ty = 0
    const aim = (e) => { const r = el.getBoundingClientRect(); tx = Math.max(-1, Math.min(1, (e.clientX - r.left) / r.width * 2 - 1)); ty = Math.max(-1, Math.min(1, (e.clientY - r.top) / r.height * 2 - 1)) }
    const home = (e) => { if (e.type === "pointerleave" || e.pointerType !== "mouse") tx = ty = 0 }
    for (const k of ["pointermove", "pointerdown"]) el.addEventListener(k, aim, { passive: true })
    for (const k of ["pointerleave", "pointerup", "pointercancel"]) el.addEventListener(k, home, { passive: true })
    v.step = (stand, touch) => {
      const t = performance.now(), dt = Math.min(60, t - v.then); v.then = t
      const follow = 1 - Math.exp(-dt / 150)
      v.x = window.sauna.mix(v.x, tx, follow); v.y = window.sauna.mix(v.y, ty, follow)
      v.power = window.sauna.mix(v.power, stand, 1 - Math.exp(-dt / (stand ? 380 : 70)))
      const own = touch ? 0.62 : 0.3
      return [(v.x * (1 - own * 0.4) + own * Math.sin(t / 2300)) * v.power, (v.y * 0.8 + own * 0.5 * Math.sin(t / 3100 + 1)) * v.power]
    }
    return v
  }
  const layer = () => { const c = document.createElement("canvas"); c.className = "air"; c.setAttribute("aria-hidden", "true"); return c }

  // ---- the walk
  const stage = document.querySelector(".stage"), cams = [...document.querySelectorAll(".scene .cam")]
  const SPOTS = { // in shares of the picture
    wide: { 0: { water: [[0, 0.811, 1, 1]] }, 1: {}, 2: {}, 7: {}, 3: { heat: [0, 0, 0] }, 4: { heat: [0.705, 0.765, 0.085] }, 5: { heat: [0.722, 0.655, 0.075] },
      6: { water: [[0.101, 0.58, 0.345, 0.862], [0.366, 0.58, 0.634, 0.862], [0.655, 0.58, 0.9012, 0.862]], front: 0.7 } },
    tall: { 0: { water: [[0, 0.709, 1, 1]] }, 1: {}, 2: {}, 7: {}, 3: { heat: [0, 0, 0] }, 4: { heat: [0.88, 0.735, 0.13] }, 5: { heat: [0.9, 0.63, 0.12] },
      6: { water: [[0.045, 0.538, 0.166, 0.79], [0.2075, 0.538, 0.7915, 0.79], [0.83, 0.538, 0.95, 0.79]], front: 0.7 } } }
  let room, sheet, head, stand = 1, at = -1, temp = 26, ask = 0, seen = true, hand = [0, 0, 0], ringAt = 0
  const rings = new Float32Array(24), pads = Array.from({ length: 3 }, () => [2, 2, 2, 2])
  const now = () => performance.now() / 1000 % 3600 + 10
  const spot = (i) => SPOTS[stage.clientWidth / stage.clientHeight < 0.86 ? "tall" : "wide"][i]
  function draw() {
    ask = 0
    const s = spot(at); if (!s || !seen || calm.matches || room.lost) { sheet.style.visibility = "hidden"; return }
    const img = cams[at].querySelector(":scope > picture img")
    ask = requestAnimationFrame(draw)
    if (!room.picture(img, head, stand)) return
    const heat = s.heat ? window.sauna.part(temp, 54, 90) : 0
    room.set("T", now()); room.set("A", heat ? 0.0004 + 0.0006 * heat : 0); room.set("S", 0.42 * heat)
    room.set("H", s.heat || [0, 0, 0]); room.set("W", s.water ? 1 : 0)
    room.set("B", (s.water || []).concat(pads).slice(0, 3).flat()); room.set("N", s.front || 9)
    hand[2] *= 0.965; room.set("M", hand); room.set("C", rings)
    room.draw(...room.both); sheet.style.visibility = "inherit"
    if (head.power > 0.95 && cams[at + 1]) { const p = cams[at + 1].querySelector(":scope > picture img"), m = room.texture(p) && depth(p); if (m) room.texture(m) } // the next room is ready before the way leads there
  }
  const wake = () => { if (!ask && room) ask = requestAnimationFrame(draw) }
  async function start() {
    sheet = layer(); room = await make(sheet, ROOM); room.back = wake
    head = eye(stage)
    stage.air = (i, j, u, t) => { // the walk says where it is
      temp = t; stand = +(i === j); const a = spot(i), b = spot(j), k = u < 0.5 ? (a ? i : b ? j : -1) : (b ? j : a ? i : -1)
      if (k !== at) { at = k; if (k >= 0) cams[k].querySelector(":scope > picture").after(sheet) }
      wake()
    }
    const touch = (e, tap) => { // the hand stirs the air, or draws rings on the water
      const s = spot(at); if (!s || !room.map || e.target.closest?.("button,a")) return
      const r = stage.getBoundingClientRect(), m = room.map, x = m[0] + (e.clientX - r.left) / r.width * m[2], y = m[1] + (e.clientY - r.top) / r.height * m[3]
      if (s.heat) hand = [x, y, Math.min(1, hand[2] + (tap ? 1 : 0.25))]
      const t = now()
      if (s.water?.some((b) => x > b[0] && x < b[2] && y > b[1] && y < b[3]) && (tap || t - ringAt > 0.22)) { rings.copyWithin(4, 0, 20); rings.set([x, y, t]); ringAt = t }
    }
    stage.addEventListener("pointermove", (e) => touch(e, false), { passive: true }); stage.addEventListener("pointerdown", (e) => touch(e, true), { passive: true })
    new IntersectionObserver((v) => { seen = v[0].isIntersecting; if (seen) wake() }).observe(stage)
    dispatchEvent(new Event("air"))
  }

  // ---- the stones
  const stones = document.querySelector(".stones"), pics = stones.querySelectorAll("img")
  async function steam() {
    const c = layer(), it = await make(c, STONES)
    let live = false, req = 0, t0 = -99, x = 0.5, m = 0.12
    pics[1].after(c); const head = eye(stones)
    const frame = () => {
      req = 0; if (!live || calm.matches || it.lost) { c.style.visibility = "hidden"; return }
      req = requestAnimationFrame(frame)
      const d = it.texture(pics[0]), s = it.texture(pics[1]); if (!d || !s) return
      const map = depth(pics[0]), z = map && it.texture(map), [ex, ey] = head.step(1, c.clientWidth < 760), ratio = pics[0].naturalWidth / pics[0].naturalHeight
      it.set("Y", [z ? ex * 0.034 / ratio : 0, z ? ey * 0.02 : 0, map ? map.focus : 0, 0])
      it.fit(pics[0], it.share(pics[0]), 0.5)
      const e = performance.now() / 1000 - t0, want = e < 0.45 ? 1.25 : e < 4.6 ? 1 : 0.12
      m += (want - m) * (want > m ? 0.09 : 0.016)
      it.set("T", now()); it.set("H", [m, e < 12 ? e + 0.12 : 9, x])
      it.draw(z || d, d, s); c.style.visibility = "visible"
    }
    stones.addEventListener("pour", (e) => { t0 = performance.now() / 1000; x = e.detail == null || !it.map ? 0.46 : it.map[0] + e.detail * it.map[2] })
    const go = () => { if (live && !req) req = requestAnimationFrame(frame) }; it.back = go
    new IntersectionObserver((v) => { live = v[0].isIntersecting; go() }, { rootMargin: "20%" }).observe(stones)
  }
  // ---- the room view beside the plan
  async function view() {
    const box = document.querySelector(".view .shot"), c = layer(), it = await make(c, ROOM), head = eye(box); let live = false, req = 0, was, since = 0
    box.append(c)
    const frame = () => {
      req = 0; if (!live || calm.matches || it.lost) { c.style.visibility = "hidden"; return }
      req = requestAnimationFrame(frame)
      const img = box.querySelector("img.on"), t = performance.now()
      if (img !== was) { was = img; since = t; head.power = 0 } // another room: first the plain pictures change, then this one moves
      if (!img || t - since < 540 || !it.picture(img, head, 1)) { c.style.visibility = "hidden"; return }
      it.set("T", now()); it.set("N", 9); it.draw(...it.both); c.style.visibility = "visible"
    }
    const go = () => { if (live && !req) req = requestAnimationFrame(frame) }; it.back = go
    new IntersectionObserver((v) => { live = v[0].isIntersecting; go() }).observe(box)
  }
  // each layer is made when its place comes near. Whoever wants less motion keeps the pictures
  const soon = (e, f) => {
    let w; const look = () => {
      if (calm.matches || w) return
      w = new IntersectionObserver((v) => { if (!v.some((q) => q.isIntersecting)) return; w.disconnect(); if (!card) adapterForPage(); first().then(f).catch((err) => console.warn("still pictures:", err.message)) }, { rootMargin: "100%" }); w.observe(e)
    }
    look(); calm.addEventListener("change", look)
  }
  if (navigator.gpu) { soon(stage, start); soon(stones, steam); soon(document.querySelector(".view .shot"), view) }
})()
