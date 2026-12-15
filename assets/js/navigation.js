// Keep framing in world units so orthographic and perspective views can
// interpolate across the change of scale between the hall and its cutaway.
let flight=null
function viewHeight(){
 return camera.isPerspectiveCamera?2*camera.position.distanceTo(orbit.target)*Math.tan(camera.fov*Math.PI/360):2*camera.top
}
function pose(){
 return {target:orbit.target.clone(),offset:camera.position.clone().sub(orbit.target),height:viewHeight()/camera.zoom}
}
function ease(t){
 t=Math.min(1,Math.max(0,t))
 return t*t*(3-2*t)
}
function moveView(a,b,t){
 const u=ease(t)
 orbit.target.lerpVectors(a.target,b.target,u)
 const dir=a.offset.clone().normalize(),end=b.offset.clone().normalize()
 dir.applyQuaternion(new T.Quaternion().slerp(new T.Quaternion().setFromUnitVectors(dir,end),u))
 camera.position.copy(orbit.target).addScaledVector(dir,T.MathUtils.lerp(a.offset.length(),b.offset.length(),u))
 camera.lookAt(orbit.target)
 camera.zoom=viewHeight()/(a.height*Math.pow(b.height/a.height,u))
 dirty=true
}
// Fade only the relevant batches. The pavilion shares materials across many
// layers, so changing the originals would also fade the selected blocks.
function fadeSet(meshes){
 const clones=new Map(),entries=[]
 for(const mesh of meshes){
  const original=mesh.material
  if(!clones.has(original)){
   const copy=original.clone()
   copy.transparent=true
   copy.depthWrite=true
   clones.set(original,copy)
  }
  entries.push([mesh,original,clones.get(original)])
 }
 return {
  set(alpha){
   for(const copy of clones.values())copy.opacity=alpha
   for(const [mesh,original,copy] of entries){
    mesh.visible=alpha>0
    mesh.material=alpha>0&&alpha<1?copy:original
   }
  },
  dispose(){
   for(const [mesh,original] of entries)mesh.material=original
   for(const copy of clones.values())copy.dispose()
  }
 }
}
function endFlight(){
 if(!flight)return
 const f=flight
 flight=null
 $('section').classList.remove('travelling')
 f.frame(1)
 $('#locator').hidden=true
 f.finish()
 orbit.enabled=true
 orbit.update()
 renderer.shadowMap.needsUpdate=true
 dirty=true
}
function fly(frame,finish){
 spin(false)
 orbit.enabled=false
 $('section').classList.add('travelling')
 flight={frame,finish,start:null}
 frame(0)
 dirty=true
}
function advanceFlight(now){
 const f=flight
 if(!f)return
 f.start??=now
 const t=(now-f.start)/1500
 if(t>=1)endFlight()
 else f.frame(t)
}
function meshesOf(model){return model.levels.flatMap(l=>l.children)}
function disposeModel(model){
 model.drawing?.dispose()
 clearPaint(model)
 model.thatch?.dispose()
 model.owned?.forEach(g=>g.dispose())
 scene.remove(model.root)
 for(const m of meshesOf(model)){
  if(m.isInstancedMesh)m.dispose()
  else m.geometry.dispose()
 }
}
function studyFlight(previous,from,entering){
 // The cutaway is recentered and may be rotated. Match its original pillar
 // in the hall before dissolving between the two sets of geometry.
 const transform=entering?building.cut.transform:previous.cut.transform.clone().invert()
 previous.root.applyMatrix4(transform)
 scene.add(previous.root)
 from.target.applyMatrix4(transform)
 from.offset.applyQuaternion(previous.root.quaternion)
 const to=pose()
 const outgoing=fadeSet(meshesOf(previous)),incoming=fadeSet(meshesOf(building))
 const heights=previous.levels.map(l=>l.position.y)
 const min=orbit.minDistance,max=orbit.maxDistance
 orbit.minDistance=0;orbit.maxDistance=Infinity
 fly(t=>{
  previous.levels.forEach((l,i)=>l.position.y=heights[i]*(1-ease(t/.48)))
  const mix=ease((t-(entering ? .56 : 0))/.44)
  outgoing.set(1-mix);incoming.set(mix)
  moveView(from,to,entering?t/.94:(t-.12)/.88)
 },()=>{
  outgoing.dispose();incoming.dispose()
  disposeModel(previous)
  orbit.minDistance=min;orbit.maxDistance=max
  fit()
 })
}

let inventoryOpen=false,selectedPart=null,entries=[]
let measuredSample=null
function partPose(entry,full,key){
 // Prefer a near-facing example. Keep the camera outside the roof while
 // narrowing the field of view, so it never travels through other parts.
 const eye=full.target.clone().add(full.offset)
 const sample=entry.samples.filter(s=>!key||s.label===key).reduce((a,b)=>a.point.distanceToSquared(eye)<b.point.distanceToSquared(eye)?a:b)
 measuredSample=sample
 const aspect=canvas.clientWidth/canvas.clientHeight
 const height=Math.max(3.2,sample.span*1.98)/Math.min(1,aspect)
 return {target:sample.point.clone(),offset:full.offset.clone(),height:Math.min(full.height,height)}
}
function locate(target,t){
 const dot=$('#locator')
 camera.updateMatrixWorld()
 camera.updateProjectionMatrix()
 const p=target.clone().project(camera)
 dot.hidden=p.z>1||p.z< -1
 dot.style.left=(p.x+1)*50+'%'
 dot.style.top=(1-p.y)*50+'%'
 dot.style.opacity=ease(t/.14)*ease((1-t)/.22)
}
function selectPart(next,close=false,key){
 endFlight()
 const prev=selectedPart
 selectedPart=next
 if(next){
  $('h1').textContent=next.title
  $('#stats').textContent=(next.assembly?'組件 · Assemblies':'構件 · Parts')+' × '+next.samples.length
 }else labels()
 $('#showBuilding').hidden=!next
 for(const b of $$('#billRows button')){
  const active=next?.id===b.dataset.id
  b.setAttribute('aria-expanded',active)
  b.nextElementSibling.hidden=!active

 }
 const from=pose()
 fit()
 const full=pose(),to=next?partPose(next,full,key):full
 if(next)sizeSelector(document.querySelector('#billRows button[aria-expanded=true]')?.nextElementSibling,next)
 const meshes=meshesOf(building)
 const restore=fadeSet(prev?meshes.filter(m=>!prev.meshes.has(m)):[])
 const hide=fadeSet(next?meshes.filter(m=>!next.meshes.has(m)):[])
 if(!prev&&!next){restore.dispose();hide.dispose();return}
 fly(t=>{
  if(prev&&next){
   if(t<.32)moveView(from,full,t/.32)
   else moveView(full,to,(t-.32)/.52)
  }else moveView(from,to,next?t/.8:(t-.07)/.93)
  if(next)locate(to.target,prev?(t-.23)/.77:t)
  if(t<.32)restore.set(ease(t/.26))
  else{
   restore.set(1)
   hide.set(1-ease((t-.57)/.43))
  }
  floor.visible=(!next&&t>.4)||(!prev&&t<.6)
 },()=>{
  restore.dispose();hide.dispose()
  if(close)restoreLayers()
  else if(!next)fit()
 })
}
function restoreLayers(){
 for(const l of building.levels)l.visible=!hidden.has(l.name)
 labels()
 fit()
}
function toggleBill(open){
 endFlight()
 if(open===inventoryOpen)return
 if(study)toggleStudy(false)
 inventoryOpen=open
 $('#bill').setAttribute('aria-expanded',open)
 $('#inventory').hidden=!open
 $('#settings').hidden=open
 $('main').classList.toggle('billing',open)
 if(open){
  if(job){cancelAnimationFrame(job);rebuild()}
  if(!$('#parts').hidden)$('#layers').click()
  if(focused)inspect(null)
  for(const l of building.levels)l.visible=true
  $('#gap').value=0
  $('#camera').value='Oblique'
  if(!flight){separate();fit()}
  entries=labelBill(billOfMaterials(building.levels))
  $('#findPart').value=''
  renderBill()
  $('#inventory').scrollTop=0
  window.trackViewer?.('bill_of_materials_open')
 }else{
  if(selectedPart)selectPart(null,true)
  else restoreLayers()
  entries=[]
  $('#billRows').replaceChildren()
  $('#bill').focus({preventScroll:true})
 }
}
function renderBill(){
 const query=$('#findPart').value.trim().toLowerCase().replaceAll('斗','枓')
 const list=entries.filter(e=>{
  const aliases=e.title.includes('枓')?' dou':e.title.includes('栱')?' gong':''
  return (e.title+' '+e.id+aliases).toLowerCase().replaceAll('斗','枓').includes(query)
 })
 const parts=list.filter(e=>!e.assembly)
 const total=rows=>rows.reduce((s,r)=>s+r.samples.length,0)
 $('#billTotal').textContent=total(parts)+' 件 parts · '+(total(list)-total(parts))+' 組 assemblies'
 const rows=$('#billRows')
 rows.replaceChildren()
 let last
 for(const e of list){
  if(e.assembly!==last){
   const heading=document.createElement('h3')
   heading.textContent=e.assembly?'組件 · Assemblies':'構件 · Parts'
   rows.append(heading)
   last=e.assembly
  }
  const wrap=document.createElement('div'),btn=document.createElement('button'),detail=document.createElement('div')
  const active=selectedPart===e
  btn.dataset.id=e.id
  btn.setAttribute('aria-expanded',active)
  const [zh,en]=e.title.split(' · ')
  btn.innerHTML='<span>'+e.code+' · '+en+'<small lang="zh-Hant">'+zh+'</small></span><b>× '+e.samples.length+'</b>'
  const [cn,english]=e.note||stockNotes[e.id]?.slice(1)||assemblyNotes[e.id]||notes[e.id]
  detail.hidden=!active
  detail.className='bill-detail'
  detail.innerHTML='<p lang="en">'+english+'</p><p lang="zh-Hant">'+cn+'</p><strong>'+(e.assembly?'整組外廓 · Set bounds':e.id==='rafter'?'長 × 徑 × 徑 · L × Ø × Ø':'局部外廓 · Local X × Y × Z')+'</strong><div class="plate"></div><small>1 尺 ≈ 30 cm · 示意比例 / Model scale</small><br><a target="_blank" rel="noopener" href="'+atlas+(e.note?studyHash(cfg,e.id):'#'+e.ref)+'">構件圖錄 · '+(e.note||stockNotes[e.id]&&!stockNotes[e.id][3]?'Timber Atlas':'Related atlas study')+' <span class="symbol" aria-hidden="true">open_in_new</span></a>'
  if(active)sizeSelector(detail,e)
  btn.onclick=()=>{
   selectPart(selectedPart===e?null:e)
   const pane=$('#inventory')
   const top=btn.getBoundingClientRect().top-$('.bill-head').getBoundingClientRect().bottom
   if(!detail.hidden&&(top<0||wrap.getBoundingClientRect().bottom>pane.getBoundingClientRect().bottom))pane.scrollTop+=top
  }
  wrap.append(btn,detail);rows.append(wrap)
 }
 if(!list.length)rows.textContent='沒有相符的構件 · No matching parts'
}
