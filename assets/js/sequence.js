// Instruction steps use the same meshes as the pavilion. Bracket courses are
// batched separately here so a new bearing can land before the next arm.
function assemblySteps(levels){
 const collection=levels[0].userData.collection
 const plan=collection?qingSteps(levels):[],brackets=new Set()
 // Finish the load-bearing frame across all storeys before fitting out
 // the open interior. Keep the generator's order within each roof tier.
 const frame=['臺基','搭頭木','柱腳方','普拍方','平坐鋪作','鋪版方','樓板','叉柱造','纏柱造','廊柱','柱','闌額','斗栱','轉角鋪作','梁栿','橑檐方','腰椽','承座']
 const fittings=['平坐泥壁','平坐壁版','栱眼壁','栱眼壁版','內圈額上泥壁','內圈額上壁版','牆壁','窗牖與壁','欞窗','門扇','鉤闌']
 const key=l=>l.userData.key
 const topFloor=Math.max(...levels.map(l=>l.userData.storey||1))
 const floor=l=>l.userData.storey||(key(l)==='臺基'?1:topFloor)
 function rank(layer){
  const name=key(layer),level=floor(layer)
  if(frame.includes(name))return level*100+frame.indexOf(name)
  if(name==='椽架'||name==='腰簷')return 1000
  if(name==='胡梯')return 2000+level
  if(fittings.includes(name))return 3000+level*100+fittings.indexOf(name)
  return 4000
 }
 const sorted=collection?[]:levels.slice().sort((a,b)=>rank(a)-rank(b))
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
   const title=layer.userData.title
   plan.push({name,title,storey,fitting:fittings.includes(name),
    meshes:new Set(layer.children),layers:[layer]})
  }
 }
 for(const step of plan){
  if(collection){
   step.extent=new T.Box3()
   const matrix=new T.Matrix4()
   for(const m of step.meshes){
    if(!m.geometry.boundingBox)m.geometry.computeBoundingBox()
    for(let i=0;i<m.count;i++){
     m.getMatrixAt(i,matrix)
     step.extent.union(m.geometry.boundingBox.clone().applyMatrix4(matrix))
    }
   }
  }
  step.parts=billOfMaterials(step.layers.map(l=>({name:l.name,userData:l.userData,children:l.children.filter(m=>step.meshes.has(m))})))
  if(collection)for(const part of step.parts){
   const counts=new Map()
   for(const mesh of part.meshes){
    const id=mesh.parent.userData.collection
    counts.set(id,(counts.get(id)||0)+mesh.count)
   }
   const locations=[...counts].map(([id,count])=>studyLayers[id]+' × '+count)
   part.note=[locations.join(' / '),qingPartHints[part.id]||'']
  }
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
 if(step.note)return step.note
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
  if(step.extent)bounds.union(step.extent)
  else for(const layer of step.layers)bounds.union(layer.extent)
  step.bounds=bounds.clone()
  const btn=document.createElement('button')
  btn.textContent=i+1
  btn.title=(i+1)+' · '+step.title
  btn.setAttribute('aria-label',btn.title)
  btn.onclick=()=>showStep(i)
  $('#stepNumbers').append(btn)
 }
 showStep(0)
 window.trackViewer?.('build_sequence_open')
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
 }else if(step.focus){
  const {pivot,unit,jumps}=step.focus
  target.copy(pivot)
  target.y+=unit*(5+1.3*jumps)
  direction.set(.75,.54,1)
  height=unit*(13+7*jumps)/Math.min(1,aspect)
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
 $('#stepHeading').innerHTML='<div class="step-count">步驟 · Step '+(index+1)+' / '+steps.length+' &nbsp; · &nbsp; '+step.storey+'F'+jump+'</div><h2>'+step.title+'</h2><p lang="en">'+en+'</p><p lang="zh-Hant">'+zh+'</p>'
 $('#stepParts').innerHTML=step.parts.map((part,i)=>{
  const [cn,english]=part.note||stockNotes[part.id]?.slice(1)||assemblyNotes[part.id]||notes[part.id]
  const link=part.ref===part.id?'構件圖錄 · Timber Atlas':'圖錄參照 · Related atlas study'
  return '<a class="step-card" href="'+atlas+(part.note?studyHash(cfg,part.id):'#'+part.ref)+'" target="_blank" rel="noopener"><div><b>'+partLetter(i)+'</b><strong>'+part.title+'</strong><em>× '+part.samples.length+'</em></div><p lang="en">'+english+'</p><p lang="zh-Hant">'+cn+'</p><span>'+icon('book')+link+' <span class="symbol" aria-hidden="true">open_in_new</span></span></a>'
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

const qingPartHints={
 大斗:'The crossed seat faces upward. Block widths vary with the position of the set.',
 十八斗:'Find the notched block on the projecting arm.',
 槽升:'Look for these blocks along the central line of the bracket set.',
 三才升:'These small blocks sit at the ends of transverse arms.',
 正心瓜拱:'The shorter transverse arm crosses the projection above the main block.',
 正心萬拱:'The longer central arm spans the blocks on the previous course.',
 單才瓜拱:'These shorter arms sit across the projecting members.',
 單才萬拱:'Match each long arm to the shorter arm below it.',
 廂拱:'This transverse arm sits at the outermost projection.',
 桁碗:'The curved recess receives the round purlin.'
}

// Interpretive sequence. Keep all bracket locations in sync and retain the
// original layer membership for parts, visibility and the printed manual.
function qingSteps(levels){
 const pending=new Set(levels.flatMap(l=>l.children)),plan=[]
 const upper=levels.some(l=>l.userData.collection==='upperDeck')?2:1
 let storey=1
 const select=fn=>[...pending].filter(fn)
 const group=m=>m.parent.userData.collection
 function add(members,title,zh,en,extra={}){
  if(!members.length)return
  const layers=[...new Set(members.map(m=>m.parent))]
  for(const m of members)pending.delete(m)
  plan.push({name:title.split(' · ')[0],title,note:[zh,en],storey,layers,meshes:new Set(members),...extra})
 }
 function take(filter,names,...args){
  const ids=names.split(' ')
  add(select(m=>filter(m)&&ids.includes(m.name)),...args)
 }
 const main=m=>!m.userData.gallery&&!m.userData.tier&&m.userData.course===undefined
 function named(names,...args){take(main,names,...args)}
 function enclosure(filter){
  take(filter,'山牆 山尖 檻牆','牆體 · Walls','在柱間砌牆，留出門窗位置。','Fit the walls between the posts, leaving the openings clear.')
  take(filter,'隔扇 裙板 邊梃 抹頭 門軸 門扇','門扇 · Doors and frames','在開口內安裝門扇及框料。','Set the frames and leaves into the openings.')
  take(filter,'欞 窗紙','窗欞 · Window lattice','補入欞條及窗紙。','Fit the lattice and its paper backing.')
 }
 add(select(m=>group(m)==='stone'),'台明 · Platform','先定台明和踏步的位置。','Start with the platform and steps.')
 take(m=>group(m)==='lower','柱礎','下層柱礎 · Lower bases','按柱網排布柱礎。','Lay out the bases for the lower posts.')
 named('墩台 窗間牆 下檐柱','下層支承 · Lower supports','從台明立起下層支承。','Raise the supports from the platform.')
 named('拱券','拱券 · Arch','在墩台間合攏拱券。','Bridge the passage between the piers.')
 named('承重梁','承重梁 · Floor beams','架梁並留出梯井。','Frame the floor around the stair opening.')
 named('壓頂 樓板','平座 · Upper deck','鋪設上層基面。','Complete the bearing surface for the upper frame.')
 named('梯梁','梯梁 · Stair stringers','斜架兩側梯梁。','Set the sloping side supports into the stair opening.')
 named('樓梯','踏板 · Stair treads','在梯梁間安裝踏板。','Span the stringers with treads.')
 enclosure(m=>m.userData.lowerWall)
 storey=upper
 named('柱礎','柱礎 · Column bases','按柱網安放柱礎。','Locate each base on the post grid.')
 named('檐柱 中柱 柱箍','立柱 · Main posts','在柱礎上立柱。','Raise the main posts over the bases.')
 named('金柱','金柱 · Inner posts','立起內圈較高的柱。','Stand the inner posts inside the eave line.')
 named('穿插枋 抱頭梁','穿插枋與梁 · Through ties','以橫材連接柱架。','Fit the transverse members into the post frame.')
 named('垂蓮柱 蓮瓣','垂蓮柱 · Hanging posts','從穿插枋懸下垂蓮柱。','Suspend the carved posts from the through ties.')
 named('小額枋','小額枋 · Lower architraves','在相鄰檐柱之間架設小額枋。','Fit the lower architraves between adjacent eave posts.')
 named('由額墊板','由額墊板 · Packing boards','在大小額枋之間裝入墊板。','Set the packing board between the two architraves.')
 named('大額枋 檐枋 圓枋 脊額枋','額枋 · Column ties','沿柱列連接柱頭。','Join the post heads along each side.')
 named('天花枋 天花墊板','天花枋 · Ceiling ties','在內柱間安放天花枋及墊板。','Fit the ceiling ties and packing boards between the inner posts.')
 named('老檐枋 老檐墊板','老檐枋 · Inner eave ties','沿內柱列補齊上部枋板。','Complete the band above the ceiling ties.')
 named('平板枋 墊板 花梁頭','承托 · Bearing plates','在額枋上安放承托構件。','Complete the bearing line above the ties.')

 const courses=select(m=>m.userData.course!==undefined)
 if(courses.length){
  const last=Math.max(...courses.map(m=>m.userData.course))
  const bases=courses.filter(m=>m.userData.course===0)
  const base=bases.find(m=>group(m)==='角科')||bases.find(m=>group(m)==='柱頭科')||bases[0]
  const matrix=new T.Matrix4(),pivot=V()
  let nearest=-Infinity
  for(let i=0;i<base.count;i++){
   base.getMatrixAt(i,matrix)
   const p=V().setFromMatrixPosition(matrix)
   if(p.z+.45*p.x>nearest){nearest=p.z+.45*p.x;pivot.copy(p)}
  }
  const focus={pivot,unit:V().setFromMatrixScale(matrix).x,jumps:last-2}
  const course=(n,names,title,zh,en)=>take(m=>m.userData.course===n,names,title,zh,en,{focus,course:n})
  course(0,'大斗','大斗 · Base blocks','在各處落大斗，槽口向上。','Place the main blocks with their seats facing up. Follow the same set through the next steps.')
  for(let n=1;n<last;n++){
   const arms=courses.filter(m=>m.userData.course===n&&['單翹','重翹','頭昂','二昂'].includes(m.name))
   if(arms.length)add(arms,arms[0].name+' · Projection '+n,'沿出跳方向安放翹或昂，角科斜出。','Extend the arm toward the eaves. At the corner it follows the diagonal.',{focus,course:n})
   course(n,'螞蚱頭 桃尖梁','出頭 · Projecting heads','在最上跳架設出頭構件。','Place the projecting heads above the last projection.')
   course(n,'正心瓜拱 正心萬拱 單才瓜拱 單才萬拱 廂拱','橫拱 · Cross arms '+n,'橫置拱件，承接上層升斗。','Lay the transverse arms across this course. Their ends receive the small blocks.')
   course(n,'槽升 三才升 十八斗','升斗 · Bearing blocks '+n,'在拱端和出跳處落升斗。','Seat the small blocks on the ends of the arms before adding the next course.')
  }
  course(last,'撐頭木','撐頭木 · Head supports','沿出跳方向安撐頭木。','Set the head supports above the projecting heads.')
  course(last,'廂拱','後廂拱 · Rear cross arm','在後十八斗上安放廂拱。','Seat the rear cross arm on the block behind the projecting head.')
  course(last,'三才升','後升 · Rear blocks','在後廂拱兩端安放三才升。','Set a small block at each end of the rear arm.')
  course(last,'桁碗','桁碗 · Purlin saddles','槽口朝上，預備承接挑檐桁。','Turn the curved seats up to receive the projecting purlin.')
 }
 named('墊拱板','墊拱板 · Bracket infill','在斗科之間補入墊拱板。','Fill the intervals between bracket sets.')
 named('正心枋 挑檐枋','枋架 · Eave ties','沿正心與挑檐兩線連接斗科。','Connect the bracket sets along the wall and eave lines.')
 named('挑檐桁','挑檐桁 · Projecting purlins','將挑檐桁落在桁碗內。','Lower the outer purlins into their saddles.')
 named('彩畫','彩畫 · Painted trim','顯示枋上彩畫。','Reveal the applied trim along the ties.')
 const tiers=new Set(select(m=>m.userData.tier).map(m=>m.userData.tier))
 for(const t of [...tiers].sort((a,b)=>a-b)){
  const tier=(names,title,...args)=>take(m=>m.userData.tier===t,names,title+' '+t,...args)
  tier('檐廊短柱','短柱 · Drum posts','立短柱支承上一重檐。','Raise the short posts between roof tiers.')
  tier('腰檐桁 腰檐角梁 檐廊','腰檐架 · Lower eave frame','以桁連接短柱。','Tie the short posts together around this tier.')
  tier('檐椽','腰檐椽 · Lower rafters','沿下檐坡面排椽。','Set out the rafters around the lower eaves.')
  tier('腰檐 連檐','腰檐 · Lower roof','沿椽面封檐。','Cover the rafters up to the eave line.')
  tier('筒瓦 垂脊','腰檐瓦 · Lower tiles','沿坡面排瓦。','Lay the tile rolls around this tier.')
 }
 named('抹角梁 扒梁','抹角與扒梁 · Support beams','架設承托內圈的梁。','Span the frame with the beams that carry the inner supports.')
 named('承梁 井口扒梁 太平梁','內架 · Inner beams','連接內側承托梁。','Join the inner beams across the supports.')
 named('交金墩 金枋','交金墩 · Purlin supports','在內圈交接處安放承托。','Seat the short supports beneath the inner ring.')
 const runs=new Set(select(main).map(m=>m.userData.run??0))
 for(const i of [...runs].sort((a,b)=>a-b)){
  const run=m=>main(m)&&(m.userData.run??0)===i
  take(run,'瓜柱','瓜柱 · Struts '+i,'由下層梁向上立短柱。','Stand the short struts on the preceding beam.')
  const beams=select(m=>run(m)&&/^(三|四|五|六|七|九)架梁$|^月梁$/.test(m.name))
  if(beams.length)add(beams,beams[0].name+' · '+memberNames[beams[0].name],'在支承上橫架此層梁。','Place this level of cross beams across the supports.')
  take(run,'老角梁','老角梁 · Hip beams','由角部向內架設角梁。','Run the hip timbers inward from the corners.')
  take(run,'桁 山面桁','桁 · Purlin course '+(i+1),'沿坡面同一高度安放桁。','Connect the transverse frames at this height.')
 }
 named('脊瓜柱','脊瓜柱 · Ridge struts','在梁頂立脊瓜柱。','Set the ridge struts on the top beams.')
 named('檐桁','檐桁 · Eave purlins','沿外緣架設檐桁。','Join the outer supports along the eaves.')
 named('金桁 圓桁','桁圈 · Purlin rings','沿柱架安放各道桁。','Set the purlins around the frame to support the rafters.')
 named('脊桁','脊桁 · Ridge purlin','沿脊線連接屋架。','Link the frames along the ridge.')
 named('雷公柱','雷公柱 · King post','立起攢尖頂的中心短柱。','Set the central post beneath the apex.')
 named('由戧 仔角梁 角梁','角架 · Hip framing','沿屋角接合斜向構件。','Connect the diagonal timbers along the hips.')
 named('枕頭木','枕頭木 · Corner rafter wedges','在檐桁上向角梁墊高。','Set the wedges on the eave purlins with their high ends toward the hips.')
 named('腦椽','腦椽 · Upper rafters','從內圈向頂部排椽。','Run the upper rafters from the inner ring toward the apex.')
 named('檐椽 椽','椽 · Rafters','在桁上依次排椽。','Space the rafters across the purlins.')
 named('飛檐椽 椽頭 閘檔板','檐口 · Rafter ends','完成出檐及椽頭。','Complete the projecting ends along the eaves.')
 named('望板 連檐 博風板 山花','望板 · Roof boards','在椽上鋪設望板，收齊檐邊。','Cover the rafters and finish the roof edges.')
 named('瓦口','瓦口 · Tile bedding strips','沿連檐安裝瓦口。','Fit the strips along the fascia beneath the tile ends.')
 named('瓦面 筒瓦 瓦當 瓦釘','瓦作 · Roof tiles','沿屋坡鋪瓦，檐口安瓦當。','Lay the tile courses and finish their eave ends.')
 named('正脊 脊筒 正吻 垂脊 戧脊 脊飾 寶頂','脊飾 · Ridges and finials','完成屋頂收頭。','Finish the ridges or crown the apex.')
 enclosure(main)
 named('望柱 欄杆','欄杆 · Railings','沿外緣安放望柱和欄杆。','Space the railing posts and connect the rails.')
 const gallery=(names,...args)=>take(m=>m.userData.gallery,names,...args)
 gallery('柱礎 廊柱 柱箍','廊柱 · Gallery posts','沿廊道立柱。','Set out the posts along the gallery.')
 gallery('廊梁 廊枋 雀替 墊板 彩畫','廊架 · Gallery ties','連接廊柱。','Join the gallery posts with cross beams and ties.')
 gallery('瓜柱 檐桁 脊桁','廊桁 · Gallery purlins','架設廊頂桁條。','Fit the gallery purlins above the ties.')
 gallery('角梁 廊椽 椽頭','廊椽 · Gallery rafters','沿廊頂排椽。','Space the rafters along the gallery roof.')
 gallery('垂脊 望板 連檐 博風板 山花 瓦面 筒瓦 瓦當 脊筒 正脊 正吻 溝瓦','廊頂 · Gallery roof','將廊頂接至主屋。','Complete the gallery covering at its junction with the main roof.')
 gallery('坐凳板 坐凳欄杆 倒掛楣子','廊飾 · Gallery fittings','在柱間安裝廊飾。','Fit the gallery details between posts.')
 for(const layer of levels)add(select(m=>m.parent===layer),layer.name,...layer.userData.note,{unassigned:true})
 return plan
}
