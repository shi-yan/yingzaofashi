const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
const icons={
 book:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5Q16 3 12 6v14',
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 11v5m0-9v.5',
 folder:'M3 19V5h7l2 3h9v11H3zM3 11h18',
 disk:'M4 3h13l4 4v14H3V3h1m3 0v6h9V3M7 21v-8h10v8',
 upload:'M4 15v5h16v-5M12 17V3m-5 5 5-5 5 5',
 down:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
 undo:'M4 4v6h6M4 10a8.4 8.4 0 1 1 .5 6',close:'M5 5l14 14M19 5L5 19',
 layers:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
 full:'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5',
 fit:'M2 7V2h5m10 0h5v5m0 10v5h-5m-10 0H2v-5M7 7h10v10H7z',
 play:'M7 4v16l12-8z',pause:'M8 5v14M16 5v14',
 stack:'M3 12l9-4 9 4-9 4zM12 1v5m-2-3 2-2 2 2M12 18v5m-2-2 2 2 2-2',
 rect:'M2 5H22V19H2z',6:'M7 3h10l5 9-5 9H7l-5-9z',8:'M8 2h8l6 6v8l-6 6H8l-6-6V8z'
}
const icon=k=>`<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="${['6','8','rect'].includes(k)?1.1:1.7}" fill="none" stroke-linejoin="round" stroke-linecap="round"><path d="${icons[k]}"/></svg>`
$$('[data-icon]').forEach(el=>{el.insertAdjacentHTML('afterbegin',icon(el.dataset.icon));if(el.title)el.setAttribute('aria-label',el.title)})
const local=location.protocol==='file:',atlas=local?'Timber-Atlas.html':'atlas.html'
if(local&&location.pathname.endsWith('Pavilion.html'))document.querySelector('.home').href='Pavilion.html'
$('#atlas').href=atlas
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
loadSettings()
const canvas=$('#canvas'),scene=new T.Scene()
const ortho=new T.OrthographicCamera()
const perspective=new T.PerspectiveCamera(32)
$('#projection').value=cfg.viewMode
let camera=cfg.viewMode==='ortho'?ortho:perspective,fitDistance=260
const renderer=new T.WebGLRenderer({antialias:true,alpha:true,stencil:true})
renderer.setPixelRatio(Math.min(2,window.devicePixelRatio))
renderer.outputEncoding=T.sRGBEncoding
renderer.shadowMap.enabled=true
renderer.shadowMap.type=T.PCFSoftShadowMap
renderer.shadowMap.autoUpdate=false
canvas.append(renderer.domElement)
const orbit=new T.OrbitControls(camera,renderer.domElement)
orbit.enableDamping=true
orbit.enablePan=false
orbit.minZoom=.35;orbit.maxZoom=15
orbit.autoRotateSpeed=.9
orbit.maxPolarAngle=Math.PI*.76
const sun=new T.DirectionalLight(0xfff4de,.86)
sun.position.set(38,78,47)
sun.castShadow=true
sun.shadow.mapSize.set(2048,2048)
Object.assign(sun.shadow.camera,{left:-55,right:55,top:55,bottom:-55,near:1,far:210})
sun.shadow.normalBias=.047
sun.shadow.bias=-.00016
scene.add(sun,sun.target,new T.HemisphereLight(0xfffcf4,0xe4d4bd,.53))
const rim=new T.DirectionalLight(0xe9f2ff,.23)
rim.position.set(-45,46,-57);scene.add(rim)
// Light reflected from the ground reveals the underside of unpainted arms.
const bounce=new T.DirectionalLight(0xfff1df,.48)
bounce.position.set(-40,-26,19)
scene.add(bounce)
const floor=new T.Mesh(new T.PlaneGeometry(170,170),new T.ShadowMaterial({opacity:.21,color:0x432918}))
floor.rotation.x=-Math.PI/2;floor.position.y=-.04;floor.receiveShadow=true;scene.add(floor)
const grid=new T.GridHelper(105,42,0xb7ae9d,0xb7ae9d)
grid.material.transparent=true;grid.material.opacity=.21;grid.position.y=-.05
scene.add(grid)
const groundBox=new T.Box3().setFromObject(floor).expandByObject(grid)
let building,dirty=true,job=0,topY=0,span=0
const buildingHidden=new Set(),studyHidden=new Set()
let hidden=buildingHidden,study=false
let center=V(),bottomY=0
function toggleStudy(on,view){
 if(study===on)return
 endFlight()
 const previous=building,from=previous&&pose()
 study=on
 const url=new URL(location.href)
 if(study)url.searchParams.set('study','dougong')
 else url.searchParams.delete('study')
 history.replaceState(null,'',url)
 hidden=study?studyHidden:buildingHidden
 $('#gap').value=0
 $('#camera').value=view||'Oblique'
 $('#study').setAttribute('aria-pressed',study)
 $('#study').textContent=study?'返回全樓 · Back to building':'聚焦斗栱 · Focus on dougong'
 $('#study').title=$('#study').textContent
 $('#study').classList.toggle('on',study)
 $('#cornerView').disabled=study
 floor.visible=!study
 if(job)cancelAnimationFrame(job)
 rebuild(true)
 fit()
 if(previous)studyFlight(previous,from,on)
}
$('#study').onclick=()=>toggleStudy(!study)
function progress(input){input.style.setProperty('--pct',(input.value-input.min)/(input.max-input.min)*100+'%')}
function fields(){
 if(modelFields())return
 const r=cfg.shape==='rect'
 function slider(key,label,unit='尺 chi'){
  const [min,max]=range[key]
  return `<div class="control"><div class="row"><label for="${key}">${label}</label><output for="${key}">${cfg[key]} <small>${unit}</small></output></div><input type="range" id="${key}" step="${key==='eaves'?.5:1}" min="${min}" max="${max}" value="${cfg[key]}"></div>`
 }
 function options(key,opts){
  return `<div class="options" id="${key}">${opts.map(([v,title])=>`<button data-choice="${v}" aria-pressed="${v===cfg[key]}" class="${v===cfg[key]?'on':''}">${key==='shape'?icon(v):''}${title.split(' · ').map((s,i)=>i?'<span>'+s+'</span>':s).join('')}</button>`).join('')}</div>`
 }
 const section=(title,z,body)=>`<fieldset><h3>${z} <span>${title}</span></h3>${body}</fieldset>`
 $('#parameters').innerHTML=section('Footprint','平面',
  options('shape',[['rect','矩形 · Rectangle'],['6','六角 · Hexagon'],['8','八角 · Octagon']])+
  slider('width',r?'面闊 · Front width':'對邊寬 · Across flats')+(r?slider('depth','進深 · Depth'):''))
 +section('Floors','樓層',options('floors',[[1,'一層 · 1F'],[2,'二層 · 2F'],[3,'三層 · 3F']])+
 (cfg.floors>1?'<h3>上層柱腳 <span>Upper post joint</span></h3>'+
 options('postJoint',[['forked','叉柱造 · Forked'],['wrapped','纏柱造 · Wrapped']])+
 '<p><small>'+(cfg.postJoint==='wrapped'?'每角三枓，柱腳入卯 · Three blocks per corner, mortised sill':'每角一枓，柱根開叉 · One block per corner, forked post foot')+'</small></p>'+
 slider('setback','收分 · Setback per floor','%')+
 '<label><input id="balcony" type="checkbox" '+(cfg.balcony?'checked':'')+'> 平坐 · Upper balconies</label>'+
 '<label><input id="stairs" type="checkbox" '+(cfg.stairs?'checked':'')+'> 胡梯 · Interior stairs</label>'+
 '<p><small id="sizes"></small></p><small id="access"></small>':''))
 +section('Outer colonnade','外廊',options('porch',[['none','無 · None'],['ground','底層 · Ground'],['all','各層 · All floors']])+
 (cfg.porch==='none'?'':slider('galleryDepth','廊深 · Gallery depth')))
 +section('Enclosure','小木作',options('walls',[['open','敞開 · Open'],['lattice','格扇 · Lattice'],['plaster','牆窗 · Walls']])+
 (cfg.walls==='plaster'?'<button type="button" id="shuffle">重排窗位 · Shuffle windows</button><small id="windowCount" role="status"></small>':'')+
 (cfg.walls==='open'?'':slider('opening','門扇開度 · Door angle','°')))
 +section('Roof form','屋頂',r?options('roof',[['hip','四阿 · Hip'],['xie','歇山 · Hip & gable']]):'<small>多角亭採攢尖頂，矩形可選歇山。<br>Polygonal roofs meet at a peak. Choose Rectangle for 歇山.</small>')
 +section('Bracket projection','出跳',
  options('jumps',[[1,'一跳 · 1 step'],[2,'二跳 · 2 steps'],[3,'三跳 · 3 steps']])+
  '<div class="control">'+options('arm',[['hua','華栱 · Rounded'],['xia','下昂 · Descending'],['pizhu','批竹昂 · Pointed']])+'</div>'+
  '<p><small>'+(cfg.arm==='hua'?'Rounded arms · '+cfg.jumps+' 抄':(cfg.arm==='xia'?'Descending':'Pointed')+' · '+['','一昂','一抄一昂','一抄兩昂'][cfg.jumps])+'</small></p>'+
  slider('eaves','出檐 · Beyond beam')+
  '<p><small id="reach"></small></p>'+
  '<button id="cornerView" type="button">轉角鋪作 · Inspect corner ↗</button>'+
  '<h3>栱眼壁 <span>Bracket infill</span></h3>'+options('infill',[['plaster','泥壁 · Plaster'],['wood','木版 · Timber'],['open','敞開 · Open']]))
 +section('Columns','柱網',
  options('layout',[['rim','外圈 · Perimeter'],['inner',r?'滿柱 · Full grid':'內圈 · Inner ring']])+
  (r?slider('nx','面闊間數 · Bays across','')+slider('nz','進深間數 · Bays deep',''):slider('splits','每邊間數 · Bays per side',''))+
  '<svg id="mini" viewBox="0 0 280 106" role="img" aria-label="柱網平面 · Column plan"></svg>'+
  slider('height','柱高 · Column height')+
  '<div class="row control"><label for="grade">材等 · Grade</label><select id="grade">'+[1,2,3,4,5,6,7,8].map((i)=>`<option value="${i}" ${cfg.grade===i?'selected':''}>${'一二三四五六七八'[i-1]} · ${+(15*fenInCun(i)).toFixed(2)} 寸 cun</option>`).join('')+'</select></div>')
 +section('Top roof tiers','頂層簷數',
 options('tiers',[[1,'單簷 · Single'],[2,'重簷 · Double'],[3,'三簷 · Triple']])+
 (r&&cfg.tiers===1?'<div class="control">'+options('profile',[['smooth','自由曲線 · Free curve'],['fold','舉折 · 8 spans']])+'</div>':'')+
 (r&&cfg.tiers===1&&cfg.profile==='fold'?'<p><small id="rise">舉高 · Ridge rise '+(((cfg.roof==='xie'?cfg.depth:Math.min(cfg.width,cfg.depth))+2*(building?.projection||0))/3).toFixed(2)+' chi above the eaves beams</small></p>':slider('pitch','坡度 · Rise / run','%'))+slider('lift','起翹 · Corner lift','%'))
 +section('Details','細部','<label><input id="rails" type="checkbox" '+(cfg.rails?'checked':'')+'> 鉤闌 · Perimeter railings</label><p><small>1 尺 chi = 10 寸 cun. 尺寸按柱心計。<br>Dimensions follow the column centerlines.</small></p>')
 if($('#shuffle'))$('#shuffle').onclick=()=>{
  cfg.windowSeed=(crypto.getRandomValues(new Uint32Array(1))[0]&0x7ffffffe)+(1-cfg.windowSeed%2)
  schedule()
 }
 $('#cornerView').disabled=study
 updateCornerButton()
 $('#cornerView').onclick=()=>{
  if($('#camera').value==='Corner')return $('#fit').click()
  $('#camera').value='Corner';fit()
 }
 $$('#parameters input[type=range]').forEach(progress)
 $$('#parameters [data-choice]').forEach(b=>b.onclick=()=>{
  const k=b.parentNode.id
  cfg[k]=['tiers','floors','jumps'].includes(k)?Number(b.dataset.choice):b.dataset.choice
  if(k==='walls'&&cfg.walls==='plaster'&&!cfg.windowSeed)cfg.windowSeed=crypto.getRandomValues(new Uint32Array(1))[0]||1
  if(k==='layout'&&cfg.layout==='inner'&&cfg.shape==='rect'){
   cfg.nx=Math.max(2,cfg.nx);cfg.nz=Math.max(2,cfg.nz)
  }
  fields();schedule()
 })
}
$('#parameters').oninput=e=>{
 const el=e.target
 if(el.id==='qingPreset')return
 cfg[el.id]=el.type==='checkbox'?el.checked:+el.value
 if(el.type==='range'){
  progress(el)
  el.previousElementSibling.querySelector('output').firstChild.nodeValue=el.value+' '
 }
 if(cfg.shape==='rect'&&cfg.layout==='inner'&&Math.min(cfg.nx,cfg.nz)===1){
  cfg.layout='rim'
  $$('#layout button').forEach(b=>{b.classList.toggle('on',b.dataset.choice==='rim');b.setAttribute('aria-pressed',b.dataset.choice==='rim')})
 }
 schedule()
}
function previewPlan(){
 const {posts,bays,cross,outline,wall}=building.frames[0]
 const points=outline(),maxX=Math.max(...points.map(v=>v.x)),maxZ=Math.max(...points.map(v=>v.z))
 const f=Math.min(135/(2*maxX),80/(2*maxZ))
 const xy=p=>[82+p.x*f,53+p.z*f]
 $('#mini').innerHTML=`<polygon points="${points.map(xy).join(' ')}" fill="#efe5d7" stroke="#88786a"/>
 ${wall?`<polygon points="${wall.outline().map(xy).join(' ')}" fill="#fffaf0" stroke="#a63822"/>`: ''}
 ${cross.map(([a,b])=>`<path d="M${xy(a)}L${xy(b)}" fill="none" stroke="#a8937a"/>`).join('')}
 ${posts.map(({p})=>`<circle cx="${xy(p)[0]}" cy="${xy(p)[1]}" r="3.4" fill="#a63822" stroke="#fff"/>`).join('')}
 <text x="172" y="43" font-size="23" font-family="Georgia">${posts.length}</text><text x="172" y="62" font-size="13">柱 · columns</text>
 <text x="172" y="81" fill="#736f65" font-size="12">Ø ${+(fenInCun(cfg.grade)*36).toFixed(2)} 寸 cun</text>`
 const min=Math.min(...building.plans.at(-1).bays.flat().map(([a,b])=>a.distanceTo(b)))
 const warning=$('#mini').nextElementSibling
 if(warning.classList.contains('warning'))warning.remove()
 if(min<3.2*(fenInCun(cfg.grade)/.4))$('#mini').insertAdjacentHTML('afterend','<p class="warning">鋪作可能相撞，請減少間數或縮小用材。<br>Bracket sets may overlap. Reduce bays or use a smaller timber section.</p>')
}
function layerColor(key){
 const {color,map}=materials[key]
 const sample=color.clone()
 if(map)sample.multiply(new T.Color(0xc38953).convertSRGBToLinear())
 return sample.convertLinearToSRGB().getHexString()
}
function labels(){
 if(building.parts)modelTitle()
 else{
 const {w,d,rect}=building.plan
 const names=rect?(cfg.roof==='xie'?['廈兩頭造','Hip & gable']:['四阿殿','Hipped hall']):cfg.shape==='6'?['六角亭','Hexagonal pavilion']:['八角亭','Octagonal pavilion']
 $('h1').innerHTML=names[0]+'<span>'+names[1]+'</span>'
 $('#stats').textContent=(rect?2*w+' × '+2*d+' 尺 chi':2*w+' 尺 chi across flats')+'  ·  '+cfg.floors+' 層 floor'+(cfg.floors>1?'s':'')+'  ·  '+building.frames.reduce((sum,f)=>sum+f.posts.length,0)+' 柱 columns  ·  '+cfg.tiers+' 簷 top tier'+(cfg.tiers>1?'s':'')
 if(study){
  $('h1').innerHTML=building.cut.example?'首層斗栱 · 示意<span>Illustrative pair</span>':'首層斗栱<span>First-floor dougong</span>'
  $('#stats').textContent=building.cut.example?'補間為示意 · Added midspan example':
   (building.sets[1].between?'轉角與補間 · Corner & intercolumn':'轉角與柱頭 · Corner & column head')
 }
 }
 $('#parts').innerHTML='<div class="row"><b>圖層 · Layers</b><button id="show">全選 · Show all</button></div>'+building.levels.map((l,i)=>`<label><input type="checkbox" data-index="${i}" ${l.visible?'checked':''}><b style="background:#${layerColor(l.userData.color)}"></b>${l.name}</label>`).join('')
 $('#show').onclick=()=>{hidden.clear();building.levels.forEach(l=>l.visible=true);labels();separate()}
}
$('#parts').onchange=e=>{
 const l=building.levels[e.target.dataset.index]
 l.visible=e.target.checked
 if(l.visible)hidden.delete(l.name);else hidden.add(l.name)
 if(building.parts)modelTitle()
 separate()
}
const setAmbience=createAmbience()
let garden=null,gardenLoading=false
function updateGarden(){
 $('#sectionView').checked=cfg.sectionView
 const active=!sequenceOpen&&!cfg.sectionView&&!inventoryOpen&&!study&&cfg.landscape&&+$('#gap').value===0&&$('#camera').value!=='Corner'
 setAmbience(active)
 if(garden&&garden.userData.seed!==cfg.treeSeed){
  scene.remove(garden)
  // EZ Tree shares texture maps across generations.
  garden.traverse(m=>{if(m.isMesh){m.geometry.dispose();m.material.dispose()}})
  garden=null
 }
 if(active&&!garden&&!gardenLoading){
  gardenLoading=true
  loadGarden(cfg.treeSeed).then(group=>{
   garden=group
   gardenLoading=false
   positionGarden(garden,building)
   scene.add(garden)
   updateGarden()
   resize()
  }).catch(error=>{
   console.error(error)
   gardenLoading=false
   cfg.landscape=false
   setAmbience(false)
   $('#shuffleTrees').hidden=true
   $('#landscape').checked=false
   $('#gardenStatus').textContent='景觀載入失敗 · Landscape unavailable'
   syncAddress()
  })
 }
 $('#shuffleTrees').hidden=!active||gardenLoading
 const names={Pine:'松樹',Oak:'橡樹',Aspen:'山楊',Ash:'梣樹'}
 const pair=treePair(cfg.treeSeed)
 $('#gardenStatus').textContent=cfg.sectionView&&cfg.landscape?'剖面暫隱景觀 · Landscape hidden in section':!active?'':gardenLoading?'載入樹木中… · Loading trees…':
  pair.map(k=>names[k]).join('、')+' · '+pair.join(' & ')
 if(garden)garden.visible=active
 $('#landscape').checked=cfg.landscape
 renderer.shadowMap.needsUpdate=true
 dirty=true
}
$('#shuffleTrees').onclick=()=>{
 let seed
 do{seed=crypto.getRandomValues(new Uint32Array(1))[0]}while(seed%6===cfg.treeSeed%6)
 cfg.treeSeed=seed
 updateGarden()
 syncAddress()
}
$('#sectionView').onchange=$('#landscape').onchange=e=>{
 cfg[e.target.id]=e.target.checked
 updateGarden()
 resize()
 syncAddress()
}
function refreshFinish(){
 bounce.visible=cfg.finish==='plain'
 finishDesign(building,cfg)
 paintControls(building,cfg)
 $('#tones').hidden=cfg.finish!=='plain'
 for(const b of $$('#finishes [data-choice]')){
  const active=String(cfg[b.parentNode.id])===b.dataset.choice
  b.classList.toggle('on',active)
  b.setAttribute('aria-pressed',active)
 }
 dirty=true
}
$('#evidenceView').onchange=()=>{endFlight();showEvidence(building,cfg);dirty=true}
$('#finishes').onclick=e=>{
 const b=e.target.closest('button[data-choice]')
 if(!b)return
 endFlight()
 const key=b.parentNode.id
 cfg[key]=key==='paintRule'?Number(b.dataset.choice):b.dataset.choice
 refreshFinish()
 labels()
 syncAddress()
}
function rebuild(keepPrevious=false){
 endFlight()
 job=0
 if(building){
  if(keepPrevious)scene.remove(building.root)
  else disposeModel(building)
 }
 building=buildDesign(cfg,study,sequenceOpen)
 sun.shadow.camera.left=sun.shadow.camera.bottom=-(cfg.model==='qing'&&!compactQing(cfg)?140:55)
 sun.shadow.camera.right=sun.shadow.camera.top=-sun.shadow.camera.left
 sun.shadow.camera.updateProjectionMatrix()
 refreshFinish()
 scene.add(building.root)
 if(garden)positionGarden(garden,building)
 const bounds=new T.Box3(),mat=new T.Matrix4()
 for(const l of building.levels){
  l.visible=!hidden.has(l.name)
  const extent=new T.Box3()
  l.anchors=[]
  for(const mesh of l.children){
   if(!mesh.geometry.boundingBox)mesh.geometry.computeBoundingBox()
   const box=mesh.geometry.boundingBox
   if(mesh.isInstancedMesh){
    for(let j=0;j<mesh.count;j++){
     mesh.getMatrixAt(j,mat)
     const instance=box.clone().applyMatrix4(mat)
     extent.union(instance)
     if(j%Math.ceil(mesh.count/12)===0)l.anchors.push(instance.getCenter(V()))
    }
   }else extent.union(box)
  }
  l.extent=extent;bounds.union(extent)
 }
 topY=bounds.max.y
 span=Math.max(bounds.max.x-bounds.min.x,bounds.max.z-bounds.min.z)
 bottomY=study?Math.max(bounds.min.y,building.cut.top-2.4):0
 center=study||(cfg.model==='qing'&&cfg.returnWing)?bounds.getCenter(V()):V()
 if(study)span=Math.hypot(bounds.max.x-bounds.min.x,bounds.max.z-bounds.min.z)
 if(!building.parts){
 const upper=building.frames.at(-1)
 if($('#sizes')){
  $('#sizes').textContent=building.plans.map(({w,d,rect},i)=>(i+1)+'F '+Number((2*w).toFixed(1))+(rect?' × '+Number((2*d).toFixed(1)):'')).join(' · ')+' 尺 chi · 每側退進 Setback '+building.inset.toFixed(2)+' 尺 chi'
  $('#access').textContent=!cfg.stairs?'無梯 · Stairs off':building.well?'胡梯 · Interior stairs'+(building.well.scale<1?' (縮小 · compact)':'')+(cfg.balcony&&cfg.walls!=='open'?' · 廊門 Balcony doors':''):'空間不足，請加寬或減柱。 No clear stairwell. Widen the plan or use perimeter columns.'
 }
 if($('#windowCount')){
  const count=building.windows.flat().filter(Boolean).length
  const extra=building.windows[0].length%2?1:2
  $('#windowCount').textContent=cfg.floors>1&&!cfg.balcony?count+' 底層窗 on 1F · '+(count+extra)+' 上層窗 per upper floor':count+' 窗／層 · windows per floor'
 }
 $('#reach').textContent=building.projection.toFixed(2)+' 尺至檐方 to beam + '+cfg.eaves+' 尺出檐 beyond = '+building.offset.toFixed(2)+' 尺柱至簷 · chi to eave'
 if($('#rise'))$('#rise').textContent='舉高 · Ridge rise '+(2*((cfg.roof==='xie'?upper.d:Math.min(upper.w,upper.d))+building.projection)/3).toFixed(2)+' 尺 chi'
 previewPlan()
 }
 labels();separate()
 syncAddress()
}
function schedule(){
 if(job)cancelAnimationFrame(job)
 job=requestAnimationFrame(()=>rebuild())
}
const notes={
 搭頭木:['承接下層支柱，托住普拍方。','Ties transfer the platform bearing to the supports below.'],
 普拍方:['通長方木承托平坐櫨枓。','The continuous cap carries the platform blocks.'],
 柱腳方:['纏柱造用廣三材、厚二材的木方，頂面開卯。','The wrapped sill is 45 by 30 modular fen with mortises on top. Interior seats are schematic.'],
 平坐壁版:['示意以木版遮蔽平坐鋪作後方。','Fitted boards screen the space behind the platform brackets in this reconstruction.'],
 平坐泥壁:['示意在平坐鋪作後方設泥面隔壁。','A plastered screen closes the space behind the platform brackets in this reconstruction.'],
 平坐鋪作:['叉柱造每角一櫨枓，纏柱造每角三櫨枓。','One block per forked corner or three per wrapped corner carry the platform framing.'],
 鋪版方:['一材的方木承托樓板。','One-module joists support the floorboards.'],
 叉柱造:['柱根開叉，跨在櫨枓上的交叉木件兩側。','The split foot straddles the crossing timbers on the base block.'],
 纏柱造:['柱腳榫插入內側柱腳方的卯口。','Post tenons engage the mortised sill inside the outer blocks.'],
 臺基:['抬高地面，承托柱腳。','The raised base carries the column feet.'],
 樓板:['樓板承托上層，留洞通梯。','The deck carries the next floor and allows for a stair opening.'],
 胡梯:['兩段樓梯經平臺折返，連接上下層。','Two flights turn at a landing and pass through the deck opening.'],
 腰椽:['椽自檐方斜向上層柱列。','Rafters slope inward toward the upper column line.'],
 纏腰:['兩層之間環繞屋身的斜簷。','A tiled skirt wraps the building between floors.'],
 承座:['短柱和橫木承托上層樓板。','Short posts and ties support the upper deck.'],
 鉤闌:['沿外緣設欄，圍護平臺。','Rails enclose the outer walkway.'],
 欞窗:['正面窗額與門額齊平，後壁高處設睒電窗。','Front windows align with the door head. Curved bars light the rear wall from above.'],
 牆壁:['牆面留出窗洞，左右成對。','The wall surrounds mirrored window openings.'],
 窗牖與壁:['柱間設檻牆與格扇，透光通風。','Lattice screens admit light and air above a low wall.'],
 門扇:['兩扇版門繞兩側門軸開合。','Paired plank doors pivot at the jambs.'],
 廊柱:['牆外另立一周柱，承托出簷。','An outer ring of columns supports the roof beyond the walls.'],
 柱:['柱身將上部荷載傳至柱腳。','Posts carry loads down to their bases.'],
 闌額:['橫跨柱間，連接柱頭。','Horizontal beams tie the column heads together.'],
 斗栱:['枓承栱或昂，逐跳向外托簷。','Blocks carry horizontal or inclined arms that project toward the eaves.'],
 轉角鋪作:['角柱用大櫨枓，角栱斜出承托兩面簷方。','A larger base and diagonal arms support the meeting eaves beams.'],
 內圈額上泥壁:['廊內闌額與梁底之間的泥面封閉層，為示意復原。','A plastered closure between the inner lintels and the beams above the gallery wall. Its form is inferred.'],
 內圈額上壁版:['廊內闌額與梁底之間的木版封閉層，為示意復原。','Timber boards close the gap above the inner lintels up to the beams. Their layout is inferred.'],
 栱眼壁:['闌額以上、鋪作之間施粗泥與細泥。','Coarse and fine earthen plaster close the gaps above the lintel.'],
 栱眼壁版:['兩栱間嵌木版，封閉栱眼。','Timber panels fit between neighboring bracket sets.'],
 梁栿:['梁栿橫跨柱列，與柱頭方相交。','Transverse beams span the hall and meet the wall plates.'],
 橑檐方:['令栱上的散枓承托橑檐方，方上架椽。','Blocks on the crowning arms carry the eaves beam beneath the rafters.'],
 椽架:['檁托住椽，椽向外伸至簷口。','Purlins support rafters that extend to the eaves.'],
 屋面:['瓦壟順坡排列，引水至簷口。','Tile courses drain rain toward the eaves.'],
 腰簷:['短柱撐起上層屋簷。','Short posts raise the next tier of eaves.'],
 山花:['歇山頂兩端的直立三角面。','Vertical gables close the ends above the sloping skirt.']
}
let focused=null,stackHeight=0
const guide=$('#guide'),cards=$('#cards')
function layerCenter(l){return l.extent.getCenter(V()).add(l.position)}
function inspect(l){
 focused=l
 spin(false)
 for(const level of building.levels)for(const mesh of level.children)mesh.layers.set(!l||level===l?0:1)
 for(const btn of cards.children){
  const active=building.levels[btn.value]===l
  btn.classList.toggle('on',active);btn.setAttribute('aria-pressed',active)
 }
 const target=l?layerCenter(l):center
 camera.position.add(target.clone().sub(orbit.target))
 orbit.target.copy(target)
 camera.position.sub(orbit.target).setLength(fitDistance).add(orbit.target)
 camera.zoom=1
 renderer.shadowMap.needsUpdate=true
 resize()
}
$('#allLayers').onclick=()=>inspect(null)
function guideList(){
 guide.hidden=+$('#gap').value!==100
 cards.replaceChildren()
 $('#lines').replaceChildren()
 if(guide.hidden)return
 building.levels.forEach((l,i)=>{
  if(!l.visible)return
  const key=l.name.replace(/^\dF · /,'').split(' · ')[0]
  const [zh,en]=l.userData.note||(key==='樓板'&&!building.well?['整面樓板承托上層。','The continuous deck carries the floor above.']:notes[key])
  const btn=document.createElement('button')
  btn.value=i
  btn.innerHTML='<b>'+l.name+'</b><small lang="zh-Hant">'+zh+'</small><small>'+en+'</small>'
  btn.onclick=()=>inspect(focused===l?null:l)
  cards.prepend(btn)
 })
 cards.scrollTop=0
}
function connectors(){
 if(guide.hidden)return
 const bounds=canvas.getBoundingClientRect(),clip=cards.getBoundingClientRect()
 let svg=''
 for(const btn of cards.children){
  const l=building.levels[btn.value],box=btn.getBoundingClientRect(),cy=box.top+box.height/2
  if(cy<clip.top||cy>clip.bottom||focused&&focused!==l)continue
  // Follow a real component on the viewer's right as the model rotates.
  let p=layerCenter(l).project(camera)
  for(const a of l.anchors){
   const q=a.clone().add(l.position).project(camera)
   if(q.x>p.x)p=q
  }
  const x=(1+p.x)*bounds.width/2,y=(1-p.y)*bounds.height/2
  const color=focused?'#af3820':'#856144'
  svg+='<path stroke="'+color+'" opacity=".65" d="M'+x+' '+y+' L'+(box.left-bounds.left)+' '+(cy-bounds.top)+'"/><circle fill="'+color+'" stroke="white" r="3" cx="'+x+'" cy="'+y+'"/>'
 }
 $('#lines').innerHTML=svg
}
cards.onscroll=connectors
function separate(){
 progress($('#gap'))
 updateGarden()
 const gap=+$('#gap').value
 $('output[for=gap]').textContent=gap+'%'
 let y=0,prev=0
 building.levels.forEach((l,i)=>{
  if(i){
   const overlap=prev-l.extent.min.y
   const spacing=study?Math.max(.65,overlap+.35):Math.max(l.name.startsWith('屋')?6.8:3.6,overlap+2)
   y+=spacing*gap/100
  }
  prev=l.extent.max.y
  l.position.y=y
 })
 stackHeight=topY+y-bottomY
 center.y=bottomY+stackHeight/2
 sun.position.y=78+stackHeight/2;sun.target.position.y=stackHeight/2
 const reset=focused||gap===100||!guide.hidden
 guideList()
 if(!study&&gap&&$('#camera').value==='Corner')$('#fit').click()
 if(reset)inspect(null)
 else if(!study&&$('#camera').value==='Corner')fit()
 else{
  camera.position.add(center.clone().sub(orbit.target))
  orbit.target.copy(center)
  renderer.shadowMap.needsUpdate=true
  resize()
 }
}
function switchProjection(){
 const next=$('#projection').value==='ortho'?ortho:perspective
 if(next===camera)return
 const mag=camera.zoom*fitDistance/camera.position.distanceTo(orbit.target)
 next.position.copy(camera.position).sub(orbit.target).setLength(fitDistance).add(orbit.target)
 next.quaternion.copy(camera.quaternion)
 next.zoom=mag
 camera=orbit.object=next
 resize();orbit.update()
}
$('#projection').onchange=()=>{
 cfg.viewMode=$('#projection').value
 switchProjection()
 syncAddress()
}
function resize(){
 const w=canvas.clientWidth,h=canvas.clientHeight
 if(!w||!h||!building)return
 renderer.setSize(w,h,false)
 const reserve=guide.hidden?0:guide.offsetWidth+w*.04
 const size=focused?.extent.getSize(V())
 const width=size?Math.hypot(size.x,size.z):garden?.visible?Math.max(span,2*garden.children[1].position.x+10):span
 const height=size?size.y:stackHeight,aspect=(w-reserve)/h,plan=$('#camera').value==='Plan'
 const scale=Math.max((plan?width*1.25:height+width*.275)*(h<500?1.46:1.29),width*(size?1.12:1.4)/aspect)
 const ratio=camera.position.distanceTo(orbit.target)/fitDistance||1
 fitDistance=camera.isPerspectiveCamera?scale/(2*Math.tan(camera.fov*Math.PI/360))+(plan?height/2:0):Math.max(260,scale)
 camera.position.sub(orbit.target).setLength(fitDistance*ratio).add(orbit.target)
 orbit.minDistance=fitDistance/15;orbit.maxDistance=fitDistance*3
 if(camera.isOrthographicCamera){
  camera.left=-scale*w/h/2;camera.right=-camera.left
  camera.top=scale*.5;camera.bottom=-camera.top
 }
 camera.setViewOffset(w,h,reserve/2,h*.022,w,h)
 camera.updateProjectionMatrix()
 dirty=true
}
function spin(v){
 orbit.autoRotate=v
 $('#spin').classList.toggle('on',v)
 $('#spin').innerHTML=icon(v?'pause':'play')+(v?'暫停 · Pause':'旋轉 · Turntable')
}
function updateCornerButton(){
 const corner=!study&&$('#camera').value==='Corner'
 if(!$('#cornerView')){$('section').classList.remove('detail');return}
 $('#cornerView').textContent=corner?'← 返回全樓 · Back to building':'轉角鋪作 · Inspect corner ↗'
 $('#cornerView').classList.toggle('on',corner)
 $('section').classList.toggle('detail',corner)
}
function fit(){
 if(focused)inspect(null)
 spin(false)
 updateGarden()
 const corner=!study&&$('#camera').value==='Corner'
 updateCornerButton()
 if(corner&&+$('#gap').value){
  $('#gap').value=0;separate();return
 }
 const view={hall:[.49,.09,1],shoin:[.6,.26,1],minka:[1.32,.29,1],wayo:[.58,.12,1],nagare:[1.24,.32,1]}
 const dir=[(cfg.model==='qing'&&!compactQing(cfg)?view.hall:view[cfg.model])|| (study?[.63,-.24,1]:[.76,.32,1]),[0,0,1],[1,0,0],[0,1,.000001],[.67,-.52,1]][$('#camera').selectedIndex]
 orbit.target.copy(center)
 if(corner){
  const layer=building.levels.findLast(l=>l.name.includes('轉角鋪作'))
  orbit.target.copy(building.frames.at(-1).outline(building.projection*.55)[0])
  orbit.target.y=layerCenter(layer).y
 }
 camera.position.copy(V(...dir).setLength(fitDistance)).add(orbit.target)
 camera.zoom=1;orbit.update();resize()
 if(corner){
  const viewHeight=camera.isPerspectiveCamera?2*fitDistance*Math.tan(camera.fov*Math.PI/360):2*camera.top
  camera.zoom=Math.min(15,viewHeight*Math.min(1,canvas.clientWidth/canvas.clientHeight)/(9+building.projection*1.8))
  camera.updateProjectionMatrix()
 }
}
$('#camera').onchange=()=>{
 if(study&&$('#camera').value==='Corner')toggleStudy(false,'Corner')
 else fit()
}
$('#exitCorner').onclick=()=>$('#fit').click()
$('#fit').onclick=()=>{
 if(sequenceOpen)return frameStep()
 if(inventoryOpen&&selectedPart)return selectPart(null)
 $('#camera').selectedIndex=0;fit()
}
$('#bill').onclick=()=>toggleBill(true)
$('#sequence').onclick=()=>toggleSequence(true)
$('#closeSequence').onclick=()=>toggleSequence(false)
$('#stepPrev').onclick=()=>showStep(stepIndex-1)
$('#stepNext').onclick=()=>showStep(stepIndex+1)
$('#closeBill').onclick=()=>toggleBill(false)
$('#showBuilding').onclick=()=>selectPart(null)
$('#findPart').oninput=renderBill
// Finish a pending transition before a new interaction changes the model.
for(const event of ['pointerdown','wheel','input','click','keydown']){
 document.addEventListener(event,e=>{
  if(flight&&!e.target.closest('#findPart'))endFlight()
 },true)
}
$('#spin').onclick=()=>spin(!orbit.autoRotate)
$('#gap').oninput=separate
$('#expand').onclick=()=>$('section').classList.toggle('full')
$('#restore').onclick=()=>{
 if(cfg.model!=='song')return applyDesign(initialDesign(cfg.model))
 if(study)toggleStudy(false)
 studyHidden.clear()
 $('#projection').value=defaults.viewMode;switchProjection()
 Object.assign(cfg,defaults);hidden.clear();$('#gap').value=0
 fields();rebuild();$('#fit').click();$('aside').scrollTop=0
}
$('#layers').onclick=()=>{$('#parts').hidden=!$('#parts').hidden;$('#layers').classList.toggle('on',!$('#parts').hidden)}
document.addEventListener('pointerdown',e=>{if(!$('#parts').hidden&&!e.target.closest('#parts,#layers'))$('#layers').click()})
document.onkeydown=e=>{
 if(sequenceOpen&&!$('dialog').open){
  if(e.key==='Escape')return toggleSequence(false)
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
   e.preventDefault()
   showStep(stepIndex+(e.key==='ArrowRight'?1:-1))
  }
  return
 }
 if(e.key!=='Escape'||$('dialog').open)return
 if(inventoryOpen)return toggleBill(false)
 if(!$('#parts').hidden)return $('#layers').click()
 if(focused)return inspect(null)
 if($('#camera').value==='Corner')return $('#fit').click()
 if(study&&!$('section').classList.contains('full'))return toggleStudy(false)
 $('section').classList.remove('full')
}
orbit.addEventListener('change',()=>dirty=true)
orbit.addEventListener('start',()=>spin(false))
function animate(now){
 requestAnimationFrame(animate)
 if(flight)advanceFlight(now??performance.now())
 else orbit.update()
 if(dirty){
  grid.visible=!flight&&!selectedPart&&!study&&!garden?.visible&&camera.position.y>0
  fitDepth(camera,orbit.target,building.levels,focused,garden,groundBox)
  if(flight){
   // During a cutaway dissolve the outgoing hall extends past the new bounds.
   camera.near=Math.min(camera.near,.08*camera.position.distanceTo(orbit.target))
   camera.far+=500
   camera.updateProjectionMatrix()
  }
  if(sequenceOpen){
   grid.visible=false
   building.drawing??=sectionDrawing(building,true)
   building.drawing.renderStep(renderer,scene,camera,steps[stepIndex].meshes)
   stepMarkers()
  }else if(((cfg.sectionView&&!inventoryOpen)||cfg.finish==='technical')&&!flight){
   const wasVisible=floor.visible
   floor.visible=grid.visible=false
   building.drawing??=sectionDrawing(building)
   try{
    if(cfg.sectionView&&!inventoryOpen)building.drawing.render(renderer,scene,camera,cfg.finish==='technical')
    else building.drawing.renderStep(renderer,scene,camera)
   }
   finally{floor.visible=wasVisible}
  }else renderer.render(scene,camera)
  dimensionOverlay();connectors();dirty=false
 }
}
new ResizeObserver(()=>{endFlight();resize();if(sequenceOpen)frameStep()}).observe(canvas)
setupModels();fields()
viewerStartup('build','組裝構件 · Assembling model')
if(cfg.model==='song'&&new URLSearchParams(location.search).get('study')==='dougong')toggleStudy(true)
else{rebuild();fit()}
viewerStartup('render','繪製模型 · Rendering model')
animate()
performance.mark('studio:submitted')
// Give the browser a paint opportunity before removing the loading bar.
requestAnimationFrame(()=>requestAnimationFrame(()=>viewerStartup('ready')))
function show(title,content){$('dialog h2').textContent=title;$('#body').innerHTML=content;$('dialog').showModal();$('dialog').scrollTop=0}
$('#close').onclick=()=>$('dialog').close()
function unitGuide(c){
 const {grade}=c
 const song=c.model==='song',pavilion=!song&&compactQing(c)
 const moduleSize=song||c.frameRule||(pavilion&&!c.brackets)?null:pavilion?+pavilionUnit(c).toFixed(7):c.doukou/10
 const fen=fenInCun(grade)
 const row=(en,zh,chi)=>{
  const [,metric,imperial]=dimensions(chi)
  return `<tr><th scope="row"><span lang="en">${en}</span><br><span lang="zh-Hant">${zh}</span></th><td>${metric}</td><td>${imperial}</td></tr>`
 }
 return `<h3 lang="en">Traditional units · <span lang="zh-Hant">傳統尺度</span></h3>
<p lang="en">The studio uses an illustrative scale of 30 cm per chi (Chinese foot). A span of 10 chi is 3 m, or about 9.84 ft. One chi contains 10 cun (Chinese inches). Each cun divides into 10 ordinary fen.</p>
<p lang="zh-Hant">本模型以一尺約合 30 公分作示意換算。十尺合 3 公尺，約為 9.84 英尺。一尺為十寸，一寸為十分。</p>
<table class="units">
<thead><tr><th lang="en">Unit<br><span lang="zh-Hant">單位</span></th><th lang="en">Metric<br><span lang="zh-Hant">公制</span></th><th lang="en">Inches<br><span lang="zh-Hant">英寸</span></th></tr></thead>
<tbody>
${row('Chi','尺',1)}
${row('Cun','寸',.1)}
${row('Ordinary fen','分（長度）',.01)}
${song?row('Modular fen','材分',fen/10):moduleSize?row('Doukou','斗口',moduleSize):''}
</tbody></table>
${song?`
<p lang="en">For timber, <a href="https://zh.wikisource.org/wiki/營造法式/第四卷" target="_blank">Volume 4</a> uses a different fen. A standard timber section measures 15 modular fen by 10. At your selected grade (${grade}), one modular fen equals ${fen} cun. Changing the grade changes the timber sizes.</p>
<p lang="zh-Hant">《營造法式》卷四以材分定構件尺寸。每材廣十五分，厚十分。按目前所選的第${'一二三四五六七八'[grade-1]}等材，一材分合 ${fen} 寸。更改材等，構件尺寸也會隨之改變。</p>`:moduleSize?`
<p lang="en">One doukou, the module used to size this bracket set, measures ${+(moduleSize*10).toFixed(6)} cun. ${pavilion?'The pavilion derives it from the span and plan geometry.':'Adjust the module to resize the brackets and column grid.'}</p>
<p lang="zh-Hant">本組斗科以斗口定尺寸，一斗口合 ${+(moduleSize*10).toFixed(6)} 寸。${pavilion?'亭子的斗口依面闊與平面形狀推算。':'調整斗口可改變斗科與柱網尺寸。'}</p>`:''}`
}
function aboutSources(){
 const ref=id=>{
  const {name,url}=qingSource(id)
  return `<a target="_blank" rel="noopener" href="${url}">${name}</a>`
 }
 const song=n=>`<a target="_blank" rel="noopener" href="https://zh.wikisource.org/wiki/營造法式/第${n}卷">卷${n}</a>`
 return `<h3>Sources and references · 文獻與參考</h3>
<p><strong>Song · 北宋</strong>　李誡《營造法式》 (1103)</p>
<ul>
<li>Timber framing · 大木作　${song('四')} · ${song('五')}</li>
<li>Windows and doors · 小木作　${song('六')} · ${song('七')}</li>
<li>Plaster and paint · 泥作與彩畫作　${song('十三')} · ${song('十四')}</li>
</ul>
<p><strong>Qing · 清</strong>　工部《工程做法》 (1734) · ${ref('index')}</p>
<details><summary>Chapters and related works · 卷目與相關資料</summary>
${[['Halls and gates · 殿宇與門','hall','eight','gate','corner'],['Pavilions · 亭','square','round','museum'],['Minor works · 小式','four','five','six','seven'],['Brackets · 斗科','bay','post','joint'],['Walls and finishes · 牆體與彩畫','wall','paint','court','courtPaint']].map(([label,...ids])=>`<p><strong>${label}</strong><br>${ids.map(ref).join(' · ')}</p>`).join('')}
</details>`
}
function qingModelNotes(c){
 return `<p lang="en">The model adapts worked examples from volumes 1, 8 and 21–29. You can combine grids, roofs and enclosures beyond those examples. Measurements show the outer dimensions of the modeled pieces, including any projecting ends.</p>
<p lang="zh-Hant">模型取材自卷一、卷八及卷二十一至二十九。柱網、屋頂與圍護可自由搭配，部分組合超出原書所載。標註尺寸取構件外廓，包含伸出部分。</p>
${qingBasis(c)?`<p>${qingBasis(c)}</p>`:''}
<details><summary>Frame and assembly · 構架與安裝</summary>
<p lang="en">Follow a column up to the bracket set. The assembly guide separates arms and blocks into smaller steps so you can see their bearing surfaces. Volume 29 groups the work into courses. Joint profiles and the animation sequence include reconstructions.</p>
<p lang="zh-Hant">沿柱向上可見斗科。卷二十九按層記述安裝，組裝指南再將各層的栱、斗分步顯示，方便觀察承托面。榫卯形狀與動畫順序部分為推定。</p>
</details>
<details><summary>Paint · 彩畫</summary>
<p lang="en">Volume 59 lists materials for bracket sets by size. The gilded and ink schemes draw on those schedules and the court manual’s beam decoration. Motif placement and screen colours are interpretations.</p>
<p lang="zh-Hant">卷五十九按斗科尺寸列出彩畫用料。金琢墨與煙琢墨配色參考這些用料及《內庭工程做法》的梁枋彩畫。紋樣位置與螢幕色值為推定。</p>
</details>`
}
function songModelNotes(){
 return `<details><summary>Focus on dougong · <span lang="zh-Hant">聚焦斗栱</span></summary>
<p lang="en">Study the first-floor corner and its neighboring bracket set. Separate the courses to see how the arms, blocks and beams meet. Where a plan has only corner sets, this view adds an illustrative midspan set. The beams are cut short for viewing. Zoom out to see the whole post.</p>
<p lang="zh-Hant">聚焦首層角柱及相鄰兩組鋪作。拖曳拆解滑桿，逐層查看枓、栱、昂及橫材。若原佈局僅有轉角鋪作，則在跨中增設一組示意鋪作。梁端為便於觀察而截短，縮小視圖即可看到整根柱。</p>
</details>
<details><summary>Proportions from the atlas · <span lang="zh-Hant">構件比例</span></summary>
<p lang="en">Grade sets the size of a modular fen. Each <a href="${atlas}#hall-post" target="_blank">Hall column</a> is 36 fen across. Ground-floor columns use a <a href="${atlas}#base" target="_blank">Foot pad</a>. See also the <a href="${atlas}#dougong" target="_blank">Bracket core</a>. These use the atlas STL meshes. Column length follows your height setting.</p>
<p lang="zh-Hant">材等決定每一材分的長度。殿閣柱徑為三十六材分，柱長依所設柱高調整。底層柱下設櫍。柱、柱下櫍與斗栱均採用圖錄中的 STL 模型。</p>
</details>
<details><summary>From bracket to roof · <span lang="zh-Hant">從鋪作到屋頂</span></summary>
<p lang="en"><a href="https://zh.wikisource.org/wiki/營造法式/第四卷#:~:text=自四鋪作至八鋪作" target="_blank">Volume 4 · Bracket sequence</a> places the transverse arm (令栱) beneath the <a href="${atlas}#eave" target="_blank">Eaves beam</a>. Here each jump adds 30 modular fen, the stated upper limit. Corner sets use the <a href="${atlas}#lu-corner" target="_blank">角柱櫨枓 · 36-fen corner block</a> and extend diagonally. Extra sets fit between columns where spacing permits.</p>
<p lang="zh-Hant">卷四〈總鋪作次序〉記令栱承托橑檐方。模型每跳出三十材分，取書中所列上限。轉角鋪作以三十六材分見方的角柱櫨枓承托，沿對角線出跳。柱間空間足夠時加設補間鋪作。</p>
<p lang="en"><a href="https://zh.wikisource.org/wiki/營造法式/第五卷#:~:text=造檐之製" target="_blank">Volume 5 · Eaves</a> measures overhang from the beam center. The default 3.5 chi corresponds to a 3-cun rafter. Other extensions are exploratory. The eave here omits additional fly rafters.</p>
<p lang="zh-Hant">卷五〈造檐之製〉自橑檐方中心量出檐。預設出檐三尺五寸，對應三寸椽。其他出檐尺寸供試驗，檐口省略飛椽。</p>
<p lang="en"><a href="https://zh.wikisource.org/wiki/營造法式/第四卷#飛昂" target="_blank">Volume 4 · Cantilevers</a> describes the descending <a href="${atlas}#xia" target="_blank">Descending arm</a> and pointed <a href="${atlas}#pizhu" target="_blank">Bamboo-cut arm</a>. Select either to see one angled arm for one jump, a rounded arm followed by an angled arm for two, or a rounded arm followed by two angled arms for three. The huagong option repeats horizontal arms for comparison. The atlas study uses a 25° incline. Tail lengths, flat bearing seats and diagonal extensions are schematic. The extra arm (由昂) and exact joinery remain unmodeled.</p>
<p lang="zh-Hant">卷四〈飛昂〉記下昂及尖頭的批竹昂。選用其中一種時，一跳出一昂，兩跳先出一栱再出一昂，三跳則先出一栱再出兩昂。另可選華栱，逐跳平出以供比較。圖錄取斜度 25°，昂尾長度、承托平面及轉角斜出均為示意，未製作由昂及細部榫卯。</p>
<p lang="en"><a href="https://zh.wikisource.org/wiki/營造法式/第十三卷#:~:text=若栱眼壁" target="_blank">Volume 13 · Plaster</a> specifies coarse and fine plaster coats. <a href="https://zh.wikisource.org/wiki/營造法式/第七卷#:~:text=造栱眼壁版" target="_blank">Volume 7 · Infill boards</a> describes fitted boards. Both surfaces are schematic. Open exposes the frame.</p>
<p lang="zh-Hant">卷十三〈泥作〉載粗泥與細泥分層抹面，卷七〈栱眼壁版〉載木版嵌裝法。兩種表面均為示意，選「敞開」可查看木架。</p>
<p lang="en"><a href="https://zh.wikisource.org/wiki/營造法式/第五卷#闌額" target="_blank">Volume 5 · Lintels</a> describes lintels mortised into posts. Volume 7 describes boards fitted into grooves. The gallery’s inner wall closure and its placement after framing in this guide are interpretive choices.</p>
<p lang="zh-Hant">卷五記闌額入柱，卷七記壁版入槽。廊內額上封閉方式及先立架、後封壁的演示次序為模型推定。</p>
<p lang="en"><a href="https://www.youtube.com/watch?v=aD90WXdgFxU&amp;t=250s" target="_blank">Assembly demonstration · 4:10</a> shows a horizontal member resting on paired blocks.</p>
<p lang="zh-Hant">組裝示範影片在 4 分 10 秒處展示橫材如何架在一對枓上。</p>
</details>
<details><summary>Floors and enclosure · <span lang="zh-Hant">樓層與圍護</span></summary>
<p lang="en">Volume 4 calls for boards (雁翅版) around the platform edge. It leaves the enclosure behind the brackets unspecified. Bracket infill adapts the timber and plaster treatments above to this space. Choose Open to inspect the post feet.</p>
<p lang="zh-Hant">卷四記「四周安雁翅版」，未明言平坐鋪作間須全部封閉。模型借用卷七、卷十三的栱眼壁做法，在鋪作後方設木版或泥面隔壁。選「敞開」可查看柱腳。</p>
<p lang="en"><a href="https://zh.wikisource.org/wiki/營造法式/第四卷#平坐" target="_blank">Volume 4 · Platforms</a> specifies one or two fewer outward bracket steps for the platform than for the building above. The model uses one platform step for two or three eaves steps, and a flush frame for one. The setback is a design choice measured as a percentage of half the shorter ground-floor span on each side, capped for clearance. Balconies enable upper doors. <a href="https://zh.wikisource.org/wiki/營造法式/第五卷#:~:text=纏腰" target="_blank">Volume 5 · Roof rise</a> gives a half-run rise for intermediate eaves (纏腰), applied to the intermediate roofs separately from the top tiers.</p>
<p lang="zh-Hant">卷四〈平坐〉規定平坐比上層鋪作少出一至兩跳。模型在檐下出兩至三跳時，平坐出一跳，檐下僅一跳時則不出跳。每側退進按底層短邊一半的百分比計算，並預留淨距。設陽臺後，上層可開門。卷五〈舉折〉所載纏腰舉高為水平進深的一半，模型將腰檐與頂層屋頂分開計算。</p>
<p lang="en"><a href="https://zh.wikisource.org/wiki/營造法式/第七卷#:~:text=凡胡梯" target="_blank">Volume 7 · Stairs</a> describes stairs in towers and two or three flights for tall ascents. The stair study uses two flights and adapts tread count and width to fit. Where no shaft fits, the stair is omitted. Interior partitions, connections and headroom remain unverified. The paired <a href="${atlas}#leaf" target="_blank">Door leaves</a> and <a href="${atlas}#lattice-double" target="_blank">Lattice screens</a> use scaled atlas meshes. Using lattice leaves as windows over a sill and the solid wall treatment are design choices.</p>
<p lang="zh-Hant">卷七〈胡梯〉記樓閣設梯，高者分兩至三段。模型採兩段式，依空間調整踏步數與梯寬，無處設梯時省略。室內隔間、接合與淨高尚未驗證。雙扇版門和格子門採用縮放後的圖錄模型。檻上以格扇作窗及實牆做法均為設計選擇。</p>
<p lang="en"><a href="https://zh.wikisource.org/wiki/營造法式/第六卷#:~:text=凡安窗" target="_blank">Volume 6 · Windows</a> gives <a href="${atlas}#triangle" target="_blank">Split bars</a> a sill 3–4 chi above the floor and aligns window and door heads. Short openings and sides use <a href="${atlas}#slat" target="_blank">Flat bars</a>. High rear openings use <a href="${atlas}#curve" target="_blank">Curved bars</a>. Mirrored bay selection, widths, vertical repetition and fitted bar spacing are viewer choices. Shuffle changes the pattern stored in the address.</p>
<p lang="zh-Hant">卷六〈窗〉載破子欞窗下檻離地三至四尺，窗頂與門頂齊平。較矮的洞口與側面用版欞窗，後方高窗用睒電窗。開間對稱配置、窗寬、豎向重複及欞條間距由模型設定。隨機更換後，網址會記錄新配置。</p>
<p lang="en">Upper posts use timber joints. A forked corner (叉柱造) rests on one block. A wrapped corner (纏柱造) has three blocks outside a mortised <a href="${atlas}#foot" target="_blank">post-foot sill (柱腳方)</a> measuring 45 × 30 modular fen. The fork and tenon cuts, spacing, interior seats and polygon corners are interpretations. The platform arms simplify the recommended double-arm arrangement. Use Separate to inspect the hidden feet.</p>
<p lang="zh-Hant">上層柱腳依<a href="https://zh.wikisource.org/wiki/營造法式/第四卷#平坐" target="_blank">卷四 · 平坐</a>分為叉柱造及纏柱造。叉柱造每角一櫨枓，纏柱造每角三櫨枓，內側柱腳方廣三材、厚二材，上開柱腳卯。開叉及榫卯深度、附角枓間距、內柱承座與多角形轉角均為示意。平坐鋪作簡化了原書所述的重栱做法。拖曳拆解滑桿可查看柱腳。</p>
</details>
<details><summary>Roof form · <span lang="zh-Hant">屋頂形式</span></summary>
<p lang="en">The <a href="https://zh.wikisource.org/wiki/營造法式/第五卷#陽馬" target="_blank">Song text</a> calls the hip-and-gable form 廈兩頭造 or 九脊殿. The upper end is vertical above a sloping skirt. The gable setback and decoration here are illustrative.</p>
<p lang="zh-Hant">卷五〈陽馬〉稱歇山頂為廈兩頭造或九脊殿。山面上部直立，下部為斜坡。模型的收山與裝飾均為示意。</p>
</details>
<details><summary>Landscape · <span lang="zh-Hant">景觀</span></summary>
<p lang="en">Trees are generated by <a href="https://github.com/dgreenheck/ez-tree" target="_blank">EZ Tree</a>. Shuffle trees to mix pine, oak, aspen and ash. The URL saves the tree seed. Trees are hidden in corner and separated views and excluded from GLB exports.</p>
<p lang="zh-Hant">樹木由 EZ Tree 即時生成，可隨機搭配松、橡、山楊與梣樹。網址會記錄隨機種子，方便分享。聚焦轉角或拆解時隱藏樹木，匯出 GLB 時也會略去。</p>
</details>
<details><summary>Design choices · <span lang="zh-Hant">設計取捨</span></summary>
<p lang="en">The optional gallery adds an outer bearing line beyond the wall posts. Width and depth still measure between the original column lines. The terrace adds 2.25 chi on each side. The inner polygon follows a 52% radius. Bay counts are per edge. A full rectangular grid needs at least two bays each way.</p>
<p lang="zh-Hant">外廊沿牆外增設柱列，廊深從牆柱中心量至廊柱中心。面闊與進深仍以原柱列為準。臺基每側外擴二尺二寸五分。多角形內圈半徑為外圈的 52%，開間數按每邊計。矩形滿柱網的兩個方向均至少需兩間。</p>
<p lang="en">Roof tiers mean stacked eaves. Each upper ring uses 68% of the previous short radius. Pitch sets rise divided by horizontal run. The single rectangular roof can use the eight-span 舉折 rule with ridge rise equal to one third of the distance between the eaves beams. Its eaves extend the lowest slope. Free curves, corner lift, posts and hip transitions are interpretations. See the <a href="${atlas}#roof-4" target="_blank">Roof profile</a> for the textual rule.</p>
<p lang="zh-Hant">屋頂層數指重檐層數。每層短半徑為下一層的 68%。坡度為舉高與水平距離之比。矩形單檐可採八架椽舉折法，脊高取兩橑檐方間距的三分之一，檐部沿最低一段坡度延伸。自由曲線、起翹、立柱及轉角過渡為模型推定。詳見圖錄〈舉折〉。</p>
<p lang="en">Stonework, lintels, railings, tile courses, purlins, upper supports and ornament are generated illustrations. Bracket orientation at corners is simplified. The separation slider is an inspection aid.</p>
<p lang="zh-Hant">石作、闌額、鉤闌、瓦壟、槫、上層支承及裝飾均為示意。轉角鋪作方向經簡化，拆解滑桿僅供觀察構件。</p>
</details>
<details><summary>Paint · 彩畫</summary>
<p lang="en">For five-colour painting (五彩遍裝), Volume 14 gives border widths for beams and brackets and pairs border colours with background colours. The model fits the borders to each projected face. Flowers, end treatments and screen colours are interpretations.</p>
<p lang="zh-Hant">五彩遍裝依卷十四〈彩畫作〉所載的梁栱緣道寬度與地色配搭繪製。邊框按構件投影面的範圍調整。花紋、端部處理與螢幕色值為推定。</p>
</details>`
}
$('#info').onclick=()=>show('About · 關於',`
<div class="model-notes">
<p lang="en">Pavilion Studio lets you build and take apart traditional Chinese timber buildings. Change the span or roof, then step through the assembly to see how the pieces meet. Open <a href="${atlas}" target="_blank" rel="noopener">Timber Atlas</a> to inspect and measure individual parts.</p>
<p lang="zh-Hant">在「樓閣工坊」裡，您可以搭建與拆解中國傳統木構建築。改變面闊或屋頂，再逐步組裝，看看構件如何銜接。開啟「構件圖錄」可逐件查看與量測。</p>
<h3>Why this project · 緣起</h3>
<p lang="en">How does a change in one bracket affect the roof above it? This project began as a way to learn traditional architecture by turning the measurements in historical manuals into working 3D models.</p>
<p lang="zh-Hant">改變一組斗栱的尺寸，會如何影響上方的屋頂？這個計畫源於對傳統建築的興趣，透過把古籍記載的尺寸轉化為可調整的三維模型，探索構件之間的關係。</p>
${unitGuide(cfg)}
${aboutSources()}
<h3>Model notes · 模型說明</h3>
<strong>${designName(cfg)}</strong>
${cfg.model==='qing'?qingModelNotes(cfg):songModelNotes()}
<h3>Limitations and feedback · 限制與回饋</h3>
<p lang="en">These models are for study. Spans, supports, joints and loads have not been validated for construction. If you spot a historical or modeling error, please share it on <a href="https://github.com/shi-yan/yingzaofashi/discussions" target="_blank" rel="noopener">GitHub Discussions</a>.</p>
<p lang="zh-Hant">模型供學習研究使用。跨度、支承、接合與荷載均未經施工驗證。若發現史實或模型有誤，歡迎到 GitHub 討論區指正。</p>
<h3 lang="en">Credits · <span lang="zh-Hant">著作權</span></h3>
<p lang="en">Original architectural models, drawings and documentation © shi-yan and contributors · <a rel="license" href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank">CC BY-NC-SA 4.0</a></p>
<p lang="zh-Hant">原創建築模型、圖樣與說明 © shi-yan 及貢獻者，採用 CC BY-NC-SA 4.0 授權。</p>
</div>`)
function download(blob,name){
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),15000)
}
$('#manualPDF').onclick=exportManual
$('#importDesign').onclick=loadDesigns
$('#designFile').onchange=async e=>{
 const file=e.target.files[0]
 if(!file)return
 e.target.value=''
 try{
  if(file.size>65536)throw Error()
  applyDesign(validateDesign(JSON.parse(await file.text())))
 }catch{
  show('無法匯入 · Import failed','<p>請選擇有效的參數檔。 · Choose a Pavilion Studio JSON file with valid parameter names, types and ranges.</p>')
 }
}
function validateDesign(data){
  if(!data||Array.isArray(data)||typeof data!=='object'||!Object.keys(data).length)throw Error()
  const next={}
  const params=migrateQing(new URLSearchParams(data))
  if(data.model==='hall')data={...data,model:'qing',...(data.lowerWall===0?{lowerWall:1}:{})}
  readParameters(params,next)
  const allowed=initialDesign(next.model||'song')
  const invalid=Object.keys(data).filter(k=>!Object.hasOwn(allowed,k)||data[k]!==next[k])
  if(invalid.length)throw Error()
  return next
}
function applyDesign(next){
  $('dialog').close()
  endFlight()
  if(sequenceOpen)toggleSequence(false)
  if(inventoryOpen){toggleBill(false);endFlight()}
  if(study){toggleStudy(false);endFlight()}
  if(job)cancelAnimationFrame(job)
  if(focused)inspect(null)
  for(const key of Object.keys(cfg))delete cfg[key]
  Object.assign(cfg,initialDesign(next.model||'song'),next)
  $('#parts').hidden=true;$('#layers').classList.remove('on')
  hidden.clear();studyHidden.clear()
  $('#gap').value=0;$('#camera').value='Oblique'
  $('#projection').value=cfg.viewMode
  switchProjection();fields();rebuild();fit()
}
$('#save').onclick=()=>{
 show('儲存樓閣 · Save design',`
 <form id="saveDesign">
 <img id="savePreview" width="126" height="126" alt="樓閣預覽 · Pavilion preview">
 <div><label for="designName">設計名稱 · Design name</label>
 <input type="text" id="designName" maxlength="80" required pattern=".*\\S.*" value="樓閣 · Pavilion">
 <button class="primary" id="saveLocal">儲存至瀏覽器 · Save locally</button></div>
 </form>
 <small>${storageHint()}</small><div id="saveStatus" role="status"></div>
 <h3>匯出檔案 · Export files</h3>
 <button id="config">下載參數 · Download parameters · JSON</button>
 <button id="pdfExport">搭建手冊 · Building manual · PDF</button>
 <button id="glb">下載模型 · Download 3D model · GLB</button>
 <small>GLB 保留可見圖層與拆解位置 · GLB uses visible layers at their current separation. 1 尺 ≈ 0.30 m.</small>
 <div id="result" role="status"></div>`)
 prepareSave()
 $('#pdfExport').onclick=exportManual
 $('#config').onclick=()=>download(new Blob([JSON.stringify(cfg,null,2)],{type:'application/json'}),'pavilion.json')
 $('#glb').onclick=async()=>{
  const button=$('#glb');button.disabled=true;button.textContent='準備中 · Preparing model…'
  await new Promise(resolve=>setTimeout(resolve,50))
  try{
   const model=new T.Group()
   model.name='Timber Atlas';model.scale.setScalar(.3);model.userData={parameters:{...cfg},separation:+$('#gap').value}
   for(const l of building.levels.filter(l=>l.visible)){
    const part=new T.Group();part.name=l.name;part.position.copy(l.position);model.add(part)
    for(const node of l.children){
     if(!node.isInstancedMesh){const copy=node.clone();copy.material=building.evidence?.get(node)||node.material;part.add(copy);continue}
     const matrix=new T.Matrix4()
     for(let j=0;j<node.count;j++){
      const m=new T.Mesh(node.geometry,building.evidence?.get(node)||node.material)
      m.name=node.name;node.getMatrixAt(j,matrix);m.applyMatrix4(matrix);part.add(m)
     }
    }
   }
   if(!model.children.length)throw Error('請至少選擇一層 · Select at least one layer.')
   const bytes=await new Promise((resolve,reject)=>new T.GLTFExporter().parse(model,resolve,reject,{binary:true}))
   download(new Blob([bytes],{type:'model/gltf-binary'}),'pavilion.glb')
   $('#result').textContent='已完成 · GLB ready.'
  }catch(e){$('#result').textContent=e.message}
  button.disabled=false;button.textContent='下載模型 · Download 3D model · GLB'
 }
}
