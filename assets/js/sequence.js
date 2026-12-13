// Instruction steps use the same meshes as the pavilion. Bracket courses are
// batched separately here so a new bearing can land before the next arm.
function assemblySteps(levels){
 const plan=[],brackets=new Set()
 // Finish the load-bearing frame across all storeys before fitting out
 // the open interior. Keep the generator's order within each roof tier.
 const frame=['臺基','搭頭木','柱腳方','普拍方','平坐鋪作','鋪版方','樓板','叉柱造','纏柱造','廊柱','柱','闌額','斗栱','轉角鋪作','梁栿','橑檐方','腰椽','承座']
 const fittings=['平坐泥壁','平坐壁版','栱眼壁','栱眼壁版','內圈額上泥壁','內圈額上壁版','牆壁','窗牖與壁','欞窗','門扇','鉤闌']
 const key=l=>l.name.replace(/^\dF · /,'').split(' · ')[0]
 const topFloor=Math.max(...levels.map(l=>Number(l.name.match(/^(\d)F/)?.[1]||1)))
 const floor=l=>Number(l.name.match(/^(\d)F/)?.[1]||(key(l)==='臺基'?1:topFloor))
 function rank(layer){
  const name=key(layer),level=floor(layer)
  if(frame.includes(name))return level*100+frame.indexOf(name)
  if(name==='椽架'||name==='腰簷')return 1000
  if(name==='胡梯')return 2000+level
  if(fittings.includes(name))return 3000+level*100+fittings.indexOf(name)
  return 4000
 }
 const sorted=levels[0].userData.collection?levels:levels.slice().sort((a,b)=>rank(a)-rank(b))
 for(const layer of sorted){
  const name=key(layer),storey=floor(layer)
  if(name==='斗栱'||name==='轉角鋪作'){
   if(!brackets.has(storey)){
    const groups=new Map()
    const peers=levels.filter(l=>floor(l)===storey&&['斗栱','轉角鋪作'].includes(key(l)))
    for(const m of peers.flatMap(l=>l.children)){
     const stage=m.userData.stage
     // Wall arms meet the first projecting arms, their blocks sit above.
     const n=stage===3?11:stage===4?12:stage
     if(!groups.has(n))groups.set(n,new Set())
     groups.get(n).add(m)
    }
    const anchor=peers.flatMap(l=>l.children).find(m=>m.userData.part==='lu-corner')
    const matrix=new T.Matrix4()
    anchor.getMatrixAt(0,matrix)
    const corner=V().setFromMatrixPosition(matrix)
    for(const n of [...groups.keys()].sort((a,b)=>a-b)){
     const jump=Math.floor(n/10)
     const title=n===2?'櫨枓 · Base blocks':[
      '昂座 · Arm seats','出跳 · Projecting arms','交互枓 · Crossing blocks',
      '令栱 · Crowning arms','散枓 · Bearing blocks'
     ][n%10]
     plan.push({name:'斗栱',title,jump,stage:n,storey,corner,meshes:groups.get(n),layers:peers})
    }
    brackets.add(storey)
   }
  }else{
   const title=layer.name.replace(/^\dF · /,'')
   plan.push({name,title,storey,fitting:fittings.includes(name),
    meshes:new Set(layer.children),layers:[layer]})
  }
 }
 for(const step of plan){
  step.parts=billOfMaterials(step.layers.map(l=>({name:l.name,userData:l.userData,children:l.children.filter(m=>step.meshes.has(m))})))
 }
 return plan
}

// An assembly may span opposite walls. Use points on its members for
// callouts, keeping the bill's single assembly count intact.
function markerSamples(part){
 if(!part.assembly)return part.samples
 const samples=[],matrix=new T.Matrix4()
 for(const mesh of part.meshes){
  const g=mesh.geometry
  if(mesh.isInstancedMesh){
   for(let i=0;i<mesh.count;i+=Math.ceil(mesh.count/48)){
    mesh.getMatrixAt(i,matrix)
    samples.push({point:g.boundingBox.getCenter(V()).applyMatrix4(matrix)})
   }
  }else{
   const p=g.attributes.position
   for(let i=0;i<p.count;i+=Math.ceil(p.count/48))samples.push({point:V().fromBufferAttribute(p,i)})
  }
 }
 return samples
}

function stepNote(step){
 if(step.layers[0].userData.collection)return step.layers[0].userData.note
 if(step.name==='臺基')return ['先安置臺基，按柱網排列柱下櫍。','Start with the platform. Line up the post pads with the column grid.']
 if(step.name==='胡梯')return ['暫隱上方構架，觀察兩段梯與轉折平臺如何連接上下層。','The framing above is temporarily hidden. Follow the two flights around the landing to the next floor.']
 if(step.name==='內圈額上泥壁'||step.name==='內圈額上壁版')return ['鋪作與梁架就位後，再封閉廊內額上的空隙。此為模型演示次序。','With the brackets and beams in place, close the gap above the inner lintels. This timing is illustrative.']
 if(!step.corner)return notes[step.name]
 if(step.stage===2)return ['在柱頭及補間安放櫨枓，轉角用大櫨枓。','Set the base blocks over and between posts. Use the larger blocks at the corners.']
 if(step.stage===11)return ['沿牆放置泥道栱，與向外出跳的構件相交。','Fit the wall-line arms across the projecting members. Look for the diagonal arm at the corner.']
 return [
  ['先安放昂下的承托木件。','Fit the small seats beneath the inclined arms.'],
  ['向簷口再出一跳，角部沿斜線伸出。','Extend the next arms toward the eaves, following the diagonal at the corner.'],
  ['在出跳處安交互枓，準備承托橫栱。','Seat the crossing blocks on the projecting ends to receive the transverse arms.'],
  ['將令栱橫置於交互枓上。','Lay the crowning arms across the crossing blocks.'],
  ['在栱端及轉角安放散枓。','Place the small bearing blocks at the ends of the arms and at the corners.']
 ][step.stage%10]
}

let sequenceOpen=false,steps=[],stepIndex=-1,stepLift=0
function toggleSequence(open){
 endFlight()
 if(open===sequenceOpen)return
 if(study){toggleStudy(false);endFlight()}
 if(job)cancelAnimationFrame(job)
 if(!$('#parts').hidden)$('#layers').click()
 if(focused)inspect(null)
 sequenceOpen=open
 $('#settings').hidden=open
 $('#sequence').setAttribute('aria-expanded',open)
 $('#manual').hidden=$('#stepNav').hidden=!open
 $('main').classList.toggle('instructing',open)
 $('#gap').value=0
 $('#camera').value='Oblique'
 floor.visible=!open
 spin(false)
 stepIndex=-1;steps=[]
 $('#stepMarks').replaceChildren()
 $('#stepNumbers').replaceChildren()
 $('#stepParts').replaceChildren()
 rebuild()
 fit()
 if(!open){
  $('#sequence').focus({preventScroll:true})
  return
 }
 steps=assemblySteps(building.levels)
 const bounds=new T.Box3()
 for(const [i,step] of steps.entries()){
  for(const layer of step.layers)bounds.union(layer.extent)
  step.bounds=bounds.clone()
  const btn=document.createElement('button')
  btn.textContent=i+1
  btn.title=(i+1)+' · '+step.title
  btn.setAttribute('aria-label',btn.title)
  btn.onclick=()=>showStep(i)
  $('#stepNumbers').append(btn)
 }
 showStep(0)
 $('#closeSequence').focus({preventScroll:true})
}
function stepPose(step,buildingModel=building,aspect=canvas.clientWidth/canvas.clientHeight){
 const size=step.bounds.getSize(V())
 const target=step.bounds.getCenter(V())
 const direction=V(.72,.48,1)
 const width=Math.hypot(size.x,size.z)
 let height=Math.max(size.y+width*.43,width/aspect)*1.28
 if(step.name==='胡梯'){
  const box=step.layers[0].extent,stair=box.getSize(V())
  box.getCenter(target)
  direction.set(...(buildingModel.well.rotate?[1,.55,-.48]:[-.48,.55,1]))
  height=Math.max(stair.y+.52*Math.hypot(stair.x,stair.z),Math.hypot(stair.x,stair.z)/aspect)*1.3
 }else if(step.name.startsWith('內圈額上')){
  // Look under the outer eaves toward the recessed inner wall.
  const box=step.layers[0].extent
  box.getCenter(target)
  target.z=box.max.z
  direction.set(.28,-.98,1)
  height=Math.max(14,box.getSize(V()).x*.9/aspect)
 }else if(step.fitting){
  const box=step.layers[0].extent
  target.y=box.getCenter(V()).y
  direction.set(.32,.08,1)
  height=Math.max(box.getSize(V()).y+6,width*.35,width/aspect)*1.16
 }else if(step.corner||step.name==='平坐鋪作'){
  const pivot=step.corner||step.parts.find(e=>e.id==='lu-corner').samples[0].point
  target.copy(pivot)
  const frame=buildingModel.frames[step.storey-1]
  const along=frame.bays[0][0][1].clone().sub(frame.bays[0][0][0]).normalize()
  target.addScaledVector(along,2)
  target.y+=buildingModel.projection*.48
  direction.set(.52,.32,1)
  height=(10+buildingModel.projection*1.2)/Math.min(1,aspect)
 }
 // Leave headroom for the step strip and the descending layer.
 target.y+=height*.05
 return {target,offset:direction.setLength(fitDistance),height}
}
function centerStep(){
 const numbers=$('#stepNumbers'),button=numbers.children[stepIndex]
 numbers.scrollLeft=button.offsetLeft-(numbers.clientWidth-button.offsetWidth)/2
}
function frameStep(){
 centerStep()
 const next=stepPose(steps[stepIndex])
 moveView(next,next,1)
 orbit.update()
 dirty=true
}
// Zero-based part references restart at A on each step, then AA after Z.
function partLetter(index){
 const prefix=index<26?'':partLetter(Math.floor(index/26)-1)
 return prefix+String.fromCharCode(65+index%26)
}
function showStep(index){
 if(index<0||index>=steps.length)return
 endFlight()
 const previous=stepIndex
 const step=steps[index],from=pose(),to=stepPose(step)
 stepIndex=index
 const numbers=$('#stepNumbers')
 for(const [i,b] of [...numbers.children].entries()){
  b.classList.toggle('done',i<index)
  if(i===index)b.setAttribute('aria-current','step')
  else b.removeAttribute('aria-current')
 }
 centerStep()
 $('#stepPrev').disabled=index===0
 $('#stepNext').disabled=index===steps.length-1
 const [zh,en]=stepNote(step)
 const jump=step.jump?' · 第'+step.jump+'跳 / Projection '+step.jump:''
 $('#stepHeading').innerHTML='<div class="step-count">步驟 · Step '+(index+1)+' / '+steps.length+' &nbsp; · &nbsp; '+step.storey+'F'+jump+'</div><h2>'+step.title+'</h2><p>'+zh+'</p><p>'+en+'</p>'
 $('#stepParts').innerHTML=step.parts.map((part,i)=>{
  const [cn,english]=part.note||stockNotes[part.id]?.slice(1)||assemblyNotes[part.id]||notes[part.id]
  const link=part.ref===part.id?'構件圖錄 · Timber Atlas':'圖錄參照 · Related atlas study'
  return '<a class="step-card" href="'+atlas+(part.note?studyHash(cfg,part.id):'#'+part.ref)+'" target="_blank" rel="noopener"><div><b>'+partLetter(i)+'</b><strong>'+part.title+'</strong><em>× '+part.samples.length+'</em></div><p>'+cn+'</p><p>'+english+'</p><span>'+icon('book')+link+' ↗</span></a>'
 }).join('')
 $('#manual').scrollTop=0
 const back=previous===index+1
 const moving=back?steps[previous]:step
 const stop=back?previous:index
 setStepVisibility(building,steps,step,stop)
 const lift=moving.fitting?Math.min(3,cfg.height*.25):to.height*(step.corner ? .9 : 1.1)
 const translate=h=>{
  for(const m of moving.meshes)m.position.y=h
  stepLift=back?0:h
  dirty=true
 }
 fly(t=>{
  moveView(from,to,back?(t-.42)/.58:t/.55)
  const u=back?Math.max(0,1-t/.52):Math.max(0,(t-.25)/.75)
  translate(lift*(1-ease(u*u)))
  if(back&&t>=.52)for(const m of moving.meshes)m.visible=false
 },()=>{
  translate(0)
  if(back){
   for(const m of moving.meshes)m.visible=false
   for(const l of moving.layers)l.visible=l.visible&&l.children.some(m=>m.visible)
  }
 })
}
function stepMarkers(){
 const svg=$('#stepMarks')
 const step=steps[stepIndex],w=canvas.clientWidth,h=canvas.clientHeight
 const used=[]
 let markup=''
 for(const [i,part] of step.parts.entries()){
  const options=[]
  for(const sample of (part.markers??=markerSamples(part))){
   const point=sample.point.clone()
   point.y+=stepLift
   const distance=point.distanceToSquared(camera.position)
   const ndc=point.project(camera)
   const x=w*(1+ndc.x)/2,y=h*(1-ndc.y)/2
   if(Math.abs(ndc.z)>1||x<8||x>w-8||y<65||y>h-8)continue
   options.push({x,y,score:distance+((ndc.x**2+ndc.y**2)*.04*fitDistance**2)})
  }
  options.sort((a,b)=>a.score-b.score)
  if(!options.length)continue
  const {x,y}=options[0]
  const sign=x<w/2?-1:1
  for(const offset of [-42,40,-78,78,0]){
   const a=Math.min(w-16,Math.max(16,x+sign*42)),b=Math.max(78,Math.min(h-18,y+offset))
   if(used.some(p=>Math.hypot(p.x-a,p.y-b)<31))continue
   used.push({x:a,y:b})
   markup+='<path d="M'+x+' '+y+' L'+a+' '+b+'" stroke="#813417" stroke-width="1.5"/><circle cx="'+x+'" cy="'+y+'" r="3" fill="#813417" stroke="white"/><circle cx="'+a+'" cy="'+b+'" r="12" fill="#98351e" stroke="white" stroke-width="2"/><text x="'+a+'" y="'+(b+4)+'" text-anchor="middle" font-size="12" font-weight="bold" fill="white">'+partLetter(i)+'</text>'
   break
  }
 }
 svg.innerHTML=markup
}

function setStepVisibility(model,plan,step,stop){
 for(const l of model.levels)l.visible=false
 plan.forEach((s,i)=>{
  // For a stair cutaway, keep the departure floor and its columns.
  // Recompute on every step so jumps and reverse playback restore the frame.
  const overhead=step.name==='胡梯'&&s.name!=='胡梯'&&
   (s.storey>=step.storey||s.storey===step.storey-1&&['闌額','斗栱','梁栿','橑檐方','腰椽','承座'].includes(s.name))
  if(i<=stop&&!overhead)for(const l of s.layers)l.visible=true
  for(const m of s.meshes){
   m.visible=i<=stop
   m.position.y=0
  }
 })
}
