// Run after building Pavilion.html and Timber-Atlas.html.
import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--enable-unsafe-swiftshader']})
try{
 const studio=await browser.newPage(),atlasPage=await browser.newPage(),errors=[]
 for(const page of [studio,atlasPage])page.on('pageerror',e=>errors.push(e.message))
 await studio.goto(process.argv[2]||new URL('../../Pavilion.html#model=qing',import.meta.url).href)
 const visible=['song','hall','qing']
 const picker=page=>page.locator('#model option').evaluateAll(options=>options.map(o=>o.value))
 assert.deepEqual(await picker(studio),visible)
 for(const model of ['qing','hall']){
  await studio.selectOption('#model',model)
  const {link,bill}=await studio.evaluate(()=>{
   const slider=$('#parameters input')
   slider.value=slider.max
   slider.dispatchEvent(new Event('input',{bubbles:true}))
   if(cfg.model==='hall'){
    $('#storeys [data-option="2"]').click()
    if($('#galleryOptions').hidden)throw Error('Missing balcony options')
    $('#roofForm [data-option="1"]').click()
    $('#enclosure [data-option="1"]').click()
   }else $('#railing [data-option="2"]').click()
   validateDesign(cfg)
   rebuild()
   $('#studyViews [data-preset=frame]').click()
   $('#studyViews [data-preset=all]').click()
   $('#sequence').click()
   $('#closeSequence').click()
   $('#bill').click()
   const rows=billOfMaterials(building.levels)
   const expected=cfg.model==='hall'?['山花','下檐柱','樓板','樓梯','欄杆']:['腦椽','由戧','交金墩','欄杆']
   for(const id of expected)if(!rows.some(r=>r.id===id))throw Error('Missing '+id)
   const bill=rows.map(r=>[r.id,Object.fromEntries(r.sizes)])
   const i=rows.findIndex(r=>r.sizes.size>1)
   $$('#billRows button')[i].click()
   const detail=$('.bill-detail:not([hidden])'),sizes=detail.querySelector('select')
   sizes.selectedIndex=sizes.options.length-1
   sizes.dispatchEvent(new Event('change'))
   const link=$('.bill-detail:not([hidden]) a').href
   $('#closeBill').click()
   return {link,bill}
  })
  await atlasPage.goto(link)
  // A hash-only navigation leaves the old document alive.
  await atlasPage.reload()
  assert.deepEqual(await picker(atlasPage),visible)
  const params=new URL(link).hash.slice(1),q=new URLSearchParams(params)
  const result=await atlasPage.evaluate(()=>({
   model:studyConfig.model,id:current.id,size:current.key,
   bill:studyItems.map(i=>[i.id,Object.fromEntries([...i.variants].map(([k,v])=>[k,v.count]))]),
   missing:studyItems.filter(i=>!i.en).map(i=>i.id)
  }))
  assert.equal(result.model,model)
  assert.equal(result.id,q.get('part'))
  assert.equal(result.size,q.get('size'))
  assert.deepEqual(result.missing,[])
  assert.deepEqual(Object.fromEntries(result.bill),Object.fromEntries(bill))
  assert.deepEqual(errors,[])
  console.log(model,bill.length,'part types matched')
 }
 for(const page of [studio,atlasPage])await page.selectOption('#model','song')
 assert.deepEqual(errors,[])
}finally{await browser.close()}
