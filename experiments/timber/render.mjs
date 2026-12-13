import {japaneseModels} from './build.mjs'
import {chromium} from 'playwright-core'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
import {writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--enable-unsafe-swiftshader']})
try{
 const page=await browser.newPage({viewport:{width:1120,height:900}})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 for(const model of [...japaneseModels,'hall','qing','nagare']){
  const q=model==='qing',hall=model==='hall'
  const jp=japaneseModels.includes(model)
  if(process.argv[2]&&process.argv[2]!==model&&!(jp&&process.argv[2]==='japan'))continue
  const variant={shoin:'rooms=2&open=0',wayo:'pairs=3',minka:'bays=5&pitch=46'}[model]
  const views=[['',''],['-frame','frame&az=32&elevation=22'],['-profile',variant+'&az=4&elevation=6']]
  if(model!=='wayo')views.push(['-plan','roomsView&az=15&elevation=58'])
  await page.setViewportSize({width:hall||jp?1500:1120,height:900})
  for(const [name,params] of jp?views:hall?[['',''],['-high','elevation=18'],['-bay','bay&az=14&elevation=7'],['-set','set&az=37&elevation=12'],['-frame','frame&plain&az=32&elevation=18'],['-profile','az=0&elevation=4&cun=3&center=6']]:[['',''],['-frame','frame&plain&az=38&elevation=9'],['-wood','plain&az=42&elevation=10'],['-profile',q?'az=0&elevation=3&plain&span=13&lift=1.2':'az=90&elevation=3&span=7&porch=.75']]){
   await page.goto(pathToFileURL(resolve('out/'+model+'.html'))+'?'+params)
   assert.deepEqual(errors,[])
   assert(await page.evaluate(()=>Number.isFinite(camera.left)&&renderer.info.render.triangles>0))
   const data=await page.evaluate(()=>window.study)
   assert(data?.inventory.length>30)
   const {parts:p,inventory}=data
   if(!hall&&!jp){
   assert.equal(p.span,name==='-profile'?(q?13:7):(q?10:6))
   assert.equal(inventory.filter(m=>m.name===(q?'檐柱':'身舎柱')).length,4)
   }
   for(const m of inventory)assert([...m.size,...m.origin,...m.rotation].every(Number.isFinite))
   const close=(x,y)=>assert(Math.abs(x-y)<1e-5)
   if(jp){
    const count=n=>inventory.filter(m=>m.name===n).length
    const alt=name==='-profile'
    assert.equal(p.nx,({shoin:alt?4:6,minka:alt?5:6,wayo:alt?7:5})[model])
    close(p.a,p.span*p.nx/2)
    if(model==='shoin')assert.equal(count('畳'),4*p.nx)
    if(model==='wayo')assert.equal(count('大斗'),2*(p.nx+p.nz))
    if(model==='minka')assert.equal(count('扠首'),2*(p.nx+1))
   }else if(hall){
    const sets=inventory.filter(m=>m.name==='大斗')
    if(!name){
     close(p.pitch,2.75)
     close(p.xs[3]-p.xs[2],19.25)
     close(p.depth,44)
    }
    if(name==='-profile')close(p.xs[3]-p.xs[2],19.8)
    if(name==='-set')assert.equal(sets.length,1)
    else if(name==='-bay')assert.equal(sets.filter(m=>m.layer==='平身科').length,6)
    else{
     assert.equal(inventory.filter(m=>m.name==='檐柱').length,20)
     assert.equal(sets.length,2*(p.bays.reduce((a,b)=>a+b)+16)+8)
    }
   }else if(q){
    close(inventory.find(m=>m.name==='檐桁').size[1],p.span*1.21)
    close(p.eave,p.span*.24)
   }else{
    close(p.opening,.6*p.span)
    close(inventory.find(m=>m.name==='向拝柱').origin[2],p.depth/2+p.porch)
   }
   const file='out/'+model+name
   if(!name)writeFileSync(file+'.json',JSON.stringify(data,null,2))
   if(!name){
    const base64=await page.evaluate(async()=>{
     const copy=shop.root.clone()
     copy.scale.setScalar(.30) // Same illustrative display conversion as Studio.
     const bytes=await new Promise((ok,fail)=>new T.GLTFExporter().parse(copy,ok,fail,{binary:true}))
     const reader=new FileReader()
     return new Promise(resolve=>{
      reader.onload=()=>resolve(reader.result.split(',')[1])
      reader.readAsDataURL(new Blob([bytes]))
     })
    })
    const glb=Buffer.from(base64,'base64')
    const json=JSON.parse(glb.toString('utf8',20,20+glb.readUInt32LE(12)))
    assert.equal(json.nodes.filter(n=>n.mesh!=null).length,inventory.length)
    writeFileSync(file+'.glb',glb)
   }
   await page.screenshot({path:file+'.png'})
   console.log(file,inventory.length)
  }
 }
}finally{await browser.close()}
