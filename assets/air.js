// Air and water. A canvas lies over a finished picture and draws the same picture again, with what moves in it:
// hot air from 60 degrees on, steam over the stones, the surface of the pool. Without WebGL the plain pictures stay.
(() => {
  const calm = matchMedia("(prefers-reduced-motion: reduce)")
  const VS = `#version 300 es
in vec2 a;out vec2 p;void main(){p=vec2(a.x,1.-a.y);gl_Position=vec4(a*2.-1.,0,1);}`
  const LIB = `#version 300 es
precision highp float;in vec2 p;out vec4 o;uniform vec4 F;uniform float T,Q,R;
float lod(sampler2D t){return max(0.,log2(float(textureSize(t,0).x)*F.z/R));} // one size of the picture for every pixel, else some jump to a coarse copy
float hs(ivec2 v){uvec2 q=uvec2(v)*uvec2(1597334677u,3812015801u);return float((q.x^q.y)*1597334677u)/4294967295.;} // whole numbers: neighbours agree exactly
float n(vec2 v){vec2 c=floor(v),f=clamp(v-c,0.,1.);ivec2 i=ivec2(c);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+ivec2(1,0)),f.x),mix(hs(i+ivec2(0,1)),hs(i+1),f.x),f.y);}
float fb(vec2 v){return n(v)*.52+n(v*2.1+7.)*.3+n(v*4.3+3.)*.18;}`
  // Rooms and pool. A heat, H stones (x, y, half width), S steam, M hand, W water, B water fields, N what stands before the water, C rings
  const ROOM = LIB + `
uniform sampler2D I;uniform float A,S,W;uniform vec3 H,M,C[6];uniform vec4 B[3],N;
void main(){vec2 u=F.xy+p*F.zw,a=vec2(u.x*Q,u.y);vec3 add=vec3(0);float mul=1.;vec2 s=u;
if(A>0.){float r=n(vec2(a.x*8.,a.y*15.+T*1.5))-.5,q=n(vec2(a.x*19.+7.,a.y*33.+T*3.1))-.5;
float h=(H.y-u.y)/.5,w=(u.x-H.x)/(H.z*(1.+1.5*max(h,0.)));float k=H.z>0.?exp(-w*w*1.5)*smoothstep(-.02,.06,h)*(1.-smoothstep(.3,1.,h)):0.;
float m=M.z*exp(-dot(vec2((u.x-M.x)*Q,u.y-M.y),vec2((u.x-M.x)*Q,u.y-M.y))*26.);
s+=vec2(r*.68+q*.32,(r-q)*.22)*A*(1.+k*.9+m*4.6);
float d=fb(vec2(a.x*5.+sin(T*.5+u.y*6.)*.25,u.y*5.+T*.62));add=vec3(1.,.87,.74)*k*smoothstep(.36,.82,d)*S;}
if(W>0.){for(int i=0;i<3;i++){vec4 b=B[i];if(u.x>b.x&&u.x<b.z&&u.y>b.y&&u.y<b.w&&!(u.x>N.x&&u.x<N.z&&u.y>N.y&&u.y<N.w)){
float y=(u.y-b.y)/(B[0].w-b.y),z=1./(y+.16);vec2 g=vec2((u.x-.5)*Q*z*3.2,z*5.4);
float e=n(g*vec2(1.,2.)+vec2(T*.22,-T*.62))-.5,f=n(g*vec2(2.3,4.4)+vec2(-T*.34,-T*.95)+4.)-.5;
vec2 d=vec2(e*.75+f*.35,e*.9+f*.7);
for(int c=0;c<6;c++){float t=T-C[c].z;if(C[c].z>0.&&t<5.){vec2 v=vec2((u.x-C[c].x)*Q,(u.y-C[c].y)*3.4);float l=length(v)+1e-4,x=l-t*.085*(1.+.4*C[c].y);
d+=normalize(v)*sin(x*150.)*exp(-x*x*900.)*exp(-t*.75)*1.7;mul+=sin(x*150.)*exp(-x*x*900.)*exp(-t*.75)*.42;}}
s=clamp(u+d*vec2(.011,.02)*(.22+y)*W,b.xy+vec2(.002,.004),b.zw-vec2(.002,.004));mul+=(e*.5+f*.45)*.55*(.4+y)*W;}}}
o=vec4(textureLod(I,s,lod(I)).rgb*mul,1.);o.rgb+=add*(1.-o.rgb);}`
  // Stones. D dry, S with steam, M how much, E seconds since the water, X where it fell
  const STONES = LIB + `
uniform sampler2D D,S;uniform float M,E,X;
vec3 df(vec2 q,float l){return textureLod(S,q,l).rgb-textureLod(D,q,l).rgb;}
void main(){vec2 u=F.xy+p*F.zw,a=vec2(u.x*Q,u.y);
float w=n(vec2(a.x*9.,a.y*15.+T*1.9))-.5;vec2 b=u+vec2(w*.0024*(1.-smoothstep(.4,.8,u.y)),0.);
float rise=smoothstep(0.,.3,u.y-(.66-E*.62)),near=.62+.38*exp(-pow((u.x-X)/.22,2.));
vec3 c=textureLod(D,b,lod(D)).rgb,soft=df(u,5.);c+=(textureLod(S,b,lod(D)).rgb-c-soft)*clamp(M,0.,1.)*mix(rise*.45,1.,smoothstep(.42,.66,u.y));
vec2 k=vec2(fb(a*2.6+vec2(0.,T*.34)),fb(a*2.6+vec2(5.,T*.29)))-.5;
float f=fract(T*.13),g=fract(T*.13+.5),h=abs(f*2.-1.);
vec3 s0=max(df(u+vec2(k.x*.34*f,.26*f+k.y*.1*f-.02),4.),0.),s1=max(df(u+vec2(k.y*.34*g,.26*g+k.x*.1*g-.02),4.),0.);
float puff=smoothstep(.24,.78,fb(a*vec2(2.7,2.2)+k*1.5+vec2(0.,T*.42)));
vec3 st=(mix(s0,s1,h)*(.12+1.05*puff)+soft*.14)*rise*near*M*(1.-.75*smoothstep(.5,.78,u.y));st/=1.+st*.85;
o=vec4(c+st*(1.-c*.7),1.);}`

  function make(canvas, fs, names) {
    const gl = canvas.getContext("webgl2", { alpha: false, antialias: false, depth: false, powerPreference: "high-performance" })
    if (!gl) return null
    const prog = gl.createProgram()
    for (const [k, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, fs]]) {
      const h = gl.createShader(k); gl.shaderSource(h, s); gl.compileShader(h)
      if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(h)); return null }
      gl.attachShader(prog, h)
    }
    gl.linkProgram(prog); if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null
    gl.useProgram(prog); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 2, 0, 0, 2]), gl.STATIC_DRAW)
    const at = gl.getAttribLocation(prog, "a"); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0)
    const loc = Object.fromEntries(names.map((n) => [n, gl.getUniformLocation(prog, n)])), textures = new Map()
    const it = { gl, loc, lost: false }
    canvas.addEventListener("webglcontextlost", () => { it.lost = true; canvas.style.visibility = "hidden" })
    it.texture = (img) => { // one upload for every picture
      const key = img.currentSrc || img.src
      if (textures.has(key)) return textures.get(key)
      if (!img.complete || !img.naturalWidth) return null
      const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img); gl.generateMipmap(gl.TEXTURE_2D)
      for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v)
      textures.set(key, t); return t
    }
    it.fit = (img, px, py) => { // the same crop as object-fit: cover
      const ratio = img.naturalWidth / img.naturalHeight, W = canvas.clientWidth, H = canvas.clientHeight, d = Math.min(devicePixelRatio || 1, W < 700 ? 1.75 : 1.5)
      if (canvas.width !== Math.round(W * d) || canvas.height !== Math.round(H * d)) { canvas.width = Math.round(W * d); canvas.height = Math.round(H * d) }
      gl.viewport(0, 0, canvas.width, canvas.height)
      const w = Math.max(W, H * ratio), h = w / ratio, x = (W - w) * px, y = (H - h) * py
      it.map = [-x / w, -y / h, W / w, H / h]; gl.uniform4fv(loc.F, it.map); gl.uniform1f(loc.Q, ratio); gl.uniform1f(loc.R, canvas.width)
    }
    return it
  }
  const layer = () => { const c = document.createElement("canvas"); c.className = "air"; c.setAttribute("aria-hidden", "true"); return c }

  // ---- the walk
  const stage = document.querySelector(".stage"), cams = [...document.querySelectorAll(".scene .cam")]
  const SPOTS = { // in shares of the picture
    wide: { 0: { water: [[0, 0.811, 1, 1]] }, 3: { heat: [0, 0, 0] }, 4: { heat: [0.705, 0.765, 0.085] }, 5: { heat: [0.722, 0.655, 0.075] },
      6: { water: [[0.101, 0.58, 0.345, 0.862], [0.366, 0.58, 0.634, 0.862], [0.655, 0.58, 0.905, 0.862]], front: [0.732, 0.785, 1, 1] } },
    tall: { 0: { water: [[0, 0.709, 1, 1]] }, 3: { heat: [0, 0, 0] }, 4: { heat: [0.88, 0.735, 0.13] }, 5: { heat: [0.9, 0.63, 0.12] },
      6: { water: [[0.045, 0.538, 0.166, 0.79], [0.206, 0.538, 0.796, 0.79], [0.83, 0.538, 0.95, 0.79]], front: [0.63, 0.695, 1, 1] } } }
  let room, sheet, at = -1, temp = 26, ask = 0, seen = true, hand = [0, 0, 0], ringAt = 0
  const rings = new Float32Array(18), pads = Array.from({ length: 3 }, () => [2, 2, 2, 2])
  const now = () => performance.now() / 1000 % 3600 + 10
  const spot = (i) => SPOTS[stage.clientWidth / stage.clientHeight < 0.86 ? "tall" : "wide"][i]
  function draw() {
    ask = 0
    const s = spot(at); if (!s || !seen || calm.matches || room.lost) { sheet.style.visibility = "hidden"; return }
    const img = cams[at].querySelector(":scope > picture img"), t = room.texture(img), { gl, loc } = room
    ask = requestAnimationFrame(draw)
    if (!t) return
    gl.bindTexture(gl.TEXTURE_2D, t); room.fit(img, 0.5, 0.5)
    const heat = s.heat ? Math.min(1, Math.max(0, (temp - 54) / 36)) : 0
    gl.uniform1f(loc.T, now()); gl.uniform1f(loc.A, heat ? 0.0004 + 0.0006 * heat : 0); gl.uniform1f(loc.S, 0.42 * heat)
    gl.uniform3fv(loc.H, s.heat || [0, 0, 0]); gl.uniform1f(loc.W, s.water ? 1 : 0)
    gl.uniform4fv(loc.B, (s.water || []).concat(pads).slice(0, 3).flat()); gl.uniform4fv(loc.N, s.front || [2, 2, 2, 2])
    hand[2] *= 0.965; gl.uniform3fv(loc.M, hand); gl.uniform3fv(loc.C, rings)
    gl.drawArrays(gl.TRIANGLES, 0, 3); sheet.style.visibility = "inherit"
  }
  const wake = () => { if (!ask && room) ask = requestAnimationFrame(draw) }
  function start() {
    sheet = layer(); room = make(sheet, ROOM, ["F", "T", "Q", "R", "A", "S", "W", "H", "M", "B", "N", "C"])
    if (!room) return
    stage.air = (i, j, u, t) => { // the walk says where it is
      temp = t; const a = spot(i), b = spot(j), k = u < 0.5 ? (a ? i : b ? j : -1) : (b ? j : a ? i : -1)
      if (k !== at) { at = k; if (k >= 0) cams[k].querySelector(":scope > picture").after(sheet) }
      wake()
    }
    const touch = (e, tap) => { // the hand stirs the air, or draws rings on the water
      const s = spot(at); if (!s || !room.map || e.target.closest?.("button,a")) return
      const r = stage.getBoundingClientRect(), m = room.map, x = m[0] + (e.clientX - r.left) / r.width * m[2], y = m[1] + (e.clientY - r.top) / r.height * m[3]
      if (s.heat) hand = [x, y, Math.min(1, hand[2] + (tap ? 1 : 0.25))]
      const t = now()
      if (s.water?.some((b) => x > b[0] && x < b[2] && y > b[1] && y < b[3]) && (tap || t - ringAt > 0.22)) { rings.copyWithin(3, 0, 15); rings.set([x, y, t]); ringAt = t }
    }
    stage.addEventListener("pointermove", (e) => touch(e, false), { passive: true }); stage.addEventListener("pointerdown", (e) => touch(e, true), { passive: true })
    new IntersectionObserver((v) => { seen = v[0].isIntersecting; if (seen) wake() }).observe(stage)
    dispatchEvent(new Event("air"))
  }

  // ---- the stones
  const stones = document.querySelector(".stones"), pics = stones.querySelectorAll("img")
  function steam() {
    const c = layer(), it = make(c, STONES, ["F", "T", "Q", "R", "D", "S", "M", "E", "X"]); if (!it) return
    let live = false, req = 0, t0 = -99, x = 0.5, m = 0.12
    pics[1].after(c); const { gl, loc } = it; gl.uniform1i(loc.D, 0); gl.uniform1i(loc.S, 1)
    const frame = () => {
      req = 0; if (!live || calm.matches || it.lost) { c.style.visibility = "hidden"; return }
      req = requestAnimationFrame(frame)
      const d = it.texture(pics[0]), s = it.texture(pics[1]); if (!d || !s) return
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, s); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, d)
      it.fit(pics[0], c.clientWidth < 761 ? 0.42 : 0.5, 0.5)
      const e = performance.now() / 1000 - t0, want = e < 0.45 ? 1.25 : e < 4.6 ? 1 : 0.12
      m += (want - m) * (want > m ? 0.09 : 0.016)
      gl.uniform1f(loc.T, now()); gl.uniform1f(loc.M, m); gl.uniform1f(loc.E, e < 12 ? e + 0.12 : 9); gl.uniform1f(loc.X, x)
      gl.drawArrays(gl.TRIANGLES, 0, 3); c.style.visibility = "visible"
    }
    stones.addEventListener("pour", (e) => { t0 = performance.now() / 1000; x = e.detail == null || !it.map ? 0.46 : it.map[0] + e.detail * it.map[2] })
    new IntersectionObserver((v) => { live = v[0].isIntersecting; if (live && !req) req = requestAnimationFrame(frame) }, { rootMargin: "20%" }).observe(stones)
  }
  try { start(); steam() } catch (err) { console.warn("still pictures:", err.message) }
})()
