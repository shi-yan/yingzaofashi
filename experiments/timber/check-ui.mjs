// Run after building Pavilion.html and Timber-Atlas.html.
import {createOpenSCAD} from 'openscad-wasm'
import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--enable-unsafe-swiftshader']})
try{
 const studio=await browser.newPage(),atlasPage=await browser.newPage(),errors=[]
 for(const page of [studio,atlasPage])page.on('pageerror',e=>errors.push(e.message))
 await studio.goto(process.argv[2]||new URL('../../Pavilion.html#model=qing',import.meta.url).href)
 const visible=['song','qing']
 const picker=page=>page.locator('#model option').evaluateAll(options=>options.map(o=>o.value))
 assert.deepEqual(await picker(studio),visible)
 await studio.selectOption('#model','qing')
 await studio.selectOption('#qingPreset','imperial')
 await studio.click('#footprint [data-plan="1"]')
 await studio.click('#eaveTiers [data-option="2"]')
 await studio.waitForFunction(()=>cfg.planShape===1&&cfg.roofForm===2&&building.parts.has('腰檐桁'))
 await studio.selectOption('#qingPreset','pavilion')
 const transition=await studio.evaluate(()=>{
  const check=()=>[cfg.model,cfg.roofForm,building.frames[0].w===building.frames[0].d,building.parts.has('大斗'),building.parts.has('檻牆')]
  const states=[check()]
  for(const [group,value] of [['frontBays',3],['brackets',1],['enclosure',3]]){
   document.querySelector('#'+group+' [data-option="'+value+'"]').click()
   rebuild()
   states.push(check())
  }
  if(validateDesign({model:'hall',lowerWall:0}).model!=='qing'||validateDesign({model:'qing',bayWidth:10}).frontBays!==1)throw Error('Legacy import failed')
  return states
 })
 assert.deepEqual(transition.map(v=>v.slice(3)),[[false,false],[false,false],[true,false],[true,true]])
 assert(transition.every(([model,form,square])=>model==='qing'&&form===2&&square))
 for(const preset of await studio.evaluate(()=>Object.keys(qingPresets))){
  await studio.selectOption('#qingPreset',preset)
  const {link,bill}=await studio.evaluate(()=>{
   const slider=$('#parameters input')
   slider.value=slider.max
   slider.dispatchEvent(new Event('input',{bubbles:true}))
   if($('#qingPreset').value==='imperial'){
    $('#storeys [data-option="2"]').click()
    if($('#galleryOptions').hidden)throw Error('Missing balcony options')
    $('#roofForm [data-option="1"]').click()
    $('#enclosure [data-option="1"]').click()
   }else if($('#railing'))$('#railing [data-option="2"]').click()
   validateDesign(cfg)
   rebuild()
   $('#studyViews [data-preset=frame]').click()
   $('#studyViews [data-preset=all]').click()
   $('#sequence').click()
   $('#closeSequence').click()
   $('#bill').click()
   const rows=billOfMaterials(building.levels)
   const expected=cfg.frameRule===2?['門軸','垂蓮柱','門扇']:
    cfg.frameRule===3?['六架梁','四架梁','月梁']:
    cfg.frameRule===1?[cfg.minorPurlins===4?'月梁':'五架梁',cfg.returnWing?'廊柱':'檐柱']:
    cfg.substructure===1?['拱券','壓頂']:cfg.substructure===2?['窗間牆','壓頂']:
    cfg.planShape===3?['圓桁','井口扒梁']:cfg.storeys===2?['山花','下檐柱','樓板','樓梯','欄杆']:compactQing(cfg)?['腦椽','由戧','交金墩',cfg.enclosure?'檻牆':'欄杆']:['檻牆']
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
  assert.equal(result.model,'qing')
  assert.equal(result.id,q.get('part'))
  assert.equal(result.size,q.get('size'))
  assert.deepEqual(result.missing,[])
  assert.deepEqual(Object.fromEntries(result.bill),Object.fromEntries(bill))
  assert.deepEqual(errors,[])
  console.log(preset,bill.length,'part types matched')
 }
 await atlasPage.click('#joint')
 assert.equal(await atlasPage.evaluate(()=>current.id),'set')
 await atlasPage.locator('#gap').fill('10')
 await atlasPage.selectOption('#qingBench select:nth-child(2)','6')
 await atlasPage.selectOption('#qingBench select:nth-child(3)','4')
 await atlasPage.evaluate(()=>chooseStudy(studyItems.find(i=>i.id==='大斗')))
 const files=await atlasPage.evaluate(async()=>{
  const stl=await (await fetch($('#stl').href)).arrayBuffer()
  const scad=await (await fetch($('#scad').href)).text()
  return [current.closed,stl.byteLength===84+50*new DataView(stl).getUint32(80,true),scad.includes('polyhedron('),...current.variant.dims]
 })
 assert.deepEqual(files,[true,true,true,1.8,1.2,1.8])
 const scad=(await createOpenSCAD()).getInstance()
 scad.FS.writeFile('/block.scad',await atlasPage.evaluate(()=>current.code))
 scad.callMain(['/block.scad','--export-format','binstl','-o','/block.stl'])
 const binary=scad.FS.readFile('/block.stl')
 assert.ok(binary.length>84)
 assert.equal(binary.length,84+50*Buffer.from(binary).readUInt32LE(80))
 await atlasPage.click('#joint')
 await studio.selectOption('#qingPreset','eight')
 await studio.click('#save')
 const pdf=studio.waitForEvent('download',{timeout:120000})
 await studio.click('#pdfExport')
 const stream=await (await pdf).createReadStream()
 const chunks=[]
 for await(const chunk of stream)chunks.push(chunk)
 const content=Buffer.concat(chunks).toString('latin1')
 assert.equal(content.slice(0,5),'%PDF-')
 assert.ok(content.includes('%%EOF')&&content.match(/\/Type \/Page\b/g).length>=8)
 console.log('Bracket bench, STL, OpenSCAD compilation and PDF passed')
 for(const page of [studio,atlasPage])await page.selectOption('#model','song')
 assert.deepEqual(errors,[])
}finally{await browser.close()}
