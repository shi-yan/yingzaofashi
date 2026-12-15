const defaults={model:"song",sectionView:false,finish:'painted',paintRule:3,tone:'light',postJoint:'forked',landscape:false,treeSeed:0,shape:'rect',roof:'xie',walls:'plaster',windowSeed:0,opening:25,floors:2,viewMode:'perspective',porch:'ground',galleryDepth:4,stairs:true,balcony:false,setback:16,profile:'smooth',width:34,depth:22,nx:3,nz:2,splits:1,layout:'rim',height:11,grade:6,tiers:1,pitch:64,jumps:2,arm:'xia',infill:'plaster',eaves:3.5,lift:82,rails:true}
const cfg={...defaults}
const range={galleryDepth:[3,7],setback:[0,22],treeSeed:[0,4294967295],windowSeed:[0,4294967295],floors:[1,3],opening:[0,90],width:[18,44],depth:[16,36],nx:[1,6],nz:[1,5],splits:[1,3],height:[7,17],pitch:[38,90],jumps:[1,3],eaves:[2,7],lift:[0,100],grade:[1,8],tiers:[1,3]}
const clamp=(v,a,b)=>Math.max(a,Math.min(b,Math.round(v)))
function loadSettings(){
 const q=migrateQing(new URLSearchParams(location.hash.slice(1)))
 const model=q.get("model")
 if(model&&!modelEnabled(model))return
 if(modelEnabled(model))Object.assign(cfg,initialDesign(model))
 // Older shared URLs sometimes specify only a subset of the parameters.
 if(!model&&cfg.model==='song'&&[...q.keys()].some(k=>k!=='model'&&k!=='sectionView'&&k!=='landscape'&&k!=='treeSeed'&&k!=='postJoint'&&k!=='finish'&&k!=='paintRule'&&k!=='tone'))Object.assign(cfg,{walls:'lattice',floors:1,porch:'none'})
 if(q.has('shape')&&!q.has('roof'))Object.assign(cfg,{roof:'hip',walls:'open'})
 readParameters(q,cfg)
}
function readParameters(q,target){
 const model=q.get('model')
 if(modelEnabled(model))Object.assign(target,studySettings(model,q))
 for(const [k,v] of q){
  if(Object.hasOwn(range,k)&&Number.isFinite(+v))target[k]=clamp(+v,...range[k])
  if(k==='eaves'&&Number.isFinite(+v))target.eaves=clamp(+v*2,4,14)/2
  if(k==='finish'&&['painted','plain','technical'].includes(v))target.finish=v
  if(k==='paintRule'&&[0,1,3,...(model==='qing'||model==='hall'?[]:[2])].includes(+v))target.paintRule=+v
  if(k==='tone'&&['light','dark'].includes(v))target.tone=v
  if(k==='postJoint'&&['forked','wrapped'].includes(v))target.postJoint=v
  if(k==='arm'&&['hua','xia','pizhu'].includes(v))target.arm=v
  if(k==='infill'&&['open','plaster','wood'].includes(v))target.infill=v
  if(k==='roof'&&['hip','xie'].includes(v))target.roof=v
  if(k==='walls'&&['open','lattice','plaster'].includes(v))target.walls=v
  if(k==='profile'&&['fold','smooth'].includes(v))target.profile=v
  if(k==='shape'&&['rect','6','8'].includes(v))target.shape=v
  if(k==='layout'&&['inner','rim'].includes(v))target.layout=v
  if(k==='viewMode'&&['ortho','perspective'].includes(v))target.viewMode=v
  if(k==='porch'&&['none','ground','all'].includes(v))target.porch=v
  if(k==='sectionView'||k==='landscape'||k==='rails'||k==='balcony'||k==='stairs')target[k]=v==='true'
 }
}
const drafts=new Map()
function initialDesign(model){
 const next={...defaults,...studySettings(model)}
 if(model!=='song'){
  if(model!=='qing')next.viewMode='ortho'
  next.paintRule=0
  if(['nagare','shoin','minka'].includes(model))next.finish='plain'
  if(model==='minka')next.tone='dark'
 }
 return next
}
function buildDesign(settings,corner=false,instructions=false){
 return settings.model&&settings.model!=='song'?studyBuilding(settings,instructions):pavilion(settings,corner,instructions)
}
function finishDesign(model,settings){
 for(const [mesh,original] of model.evidence||[])mesh.material=original
 model.evidence=null
 clearPaint(model)
 applyFinish(model.root,settings)
 paintBuilding(model,settings)
 if(model.thatch)materials.reed.map=model.thatch
}
function setupModels(){
 const picker=$('#model')
 modelPicker(picker)
 picker.onchange=()=>{
  drafts.set(cfg.model,{...cfg})
  applyDesign(drafts.get(picker.value)||initialDesign(picker.value))
  $('#settings').scrollTop=0
 }
}
function visibleQingFields(cfg){
 const small=compactQing(cfg),pyramid=!cfg.frameRule&&cfg.roofForm===2,gable=cfg.roofForm>=3
 const omit=new Set(small?['intervals','bayTaper','purlins','doukou','postHeight','storeys','gallery','lowerWall','veranda','roofRise','projectionUnits','cornerUnits']:['bayWidth','columnRatio','railing','upperSlope','eaveRatio','cornerLift'])
 if(cfg.storeys===1)for(const key of ['substructure','gallery','lowerWall'])omit.add(key)
 if(cfg.substructure)for(const key of ['gallery','lowerWall'])omit.add(key)
 if(cfg.storeys!==2||cfg.substructure!==1)omit.add('portalWidth')
 if(!pyramid)omit.add('planShape')
 if(pyramid)omit.add('purlins')
 if(pyramid&&cfg.planShape)omit.add('frontBays')
 if(gable){omit.add('eaveTiers');omit.add('cornerUnits')}
 if(!cfg.brackets){omit.add('infillSets');omit.add('bracketJumps')}
 if(small&&cfg.enclosure)omit.add('railing')
 if(!small&&!cfg.enclosure&&cfg.storeys===1)omit.add('veranda')
 if(small&&cfg.planShape===3)omit.add('cornerLift')
 return Object.entries(traditions.qing.controls).filter(([key])=>{
  if(['galleryBays','galleryPost','gallerySeat','galleryLattice','galleryPaint'].includes(key))
   return !!cfg.returnWing&&!small&&cfg.frameRule!==2
  if(cfg.frameRule){
   const keys=cfg.frameRule===2?['frameRule','bayWidth','minorRun','gateOpen','tileFinish','gateDoors']:
    cfg.frameRule===3?['frameRule','bodyDepth','porchRun','minorGable','slopeScale','frontBays','bayWidth','enclosure','tileFinish','returnWing']:
    ['frameRule','minorRun','minorPurlins','minorGable','slopeScale','frontBays','bayWidth','enclosure','tileFinish','returnWing']
   if(!keys.includes(key)||key==='gateOpen'&&!cfg.gateDoors)return false
  }else{
   if(omit.has(key)||['bodyDepth','porchRun','minorPurlins','minorGable','minorRun','slopeScale','gateOpen','gateDoors'].includes(key))return false
   if(key==='circlePosts'&&(!small||cfg.planShape!==3))return false
   if(key==='returnWing'&&small)return false
  }
  return true
 })
}
// Stacked labels follow the reading order of the About dialog.
function optionLabel(zh,en){
 return `<span lang="en">${en}</span><span lang="zh-Hant">${zh}</span>`
}
function modelFields(){
 const extra=cfg.model!=='song'
 $('#model').value=cfg.model
 $('#modelBadge').hidden=!extra
 $('#study').hidden=extra
 $('#camera option[value="Corner"]').disabled=extra
 $('#manualPDF').hidden=false
 if(!extra)return false
 const {groups}=traditions[cfg.model]
 const fields=[]
 for(const [key,[label,,min,max,step,unit='尺 '+studyUnit(cfg.model),options]] of visibleQingFields(cfg)){
  const small=compactQing(cfg),pyramid=!cfg.frameRule&&cfg.roofForm===2
  const heading=groups?.[key]||(key==='bayWidth'&&small&&cfg.planShape?groups.frontBays:key==='enclosure'&&small?groups.storeys:null)
  if(heading||!fields.length){
   const [zh,en]=heading||['尺度','Dimensions']
   fields.push(['<h3>'+zh+' <span>'+en+'</span></h3>'])
  }
  const group=fields.at(-1)
  if(key==='frontBays'){
   const values=pyramid?[1,3,5,7]:[3,5,7]
   group.push(`<div class="control"><div class="row">${pyramid?'柱網 · Square grid':label}</div><div id="frontBays" class="options">${values.map(v=>'<button data-option="'+v+'" class="'+(v===cfg.frontBays?'on':'')+'" aria-pressed="'+(v===cfg.frontBays)+'">'+(pyramid?v+' × '+v:v)+'</button>').join('')}</div></div>`)
   continue
  }
  if(key==='roofForm'&&!pyramid){
   group.push(`<div class="control"><div class="row">平面 · Footprint</div><div id="footprint" class="options" role="group" aria-label="Footprint">
    <button class="on" aria-pressed="true"><span lang="en">Rectangle</span><span lang="zh-Hant">矩形</span></button>
    ${traditions.qing.controls.planShape[6].map((name,i)=>{
     const [zh,en]=name.split('|')
     return '<button data-plan="'+i+'" aria-pressed="false">'+optionLabel(zh,en)+'</button>'
    }).join('')}</div></div>`)
  }
  if(options){
   const buttons=options.map((text,i)=>{
    const [zh,en]=text.split('|'),value=min+i*step,on=value===cfg[key]
    return `<button data-option="${value}" class="${on?'on':''}" aria-pressed="${on}">${optionLabel(zh,en)}</button>`
   }).join('')
   group.push(`<div class="control" id="${key}Options" ${['gallery','lowerWall'].includes(key)&&cfg.storeys===1?'hidden':''}><div class="row">${label}</div><div id="${key}" role="group" aria-label="${label}" class="options">${buttons}</div></div>`)
  }else group.push(`<div class="control"><div class="row"><label for="${key}">${label}</label><output for="${key}">${cfg[key]} <small>${unit}</small></output></div><input type="range" id="${key}" step="${step}" min="${min}" max="${max}" value="${cfg[key]}"></div>`)
 }
 const rooms=['minka','shoin'].includes(cfg.model)
 $('#parameters').innerHTML='<div class="model-picker"><label for="qingPreset">範例 · Preset</label><select id="qingPreset"></select></div><small id="qingBasis"></small>'+fields.map(f=>'<fieldset>'+f.join('')+'</fieldset>').join('')+`
 <fieldset><h3>檢視 <span>View</span></h3><div id="studyViews" class="options">
 <button data-preset="all"><span lang="en">Whole</span><span lang="zh-Hant">全覽</span></button>
 <button data-preset="frame"><span lang="en">Frame</span><span lang="zh-Hant">木架</span></button>
 ${rooms?'<button data-preset="rooms"><span lang="en">Rooms</span><span lang="zh-Hant">室內</span></button>':''}
 </div><p><small>${traditions[cfg.model].note}</small></p></fieldset>`
 const preset=$('#qingPreset')
 presetMenu(preset)
 showPreset(preset,cfg)
 preset.onchange=()=>applyDesign({...cfg,...qingPreset(preset.value)})
 $$('#parameters input').forEach(progress)
 for(const b of $$('#footprint [data-plan]'))b.onclick=()=>{
  cfg.roofForm=2
  cfg.planShape=+b.dataset.plan
  fieldsForRoof('planShape')
 }
 for(const b of $$('#parameters [data-option]'))b.onclick=()=>{
  const group=b.parentNode
  cfg[group.id]=+b.dataset.option
  if(['frameRule','gateDoors','substructure','returnWing','frontBays','planShape','brackets','roofForm','enclosure','storeys'].includes(group.id)){
   if(cfg.frameRule||cfg.roofForm!==2)cfg.frontBays=Math.max(3,cfg.frontBays)
   fieldsForRoof(group.id)
   return
  }
  for(const btn of group.children){
   btn.classList.toggle('on',btn===b)
   btn.setAttribute('aria-pressed',btn===b)
  }
  schedule()
 }
 for(const b of $$('#studyViews button'))b.onclick=()=>{
  const mode=b.dataset.preset
  hidden.clear()
  $('#gap').value=0
  for(const l of building.levels){
   l.visible=mode==='all'||!(mode==='frame'?['screens','attic','roof','rafters']:['frame','attic','roof','rafters']).includes(l.userData.collection)
   if(!l.visible)hidden.add(l.name)
  }
  labels();separate();$('#fit').click()
  if(mode==='rooms'){
   camera.position.copy(V(.24,1,.48).setLength(fitDistance)).add(orbit.target)
   orbit.update()
  }
 }
 return true
}
function fieldsForRoof(id){
 const top=$('#settings').scrollTop
 fields()
 $('#settings').scrollTop=top
 $('#'+id+' button.on')?.focus({preventScroll:true})
 schedule()
}
function modelTitle(){
 showPreset($('#qingPreset'),cfg)
 $('#qingBasis').textContent=qingBasis(cfg)
 const [zh,en]=designName(cfg).split(' · ')
 $('h1').innerHTML=zh+'<span>'+en+'</span>'
 const {w,d}=building.frames[0]
 const span=compactQing(cfg)&&cfg.planShape?cfg.planShape===3?'Ø '+cfg.bayWidth:
  cfg.bayWidth+' across flats · '+(cfg.bayWidth/Math.cos(Math.PI/(cfg.planShape===1?6:8))).toFixed(2)+' across corners':
  +(2*w).toFixed(2)+' × '+(+(2*d).toFixed(2))
 $('#stats').textContent=span+' '+studyUnit(cfg.model)+' · '+building.parts.size+' 類 · part types'
 for(const b of $$('#studyViews button')){
  const mode=b.dataset.preset
  const omitted=mode==='rooms'?['frame','attic','roof','rafters']:mode==='frame'?['screens','attic','roof','rafters']:[]
  const selected=building.levels.every(l=>l.visible!==omitted.includes(l.userData.collection))
  b.classList.toggle('on',selected);b.setAttribute('aria-pressed',selected)
 }
}
function syncAddress(){
 const hash=studyHash(cfg)
 history.replaceState(null,'',hash)
 $('#atlas').href=atlas+(cfg.model==='song'?'':hash)
}
