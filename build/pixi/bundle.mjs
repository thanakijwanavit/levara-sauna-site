// node bundle.mjs : PixiJS, only what entry.mjs names, in one file under the name of its content (assets/pixi-HASH.js); assets/air.js then asks for that name.
// Once before it: npm ci --ignore-scripts. The version and where it comes from: pixi.lock.json
// PixiJS opens a small WebGL context by itself to ask for the precision of a program it never runs here. This page draws with WebGPU only, so that question gets a fixed answer
import { build } from 'esbuild'; import { createHash } from 'node:crypto'; import { brotliCompressSync, gzipSync } from 'node:zlib'; import { readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
process.chdir(import.meta.dirname); const A = '../../assets/'; let asked = 0
const own = { name: 'no webgl', setup(b) { b.onLoad({ filter: /getTestContext\.mjs$/ }, () => { asked++; return { contents: 'export const getTestContext = () => ({ FRAGMENT_SHADER: 0, HIGH_FLOAT: 0, MAX_TEXTURE_IMAGE_UNITS: 0, getShaderPrecisionFormat: () => ({ precision: 23 }), getParameter: () => 16, isContextLost: () => false })', loader: 'js' } }) } }
const r = await build({ entryPoints: ['entry.mjs'], bundle: true, format: 'esm', minify: true, write: false, target: 'es2022', legalComments: 'none', logLevel: 'warning', plugins: [own], banner: { js: '/*! PixiJS 8.24.0 (pixijs.com), MIT. Only its WebGPU side; made by build/pixi/bundle.mjs */' } })
if (asked !== 1) throw Error('PixiJS asks for WebGL in another way now')
const b = r.outputFiles[0].contents, name = `pixi-${createHash('sha256').update(b).digest('hex').slice(0, 10)}.js`, air = readFileSync(A + 'air.js', 'utf8'), to = air.replace(/new URL\("pixi-[0-9a-f]{10}\.js", here\)/, `new URL("${name}", here)`); if (!to.includes(name)) throw Error('air.js does not ask for the file any more')
for (const f of readdirSync(A)) if (/^pixi-[0-9a-f]{10}\.js$/.test(f) && f !== name) rmSync(A + f)
writeFileSync(A + name, b); if (to !== air) writeFileSync(A + 'air.js', to); console.log(`assets/${name}`, b.length, 'gzip', gzipSync(b).length, 'brotli', brotliCompressSync(b).length)
