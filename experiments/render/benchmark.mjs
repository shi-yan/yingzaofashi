// Optional Playwright harness. Start a static server at the repository root first.
import { chromium } from 'playwright-core'
import { writeFile } from 'node:fs/promises'
import assert from 'node:assert/strict'

const base=process.env.BASE_URL||'http://127.0.0.1:8849/'
const browser=await chromium.launch({
 executablePath:process.env.CHROME||'/usr/bin/google-chrome',
 headless:process.env.HEADFUL!=='1',
 args:process.env.SOFTWARE==='1'?['--enable-unsafe-swiftshader']:[]
})
try{
 const garden=process.env.GARDEN==='1'
 for(const model of garden?['song']:['song','qing']){
  const context=await browser.newContext({viewport:{width:1300,height:850}})
  const studio=await context.newPage()
  const requests=[],workers=new Set()
  studio.on('request',r=>requests.push(r.url()))
  studio.on('pageerror',console.error)
  await studio.goto(new URL('index.html#model='+model+(garden?'&landscape=true':''),base).href)
  await studio.waitForFunction(()=>performance.getEntriesByName('studio:ready').length)
  if(garden)await studio.waitForFunction(()=>garden?.visible)
  if(process.env.CANCEL_TEST==='1'){
   await studio.selectOption('#projection','ortho')
   await studio.evaluate(()=>{
    camera.position.x+=8
    camera.zoom=1.25
    camera.updateProjectionMatrix()
    orbit.update()
   })
  }
  await studio.click('#save')
  const popup=studio.context().waitForEvent('page')
  await studio.click('#openRender')
  const page=await popup
  page.on('request',r=>requests.push(r.url()))
  page.on('worker',worker=>{
   workers.add(worker)
   worker.on('close',()=>workers.delete(worker))
  })
  page.on('console',m=>{
   if(m.type()==='error'||m.text().startsWith('TRACE'))console.log(model,m.text())
  })
  page.on('pageerror',console.error)
  await page.waitForSelector('#render:enabled',{timeout:20000})
  assert(await page.evaluate(()=>window.opener===null))
  assert(!requests.some(u=>u.endsWith('trace.bundle.js')))
  const projection=()=>[...camera.position.toArray(),...camera.projectionMatrix.elements.slice(0,10)]
  const a=await studio.evaluate(projection), b=await page.evaluate(projection)
  assert(a.every((v,i)=>Math.abs(v-b[i])<1e-5))
  if(process.env.CANCEL_TEST!=='1')await studio.close()
  const finish=process.env.MATERIALS||'realistic'
  assert.equal((await page.selectOption('#realism',finish))[0],finish)
  await page.selectOption('#size',process.env.WIDTH||'480')
  await page.selectOption('#spp',process.env.SAMPLES||'16')
  const start=()=>page.click('#render')
  const idle=()=>page.waitForFunction(()=>document.querySelector('#cancel').hidden,null,{timeout:2400000})
  if(process.env.CANCEL_TEST==='1'){
   for(const stage of ['Building BVH','Tracing']){
    await start()
    await page.waitForFunction(s=>document.querySelector('output').textContent.includes(s),stage)
    const t=Date.now()
    await page.click('#cancel')
    await idle()
    console.log(model,stage,'cancelled in',Date.now()-t,'ms')
    for(let i=0;i<200&&workers.size;i++)await page.waitForTimeout(50)
    console.log("worker exit",Date.now()-t,"ms", Array.from(workers,w=>w.url()))
    assert.equal(workers.size,0)
    assert(await page.locator('#result').isHidden())
    assert(await page.evaluate(()=>!renderer.getContext().isContextLost()))
   }
   await start()
   await page.waitForFunction(()=>document.querySelector('output').textContent.includes('Building BVH'))
   assert.equal(workers.size,1)
   await page.close()
   for(let i=0;i<200&&workers.size;i++)await studio.waitForTimeout(50)
   assert.equal(workers.size,0)
   assert(await studio.evaluate(()=>!renderer.getContext().isContextLost()))
   console.log(model,'render tab closed, no worker left and Studio context available')
   await context.close()
   continue
  }
  if(process.env.CHECKPOINTS==='1'){
   await page.exposeFunction('storePreview',async(spp,png)=>{
    await writeFile('/tmp/pavilion-'+spp+'.png',Buffer.from(png,'base64'))
    console.log('Saved preview',spp)
   })
   await page.evaluate(()=>{
    const output=document.querySelector('output')
    new MutationObserver(()=>{
     const match=output.textContent.match(/· (\d+)\/\d+ spp/)
     if(match)window.storePreview(match[1],document.querySelector('#result canvas').toDataURL().split(',')[1])
    }).observe(output,{childList:true})
   })
  }
  await start()
  await idle()
  console.log(model,await page.locator('output').innerText())
  assert(await page.locator('#save').isVisible())
  const name=model+(garden?'-garden':'')+(process.env.WIDTH?'-'+process.env.WIDTH:'')
  for(const suffix of ['','-raw']){
   if(suffix)await page.uncheck('#filter')
   const png=await page.locator('#result canvas').evaluate(c=>c.toDataURL().split(',')[1])
   await writeFile(new URL(name+suffix+'.png',import.meta.url),Buffer.from(png,'base64'))
  }
  for(let i=0;i<200&&workers.size;i++)await page.waitForTimeout(50)
  assert.equal(workers.size,0)
  await context.close()
 }
}finally{await browser.close()}
