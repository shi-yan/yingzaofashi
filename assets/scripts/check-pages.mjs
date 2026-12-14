import assert from 'node:assert/strict'
import {existsSync} from 'node:fs'
import {join} from 'node:path'
import {parse} from 'acorn'
import {locales,translator} from './i18n.mjs'
import {pages,read,html,javascript,descriptions} from './messages.mjs'
// Regression checks for the two most common ways to add a control.
const french=translator('fr')
assert.throws(()=>html('<button>新 · Unregistered button</button>',french),/Unknown message/)
assert.throws(()=>javascript("button.title='新 · Unregistered tooltip'",french),/Unknown message/)
assert.equal(javascript("const cameraId='Corner'",french),"const cameraId='Corner'")
assert.equal(html('<button title="儲存 · Save">儲存 · Save</button>',french),
 '<button title="儲存 · Enregistrer">儲存 · Enregistrer</button>')
assert(existsSync('dist/assets/fonts/material-symbols.ttf'))
const parsed=new Set()
for(const lang of locales){
 const t=translator(lang)
 for(const file of pages){
  const dir='dist/'+lang
  const page=read(dir+'/'+file)
  const published=process.env.GITHUB_ACTIONS==='true'
  assert(!page.includes('googletagmanager.com/gtm.js'))
  assert.equal(page.split('googletagmanager.com/gtag/js?id=G-E7KR0GGDK4').length-1,Number(published))
  assert.equal(page.split("gtag('config', 'G-E7KR0GGDK4')").length-1,Number(published))
  assert.equal(page.includes("gtag('event', event)"),published)
  assert(page.includes('<html lang="'+lang+'">'))
  assert(page.includes('語言 · '+t('Language')))
  assert(page.includes('value="'+lang+'" selected'))
  assert.equal((page.match(/hreflang=/g)||[]).length,locales.length+1)
  assert(page.includes(`<meta property="og:locale" content="${lang}_`))
  assert.equal((page.match(/property="og:locale:alternate"/g)||[]).length,locales.length-1)
  assert(page.includes(`<meta property="og:description" content="${t(descriptions[file])}">`))
  assert(page.includes(`<meta property="og:title" content="${page.match(/<title>(.*?)<\/title>/)[1]}">`))
  assert(page.includes('營造法式'))
  assert(page.includes('>language</span>'))
  if(file!=='render.html')assert.match(page,/<a class="github"[^>]*><img src="\.\.\/assets\/img\/github\.svg" alt=""/)
  if(file==='render.html')assert(page.includes("'Building BVH':'建立加速結構 · "+t('Building BVH')+"'"))
  if(file==='index.html'){
   assert(page.includes('data-src="../assets/media/trailer.mp4"'))
   assert(page.includes('muted playsinline preload="none"'))
   const welcome=page.indexOf('studio:welcome')
   assert(welcome>0&&welcome<page.indexOf('three.min.js'))
   assert(page.includes('>photo_camera</span>'))
   assert.deepEqual(Array.from(page.matchAll(/<script src="([^"]+)"/g),m=>m[1]),[
    '../assets/js/vendor/three.min.js','../assets/js/building-data.js','assets/js/studio.bundle.js'
   ])
   const bundle=read(dir+'/assets/js/studio.bundle.js')
   assert(bundle.includes('studio:submitted')&&bundle.includes('viewerStartup("assets"'))
  }
  if(file==='render.html'){
   assert(page.includes('成圖材質 · '+t('Final image materials')))
   assert(page.includes('value="realistic" selected>寫實 · '+t('Realistic')))
   assert(page.includes('value="illustrative">示意 · '+t('Illustrative')))
   for(const [id,value] of Object.entries({size:1280,spp:128,bounces:3})){
    const select=page.split('<select id="'+id+'"')[1].split('</select>')[0]
    assert(select.includes('<option selected>'+value+'</option>'))
   }
   assert(page.includes('href="https://github.com/gkjohnson/three-gpu-pathtracer"'))
   const controls=page.indexOf('<script type="module">')
   assert(controls!==-1)
   const beforeControls=page.slice(0,controls)
   assert(beforeControls.includes('id="viewerLoading" role="status"'))
   assert(beforeControls.includes('aria-busy="true"'))
   for(const stage of ['Loading model…','Loading parts','Assembling model','Loading trees…','Rendering model']){
    assert(beforeControls.includes(' · '+t(stage)),lang+' missing '+stage)
   }
   assert.match(beforeControls,/async function initPreview\(/)
   assert.match(beforeControls,/async function renderSnapshot\(/)
   assert.doesNotMatch(page,/src="[^"]*render\/(preview|snapshot)\.js"/)
  }
  if(file==='render.html')assert(page.includes('aria-describedby="renderTime"')&&page.includes('1920 × 1543')&&page.indexOf('1920 × 1543')<page.indexOf('id="render"'))
  for(const [,url] of page.matchAll(/(?:src|href)="([^"#]+)"/g)){
   if(url.startsWith('https:'))continue
   const path=join(dir,url)
   assert(existsSync(path),path)
   if(path.endsWith('.js')&&!parsed.has(path)&&!path.includes('/vendor/')){
    parse(read(path),{ecmaVersion:'latest'})
    parsed.add(path)
   }
  }
  for(const [,type,source] of page.matchAll(/<script( type="module")?>([\s\S]*?)<\/script>/g))
   parse(source,{ecmaVersion:'latest',sourceType:type?'module':'script'})
 }
 for(const file of ['manual-data.js','manual.js'])parse(read('dist/'+lang+'/assets/js/'+file),{ecmaVersion:'latest'})
}
console.log('Verified '+locales.length*pages.length+' localized pages, scripts and links')
