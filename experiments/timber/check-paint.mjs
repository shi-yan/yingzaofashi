// Optional browser smoke test. Requires playwright-core and Chrome.
import {chromium} from 'playwright-core'
const browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--enable-unsafe-swiftshader']})
try{
 const page=await browser.newPage()
 const errors=[]
 page.on('pageerror',e=>errors.push(e))
 for(const model of ['song','qing']){
  await page.goto(new URL('../../Pavilion.html?test='+model+'#model='+model+'&paintRule=1',import.meta.url).href)
  console.log(model,await page.evaluate(()=>{
   const assert=(ok,msg)=>{if(!ok)throw Error(msg)}
   const bill=()=>JSON.stringify(billOfMaterials(building.levels).map(row=>[row.id,[...row.sizes]]))
   const original=bill()
   assert($('#settings').lastElementChild.contains($('#evidenceView'))&&$('#debug').contains($('#evidenceLegend')),'Debug placement')
   assert(cfg.paintRule===1,'URL scheme')
   const buttons=[...document.querySelectorAll('#paintRule button')]
   assert(buttons.length===(cfg.model==='song'?4:3),'Scheme count')
   for(const button of buttons){
    const choice=Number(button.dataset.choice)
    button.querySelector('span').click()
    assert(button.getAttribute('aria-pressed')==='true'&&buttons.filter(b=>b.classList.contains('on')).length===1,'Selected swatch')
    assert(getComputedStyle(button,'::before').backgroundImage!=='none','Missing swatch')
    assert(cfg.paintRule===choice&&validateDesign(cfg).paintRule===choice,'Saved scheme')
    assert(bill()===original,'Parts changed')
    if(choice===3){
     assert(!building.paintMaterial,'Original palette')
     continue
    }
    assert(building.paintMaterial?.map&&building.patterns.size,'Missing texture')
    for(const {geometry,meshes} of building.patterns.values()){
     assert(meshes.every(m=>m.material===building.paintMaterial),'Material sharing')
     assert(geometry.attributes.uv.array.every(x=>x>=0&&x<=1),'UV range')
    }
    $('#evidenceView').click()
    assert(!$('#evidenceLegend').hidden&&building.evidence.size&&bill()===original,'Overlay')
    $('#evidenceView').click()
    assert(!building.evidence.size,'Restore')
   }
   return 'Paint schemes, shared atlas, UVs, evidence and bill passed'
  }))
 }
 if(errors.length)throw errors[0]
}finally{await browser.close()}
