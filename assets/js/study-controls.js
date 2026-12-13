const drafts=new Map()
function initialDesign(model){
 const next={...defaults,...studySettings(model)}
 if(model!=='song'){
  next.viewMode='ortho'
  if(['nagare','shoin','minka'].includes(model))next.finish='plain'
  if(model==='minka')next.tone='dark'
 }
 return next
}
function buildDesign(settings,corner=false,instructions=false){
 return settings.model&&settings.model!=='song'?studyBuilding(settings):pavilion(settings,corner,instructions)
}
function finishDesign(model,settings){
 applyFinish(model.root,settings)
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
function modelFields(){
 const extra=cfg.model!=='song'
 $('#model').value=cfg.model
 $('#modelBadge').hidden=!extra
 $('#study').hidden=extra
 $('#camera option[value="Corner"]').disabled=extra
 $('#manualPDF').hidden=extra
 if(!extra)return false
 const {controls,groups}=traditions[cfg.model]
 const fields=[]
 const small=compactQing(cfg),pyramid=cfg.roofForm===2,gable=cfg.roofForm>=3
 const omit=new Set(small?['intervals','bayTaper','purlins','doukou','postHeight','storeys','gallery','lowerWall','veranda','roofRise','projectionUnits','cornerUnits']:['bayWidth','columnRatio','railing','upperSlope','eaveRatio','cornerLift'])
 if(!pyramid)omit.add('planShape')
 if(pyramid)omit.add('purlins')
 if(pyramid&&cfg.planShape)omit.add('frontBays')
 if(gable){omit.add('eaveTiers');omit.add('cornerUnits')}
 if(!cfg.brackets){omit.add('infillSets');omit.add('bracketJumps')}
 if(small&&cfg.enclosure)omit.add('railing')
 if(!small&&!cfg.enclosure&&cfg.storeys===1)omit.add('veranda')
 if(small&&cfg.planShape===3)omit.add('cornerLift')
 for(const [key,[label,,min,max,step,unit='尺 '+studyUnit(cfg.model),options]] of Object.entries(controls)){
  if(omit.has(key))continue
  const heading=groups?.[key]||(key==='bayWidth'&&omit.has('frontBays')?groups.frontBays:key==='enclosure'&&small?groups.storeys:null)
  if(heading||!fields.length){
   const [zh,en]=heading||['尺度','Dimensions']
   fields.push(['<h3>'+zh+' <span>'+en+'</span></h3>'])
  }
  const group=fields.at(-1)
  if(key==='frontBays'){
   const values=pyramid?[1,3,5,7]:[3,5,7]
   group.push(`<div class="control"><div class="row">${pyramid?'柱網 · Square grid':label}</div><div id="frontBays" class="options">${values.map(v=>'<button data-option="'+v+'" class="'+(v===cfg.frontBays?'on':'')+'" aria-pressed="'+(v===cfg.frontBays)+'">'+(pyramid?v+' × '+v:v)+'</button>').join('')}</div></div>`)
  }else if(options){
   const buttons=options.map((text,i)=>{
    const [zh,en]=text.split('|'),value=min+i*step,on=value===cfg[key]
    return `<button data-option="${value}" class="${on?'on':''}" aria-pressed="${on}">${zh}<span>${en}</span></button>`
   }).join('')
   group.push(`<div class="control" id="${key}Options" ${['gallery','lowerWall'].includes(key)&&cfg.storeys===1?'hidden':''}><div class="row">${label}</div><div id="${key}" role="group" aria-label="${label}" class="options">${buttons}</div></div>`)
  }else group.push(`<div class="control"><div class="row"><label for="${key}">${label}</label><output for="${key}">${cfg[key]} <small>${unit}</small></output></div><input type="range" id="${key}" step="${step}" min="${min}" max="${max}" value="${cfg[key]}"></div>`)
 }
 const rooms=['minka','shoin'].includes(cfg.model)
 $('#parameters').innerHTML='<div class="model-picker"><label for="qingPreset">範例 · Preset</label><select id="qingPreset"></select></div>'+fields.map(f=>'<fieldset>'+f.join('')+'</fieldset>').join('')+`
 <fieldset><h3>檢視 <span>View</span></h3><div id="studyViews" class="options">
 <button data-preset="all">全覽<span>Whole</span></button>
 <button data-preset="frame">木架<span>Frame</span></button>
 ${rooms?'<button data-preset="rooms">室內<span>Rooms</span></button>':''}
 </div><p><small>${traditions[cfg.model].note}</small></p></fieldset>`
 const preset=$('#qingPreset')
 presetMenu(preset)
 showPreset(preset,cfg)
 preset.onchange=()=>applyDesign({...cfg,...qingPreset(preset.value)})
 $$('#parameters input').forEach(progress)
 for(const b of $$('#parameters [data-option]'))b.onclick=()=>{
  const group=b.parentNode
  cfg[group.id]=+b.dataset.option
  if(['frontBays','planShape','brackets','roofForm','enclosure','storeys'].includes(group.id)){
   if(cfg.roofForm!==2)cfg.frontBays=Math.max(3,cfg.frontBays)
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
 const [zh,en]=designName(cfg).split(' · ')
 $('h1').innerHTML=zh+'<span>'+en+'</span>'
 const {w,d}=building.frames[0]
 $('#stats').textContent=+(2*w).toFixed(2)+' × '+(+(2*d).toFixed(2))+' '+studyUnit(cfg.model)+' · '+building.parts.size+' 類 · part types'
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
