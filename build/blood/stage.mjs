// Stage only the four public pages and their runtime assets. Keep the
// existing public document links without republishing project papers.
import {mkdir,copyFile,readFile,writeFile,readdir} from 'node:fs/promises'
import {join} from 'node:path'
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
const {transform}=createRequire(new URL('../pixi/package.json',import.meta.url))('esbuild')
const runtime=await readFile('assets/sauna.js','utf8')
assert.ok(runtime.includes('WebAssembly.Instance'))
const [original,out]=process.argv.slice(2)
assert.ok(original&&out,'node build/blood/stage.mjs ORIGINAL_DIR NEW_EMPTY_PATH')
await mkdir(out)
// Remove the render-blocking CSS round trip on the two walk pages.
const css=(await readFile('assets/site.css','utf8')).replaceAll('url(fonts/','url(assets/fonts/')
const origin='https://levara-sauna.tenxor.sh/'
const files=/\b((?:data-src|src|href)=")((?:(?:drawings|floor-plans|calculations|specifications|schedules)\/[^"]+|[\w-]+\.md))"/g
const loader='<script defer src="assets/sauna.js"></script>\n'
for(const name of ['index.html','index-th.html','docs.html','docs-th.html']){
 const html=await readFile(name,'utf8')
 assert.equal(html.split(loader).length,2)
 assert.equal(html.replace(loader,''),await readFile(join(original,name),'utf8'),name+' differs from frozen text or layout')
 let page=html.replace(loader,'').replace(files,(_,attr,path)=>attr+origin+path+'"')
 if(name.startsWith('index'))page=page.replace('<link rel="stylesheet" href="assets/site.css">',()=>'<style>'+css+'</style>')
 assert.equal(page.replace(files,'FAIL'),page)
 await writeFile(join(out,name),page)
}
const changed=new Set(['assets/walk.js','assets/suite.js','assets/library.js','assets/air.js'])
async function assets(dir){
 await mkdir(join(out,dir))
 for(const entry of await readdir(dir,{withFileTypes:true})){
  const path=join(dir,entry.name)
  if(entry.isDirectory()){await assets(path);continue}
  assert.ok(entry.isFile()&&!entry.name.startsWith('.'),path)
  if(path==='assets/sauna.js')continue
  if(changed.has(path)){
   const entry=path==='assets/walk.js'||path==='assets/library.js'
   const source=(entry?runtime+';\n':'')+await readFile(path,'utf8')
   const {code}=await transform(source,{minify:true,target:'es2022',charset:'utf8'})
   if(entry)assert.ok(code.includes('WebAssembly.Instance'))
   await writeFile(join(out,path),code)
   continue
  }
  {
   assert.ok((await readFile(path)).equals(await readFile(join(original,path))),path)
  }
  await copyFile(path,join(out,path))
 }
}
await assets('assets')

console.log('Four pages, original content, runtime assets only',out)

// The compiler can rename the host variables, but must preserve every WGSL
// string, including the common prefix and each of the two fragment programs.
const air=await readFile(join(original,'assets/air.js'),'utf8')
const built=await readFile(join(out,'assets/air.js'),'utf8')
const strings=s=>Array.from(s.matchAll(/`([^`]*)`/g),m=>m[1]).filter(v=>/^(struct U|@fragment fn fs|@group\(0\) @binding\(4\))/.test(v))
const expected=strings(air)
assert.equal(expected.length,3)
assert.deepEqual(strings(built),expected)
console.log('All three original WGSL strings identical')
