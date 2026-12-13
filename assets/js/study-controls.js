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
 const controls=Object.entries(traditions[cfg.model].controls).map(([key,[label,,min,max,step,unit='尺 '+studyUnit(cfg.model)]])=>
  `<div class="control"><div class="row"><label for="${key}">${label}</label><output for="${key}">${cfg[key]} <small>${unit}</small></output></div><input type="range" id="${key}" step="${step}" min="${min}" max="${max}" value="${cfg[key]}"></div>`).join('')
 const rooms=['minka','shoin'].includes(cfg.model)
 $('#parameters').innerHTML=`<fieldset><h3>尺度 <span>Dimensions</span></h3>${controls}</fieldset>
 <fieldset><h3>檢視 <span>View</span></h3><div id="studyViews" class="options">
 <button data-preset="all">全覽<span>Whole</span></button>
 <button data-preset="frame">木架<span>Frame</span></button>
 ${rooms?'<button data-preset="rooms">室內<span>Rooms</span></button>':''}
 </div><p><small>${traditions[cfg.model].note}</small></p></fieldset>`
 $$('#parameters input').forEach(progress)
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
function modelTitle(){
 const [zh,en]=traditions[cfg.model].name.split(' · ')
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
