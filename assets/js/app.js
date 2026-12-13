const {items,groups,refs,gaps}=catalog
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const icons={
 left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7',down:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
 play:'M7 4v16l12-8z',pause:'M8 5v14M16 5v14',menu:'M3 5h18M3 12h18M3 19h18',
 close:'M5 5l14 14M19 5L5 19',grid:'M3 3h18v18H3zM9 3v18M15 3v18M3 9h18M3 15h18',
 cube:'M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10',
 reset:'M4 4v6h6M4 10a8.4 8.4 0 1 1 .5 6',expand:'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5',
 book:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5Q16 3 12 6v14',
 list:'M8 5h13M8 12h13M8 19h13M3 5h1M3 12h1M3 19h1',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6'}
const icon=k=>`<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" fill="none" stroke-linejoin="round" stroke-linecap="round"><path d="${icons[k]}"/></svg>`
all('[data-i]').forEach(el=>{
 el.insertAdjacentHTML('afterbegin',icon(el.dataset.i))
 if(el.title)el.setAttribute('aria-label',el.title)
})
const T=THREE,scene=new T.Scene(),perspective=new T.PerspectiveCamera(31,1,.05,300)
const ortho=new T.OrthographicCamera(-1,1,1,-1,.05,300)
let camera=perspective
const renderer=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:false})
renderer.setPixelRatio(Math.min(2,devicePixelRatio))
$('#scene').append(renderer.domElement)
const controls=new T.OrbitControls(camera,renderer.domElement)
controls.enableDamping=true
controls.autoRotateSpeed=1.15
controls.minDistance=2
controls.maxDistance=50
controls.enablePan=false
const sun=new T.DirectionalLight(0xfff5e3,Math.PI*.92)
sun.position.set(3,7,4)
scene.add(sun,new T.HemisphereLight(0xfff9ef,0xcab6a6,Math.PI*.57))
const fill=new T.DirectionalLight(0xfffaff,Math.PI*.36)
fill.position.set(-4,3,-5)
scene.add(fill)
const wood=timberTexture()
wood.colorSpace=T.SRGBColorSpace
const mat=new T.MeshLambertMaterial({map:wood,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:1})
const edges=new T.LineBasicMaterial({color:0x62391c,transparent:true,opacity:.56})
const grid=new T.GridHelper(26,44,0x948c7f,0xb0a797)
grid.material.transparent=true
grid.material.opacity=.32
scene.fog=new T.Fog(0xf7f5ee,11,23)
const shadow=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:texture(256,(ctx,n)=>{
 const gradient=ctx.createRadialGradient(128,128,0,128,128,128)
 gradient.addColorStop(0,'#43260c70');gradient.addColorStop(.63,'#56311236');gradient.addColorStop(1,'#56311200')
 ctx.fillStyle=gradient;ctx.fillRect(0,0,n,n)
}),transparent:true,depthWrite:false}))
shadow.material.map.colorSpace=T.SRGBColorSpace
shadow.rotation.x=-Math.PI/2
scene.add(grid,shadow)
const geometries=new Map()
function geometry(item){
 if(geometries.has(item))return geometries.get(item)
 const geo=item.study?item.variant.geo.clone().scale(...item.variant.scale.toArray()):new T.STLLoader().parse(Uint8Array.from(atob(item.data),s=>s.charCodeAt(0)).buffer)
 geo.center()
 if(!item.study)geo.rotateX(-Math.PI/2)
 const scale=5/Math.max(...item.dims)
 geo.scale(scale,scale,scale)
 const pos=geo.attributes.position,norm=geo.attributes.normal,uv=[]
 const upright=item.dims[2]>item.dims[0]*2
 for(let j=0;j<pos.count;j++){
  const x=pos.getX(j),y=pos.getY(j),z=pos.getZ(j)
  uv.push((upright?y:Math.abs(norm.getX(j))>.85?z:x)/6+.5,
   (upright?x+z:Math.abs(norm.getY(j))>.75?z:y)/3+.5)
 }
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geometries.set(item,geo)
 return geo
}
const thumbScene=new T.Scene(), thumbCamera=new T.OrthographicCamera(-3.4,3.4,2.41,-2.41,.1,40)
thumbCamera.position.set(4,4,9);thumbCamera.lookAt(0,0,0)
thumbScene.add(...scene.children.filter(o=>o.isLight).map(o=>o.clone()))
const thumbs=new Map(),thumbRenderer=new T.WebGLRenderer({alpha:true,antialias:true})
thumbRenderer.setSize(165,117)
function thumbnail(item,c){
 if(!thumbs.has(item)){
  const m=new T.Mesh(geometry(item),mat)
  if(item.dims[2]>item.dims[0])m.scale.setScalar(.78)
  thumbScene.add(m)
  const wire=mat.wireframe
  mat.wireframe=false
  thumbRenderer.render(thumbScene,thumbCamera)
  mat.wireframe=wire
  const pic=document.createElement('canvas')
  pic.width=165;pic.height=117
  pic.getContext('2d').drawImage(thumbRenderer.domElement,0,0)
  thumbs.set(item,pic)
  thumbScene.remove(m)
 }
 c.width=165;c.height=117
 c.getContext('2d').drawImage(thumbs.get(item),0,0)
}
let current,mesh,outline,tab=0,open=1
function fit(){
 dirty=true
 const w=$('#stage').clientWidth,h=$('#stage').clientHeight
 renderer.setSize(w,h,false)
 camera.aspect=w/h
 if(camera.isOrthographicCamera){
  const half=camera.position.length()*Math.tan(31*Math.PI/360)
  camera.top=half;camera.bottom=-half;camera.left=-half*w/h;camera.right=-camera.left
 }
 camera.setViewOffset(w,h,0,-h*.045,w,h)
 camera.updateProjectionMatrix()
}
$('#projection').onchange=()=>{
 const next=$('#projection').value==='ortho'?ortho:perspective
 next.position.copy(camera.position);next.quaternion.copy(camera.quaternion)
 next.zoom=camera.zoom
 camera=controls.object=next
 fit();controls.update()
}
function pose(){
 camera.zoom=1
 const size=current.dims.map(d=>d*5/Math.max(...current.dims))
 const radius=Math.hypot(...size)/2
 const tall=size[2]>2 || $('#view').selectedIndex===3 && size[1]>2
 const distance=Math.max(radius/.26/(camera.aspect*.82),radius/.26*(tall?1.6:0.88))*($('#measure').checked?1.19:1)
 camera.position.set(...[[.57,.52,1],[0,0,1],[1,0,0],[0,1,.0001]][$('#view').selectedIndex]).setLength(distance)
 fit()
 controls.maxDistance=distance*3
 controls.update()
 scene.fog.near=distance+1
 scene.fog.far=distance+12
}
new ResizeObserver(()=>{fit();pose()}).observe($('#stage'))
function spin(on){
 controls.autoRotate=on
 $('#spin').classList.toggle('active',on)
 $('#spin').innerHTML=icon(on?'pause':'play')+(on?'暫停 · Pause':'旋轉 · Turntable')
}
$('#spin').onclick=()=>spin(!controls.autoRotate)
$('#view').onchange=()=>{dirty=true;spin(false);pose()}
$('#reset').onclick=()=>{$('#view').selectedIndex=0;spin(false);pose()}
$('#wire').onclick=()=>{mat.wireframe=$('#wire').classList.toggle('active');shadow.visible=!mat.wireframe}
$('#grid').onclick=()=>{grid.visible=!grid.visible;$('#grid').classList.toggle('active',!grid.visible)}
$('#expand').onclick=()=>$('#stage').classList.toggle('full')
controls.addEventListener('start',()=>spin(false))
const ctx=$('#axis').getContext('2d')
function drawAxis(){
 ctx.clearRect(0,0,152,152)
 ctx.font='bold 19px Arial';ctx.textAlign='center';ctx.textBaseline='middle'
 const q=camera.quaternion.clone().invert()
 ;[[1,0,0,'X','#b94d32'],[0,0,-1,'Y','#65815d'],[0,1,0,'Z','#526e90']].forEach(([x,y,z,l,c])=>{
  const v=new T.Vector3(x,y,z).applyQuaternion(q)
  if(v.x*v.x+v.y*v.y<.02)return
  ctx.strokeStyle=ctx.fillStyle=c;ctx.lineWidth=3
  ctx.beginPath();ctx.moveTo(76,76);ctx.lineTo(76+42*v.x,76-42*v.y);ctx.stroke()
  ctx.fillText(l,76+58*v.x,76-58*v.y)
 })
}
let dirty=true
controls.addEventListener('change',()=>dirty=true)
document.addEventListener('click',()=>dirty=true)
function animate(){
 requestAnimationFrame(animate)
 controls.update()
 if(!dirty)return
 dirty=false
 const distance=camera.position.length()
 scene.fog.near=distance+1;scene.fog.far=distance+12
 renderer.render(scene,camera)
 drawAxis()
 drawAtlasDimensions()
}
const vol=g=>g>=18?catalog.chapters[g-18].vol:g<7?'四':'五'
const roman={'四':'IV','五':'V','六':'VI','七':'VII','八':'VIII','九':'IX','十':'X','十一':'XI'}
const library=()=>current.study?studyItems:items.filter(a=>(a.g>=18)===(current.g>=18))
function gotoPart(id){
 $('#search').value=''
 $('nav').scrollTop=0
 choose(items.find(a=>a.id===id))
}
all('#libraries button').forEach((b,i)=>b.onclick=()=>gotoPart(i?'lattice-double':'hua'))
$('#joint').onclick=()=>{
 if(!current.study)return gotoPart('dougong')
 const params=new URLSearchParams(studyBack)
 if(params.has('joint'))for(const k of ['joint','gradeCun','jumpsQ'])params.delete(k)
 else{
  const group=current.variant.group
  params.set('joint',['柱頭科','平身科','角科'].includes(group)?group:compactQing(studyConfig)&&!studyConfig.infillSets?'角科':'平身科')
 }
 openCollection('qing',params)
}
const wiki=g=>'https://zh.wikisource.org/wiki/營造法式/第'+vol(g)+'卷'+(g<18?'#'+groups[g][0]:'')
const ntut=([dir,id])=>'https://tjhsieh.github.io/yingzaofashi/'+dir+'/stl_'+id+'.html'
const link=(url,label)=>{
 const text=/[㐀-鿿]/.test(label)?label:'文獻 · '+label
 return `<a target="_blank" rel="noopener" href="${url}">${/[a-z]/i.test(text)?text:text+' · Source'} ↗</a>`
}
const pad=n=>String(n).padStart(2,'0')
const recordGroup=groups.findIndex(([z])=>z==='拒馬義子')
const {record,note:recordNote}=catalog.chapters[recordGroup-18]
function showRecord(){
 $('aside').classList.remove('visible')
 history.replaceState(null,'','#'+record.slug)
 modal('拒馬義子 · Jùmǎ yìzǐ',`
 <p class="tag">卷八 · 小木作制度三 · Historical record</p>
 <p lang="zh-Hant">${record.chinese}</p><p>${recordNote}</p>
 <b>Chapter order · 目次</b>
 <p>小鬥八藻井　·　<strong>拒馬義子</strong>　·　義子　·　鉤闌</p>
 <b>Source · 出處</b>${link(record.url,record.citation)}
 <button id="nextRecord">Open 義子 · Interior railing</button>`)
 $('#nextRecord').onclick=()=>{dialog.close();gotoPart('enclosure')}
}
function list(){
 if(current.study)return studyList()
 const nav=$('nav'),query=$('#search').value.trim().toLowerCase()
 all('#libraries button').forEach((b,i)=>b.classList.toggle('chosen',!query&&i===+(current.g>=18)))
 nav.replaceChildren()
 let last=''
 groups.forEach(([z,e],g)=>{
  if(!query&&(g>=18)!==(current.g>=18))return
  const parts=items.filter(a=>a.g===g && [a.zh,a.en,a.id,z,e].join(' ').toLowerCase().includes(query))
  if(query&&!parts.length&&![z,e,g===recordGroup?'juma 拒马义子':''].join(' ').toLowerCase().includes(query))return
  if(vol(g)!==last){
   last=vol(g)
   nav.insertAdjacentHTML('beforeend','<div class="volume">卷'+last+' &nbsp; / &nbsp; Volume '+roman[last]+'</div>')
  }
  const expanded=g!==recordGroup&&(query||open===g)
  const b=document.createElement('button')
  b.className='group'+(expanded?' open':'')
  b.innerHTML=icon('right')+'<em>'+z+'</em>'+e+'<small>'+(parts.length||(g===recordGroup?'閱 · Read':'待補 · Pending'))+'</small>'
  b.onclick=()=>{if(g===recordGroup)return showRecord()
   if(!parts.length)return audit(g)
   if(query){$('#search').value='';open=g}else open=open===g?-1:g
   list()
   if(open===g)all('.group')[g].scrollIntoView({block:'start'})
  }
  b.setAttribute('aria-expanded',!!expanded)
  nav.append(b)
  if(expanded)parts.forEach(item=>{
   const p=document.createElement('button')
   p.className='part'+(current===item?' active':'')
   p.innerHTML='<canvas></canvas><span>'+item.zh+'<small>'+item.en+'</small></span>'
   p.onclick=()=>choose(item)
   thumbnail(item,p.firstChild)
   nav.append(p)
  })
 })
 if(!nav.children.length)nav.innerHTML='<p>未找到構件 · No matching components.</p>'
}
$('#search').oninput=list
$('#menu').onclick=()=>$('aside').classList.toggle('visible')
const guide=[
 'The timber module (材) defines a cross-section shared by many members. Divide the tall face into 15 equal parts to get a modular fen. The narrow face is always 10 of those parts. Changing grade rescales both faces together.',
 'The projecting arm (華栱) extends perpendicular to the wall. The wall-line arm (泥道栱) runs along it. Their opposing notches allow them to cross on a bearing block (枓). The other arms spread loads at different levels of the stack.',
 'An angled timber reaches through the bracket set. Its slope and rear support depend on the surrounding roof structure.',
 'The carved end projects beyond the bracket set and crosses a crowning arm (令栱). The 25-fen dimension starts at the supporting block center.',
 'A bearing block supports the next timber. The raised corners beside the slots are called ears. Two ears form one channel and four ears form a crossing.',
 'Count outward projections from the base block. One projection gives a four-course set (四鋪作), two give a five-course set (五鋪作), and so on up to five. The joint study models the lower courses of a single projection.',
 'The projecting balcony has its own bracket sets. The book reduces their reach by one or two steps relative to the upper building.',
 'A beam carries roof framing across supports. The rafter count describes the span in roof bays. The actual length depends on the building.',
 'Lintels run between column heads. Their ends are reduced to enter the columns. These samples show the stock before joint cutting.',
 'Column diameter depends on building type. Height, corner rise and inward lean are separate decisions in the building layout.',
 'Hip beams run diagonally along roof corners. Their final lengths follow the slope and plan of the roof.',
 'A short post rises from the upper beam. Inclined braces support the ridge and intermediate purlins.',
 'Purlins run parallel to the ridge and support the rafters. Their span follows the distance between transverse frames.',
 'The bargeboard covers the exposed purlin ends at the gable.',
 'A shaped bearing timber sits beneath a purlin. Its length changes with the supporting block or arm arrangement.',
 'Rafters cross the purlins and follow the pitch of each section of roof. Diameter varies with the building type.',
 'Flying rafters extend the eaves. The fascia timbers tie the projecting tips together.'
]
guide.push('The roof profile is constructed from ridge to eave. The first drop is one tenth of the rise. Subsequent corrections halve at each step.',...catalog.chapters.map(c=>c.note))
const gradeUse=['Main hall of nine to eleven bays','Main hall of five to seven bays','Three to five bays in a palace hall or seven in a hall','Three bays in a palace hall or five in a hall','Small three-bay palace hall or large three-bay hall','Pavilions or small halls','Small halls and pavilions','Caissons or small pavilions with many bracket sets']
function parallel(en,zh){
 return '<p class="reading" lang="en">'+en+'</p><p class="translation" lang="zh-Hant">'+zh+'</p>'
}
function pending(g){
 return parallel(...(pendingText[g]||[gaps[g],pendingZh[groups[g][0]]||'其餘構件、榫卯切削及裝飾輪廓']))
}
function introduction(item){
 if(item.id==='hua-single')return parallel(
  'The intercolumn projecting arm (華栱) projects from the wall. The wall-line arm (泥道栱) runs along it. Their opposing notches allow them to cross on a bearing block (枓). The other arms spread loads at different levels of the stack.',
  '補間鋪作中的華栱垂直於牆面向外挑出，泥道栱則沿牆面橫向安放。兩栱的槽口一上一下，彼此咬合，在枓上交叉。其餘各栱在鋪作的不同層次分散荷載。')
 return parallel(guide[item.g],guideZh[groups[item.g][0]])
}
// Only a solid defined throughout in modular fen can be compared by
// changing its grade alone. Layouts and mixed fixed/modular study models
// keep their recorded dimensions, as do ordinary joinery examples.
const gradeMenu=$('#materialGrade')
const gradeUnits=Array.from({length:8},(_,i)=>{
 const sample=items.find(item=>item.id==='cai-'+(i+1))
 gradeMenu.add(new Option('材等 · Grade '+(i+1),i+1))
 return +sample.code.match(/fen = ([.\d]+)/)[1]
})
let previewGrade=6
function atlasScale(item){
 const infill=['infill-single','infill-double'].includes(item.id)
 const ordinary=item.g>=18&&!infill
 const mixed=infill||item.g===17||item.id.startsWith('corner-')
 const fixed=item.id.startsWith('cai-')
 const grade=fixed?Number(item.id.slice(4)):mixed||ordinary?6:previewGrade
 const unit=ordinary ? .1 : gradeUnits[grade-1]
 const ratio=fixed||mixed||ordinary?1:unit/gradeUnits[5]
 return {ordinary,mixed,infill,unit,grade,values:item.dims.map(n=>+(n*ratio).toFixed(5))}
}
function atlasUnit(item,i){
 const {values,ordinary,mixed,infill,unit}=atlasScale(item)
 if(mixed&&!(infill&&i===2))return values[i]+' 寸 cun'
 return +(values[i]/unit).toFixed(2)+(ordinary?' 分 fen':' 材分 fen')
}
function drawAtlasDimensions(){
 const svg=$('#measures')
 if(!$('#measure').checked||current.layout&&+$('#gap').value){
  if(svg.firstChild)svg.replaceChildren()
  return
 }
 const {values}=current.study?{values:current.dims}:atlasScale(current)
 // STL Z is up. The viewer rotates it to world Y and maps STL Y to -Z.
 const order=[0,2,1],max=Math.max(...current.dims)
 const size=order.map(i=>current.dims[i]*5/max)
 drawMeasurements({svg,camera,point:new T.Vector3(),size,top:128,bottom:current.layout?145:105,labels:j=>{
  const i=order[j]
  if(current.study)return ['XYZ'[j]+' · '+values[i]+' '+studyUnit(studyConfig.model),dimensions(values[i]).slice(1).join(' · ')]
  const [chi,metric,us]=dimensions(values[i]/10)
  return ['XYZ'[i]+' · '+atlasUnit(current,i)+' · '+chi,metric+' · '+us]
 }})
}
$('#measure').onchange=pose
gradeMenu.onchange=()=>{
 previewGrade=+gradeMenu.value
 if(current.id.startsWith('cai-'))choose(items.find(a=>a.id==='cai-'+previewGrade))
 else{details();dirty=true}
}

function details(){
 if(current.study)return studyDetails()
 const {g,ref,code,dims,note}=current
 const status=({Section:'截面',Study:'示意',Profile:'輪廓',Assembly:'組合'})[current.status]||'模型'
 const badge=status+' · '+current.status
 const {grade,unit,ordinary,values,mixed}=atlasScale(current)
 const units=ordinary?'ordinary fen <span class="unit">(分)</span>':'modular fen <span class="unit">(材分)</span>'
 const title=current.en+' ('+current.zh.replace(/（(.+)）$/,' · $1')+')'
 const interpretation=parallel(sizeReading(note),modelZh[note])
 const d=$('#details')
 d.scrollTop=0
 all('#tabs button').forEach((b,i)=>b.classList.toggle('active',tab===i))
 all('#tabs button')[2].innerHTML='來源 · Sources<span class="source-count"> ('+current.sources.length+')</span>'
 if(tab===0){
 const scale=ordinary?'Sample in cun':mixed?'Mixed dimensions · Grade 6 sample':'Grade '+grade
 const scaleZh=ordinary?'樣件以寸計':mixed?'混合尺寸 · 六等材樣件':'第 '+grade+' 等材'
 d.innerHTML='<div class="metrics">'+['Length (長) · X','Width (寬) · Y','Height (高) · Z','1 '+units].map((label,i)=>
  `<div><div class="label">${label}</div><span>${i===3?unit:values[i]}</span><small>cun (寸)</small>${i===3?'':('<div>'+atlasUnit(current,i)+'</div>')}</div>`).join('')+
  '</div><b class="part-title">'+title+'</b> <span class="tag">'+badge+'</span>'+(current.caution?'<b>Source discrepancy · 異文</b>':'')+interpretation+
  '<footer>'+parallel(scale+'. Model bounds at 1 chi ≈ 30 cm. Grade changes are a preview. Downloads retain the original sample. Spans may be illustrative.',scaleZh+'。模型外廓以 1 尺約 30 公分換算。材等僅供預覽，下載保留原樣件，部分長度為示例。')+'</footer>'
 }else if(tab===1){
 d.innerHTML='<button id="copy">複製 · Copy code</button><pre></pre>'
 d.querySelector('pre').textContent=code
 $('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(code);$('#copy').textContent='已複製 · Copied'}catch{window.getSelection().selectAllChildren($('pre'))}}
 }else{
 d.innerHTML='<div class="evidence"><h3>'+title+' · '+badge+'</h3>'+
  (current.caution?'<section class="caution">'+parallel(current.caution,modelZh[current.caution])+'</section>':'')+
  introduction(current)+(current.id.startsWith('cai-')?'<b>Typical use · 常見用途</b>'+parallel(gradeUse[items.indexOf(current)],gradeUseZh[items.indexOf(current)]):'')+
  '<b>Model interpretation · 模型解讀</b>'+interpretation+'<h3>Sources & comparisons · 出處與對照</h3>'+
  current.sources.map(s=>'<div>'+link(s.url,s.title)+'<span>'+s.detail+'</span></div>').join('')+
  parallel('These two transcriptions may share a textual tradition. If highlighting is unavailable, search the linked volume for the quoted phrase.','兩種錄文可能出自同一傳本系統。若連結沒有標示原句，可在該卷搜尋上列引文。')+
  '<b>Still to audit in this section · 本節待考</b>'+pending(g)+'</div>'
 }
}
all('#tabs button').forEach((b,i)=>b.onclick=()=>{tab=i;details()})
const layers=new T.Group()
scene.add(layers)
function assemble(){
 for(const m of layers.children){m.children[0].geometry.dispose();if(m.userData.owned)m.geometry.dispose()}
 layers.clear()
 $('#explode').hidden=!current.layout
 $('#gap').value=0
 if(!current.layout)return
 if(current.assembly)return assembleQing(current)
 const unit=5*.4/Math.max(...current.dims)
 for(const [id,x,y,z,rot,row] of current.layout){
  const part=items.find(a=>a.id===id)
  const m=new T.Mesh(geometry(part),mat)
  m.add(new T.LineSegments(new T.EdgesGeometry(m.geometry,8),edges))
  m.scale.setScalar(Math.max(...part.dims)/Math.max(...current.dims))
  m.rotation.y=rot*Math.PI/180
  m.position.set(x*unit,(z+part.dims[2]/.8-27)*unit,-y*unit)
  m.userData={row,base:m.position.y,unit}
  layers.add(m)
 }
 separate()
}
function separate(){
 const gap=+$('#gap').value
 const factor=1/(1+gap*.036)
 layers.scale.setScalar(factor)
 for(const m of layers.children){
  const {base,row,unit}=m.userData
  m.position.y=current.assembly?(row/(current.jumps+2)-.5)*gap*.32:base+(row-2)*unit*gap
 }
 mesh.visible=outline.visible=!current.layout
 if(current.layout){
  grid.position.y=current.assembly?-(2.5*current.dims[2]/Math.max(...current.dims)+gap*.16)*factor-.22:-(27+gap*2)*layers.children[0].userData.unit*factor-.22
  shadow.position.y=grid.position.y+.01
 }
 dirty=true
}
$('#gap').oninput=separate
function choose(item){
 current=item;open=item.g
 if(item.study){
  gradeMenu.hidden=true
  history.replaceState(null,"",studyHash(studyBack,item.id,item.key))
  $("#crumb").textContent=designName(studyConfig)+" / "+studyLayers[item.group]
 }else{
 const scale=atlasScale(item)
 gradeMenu.hidden=scale.ordinary||scale.mixed
 gradeMenu.value=scale.grade
 history.replaceState(null,'','#'+item.id)
 $('#crumb').textContent='卷'+vol(open)+'   /   '+groups[open][0]+'   /   '+groups[open][1]
 }
 $('aside').classList.remove('visible')
 $('h1').textContent=item.zh
 $('#english').textContent=item.en
 $('#counter').textContent=pad(library().indexOf(item)+1)+' / '+library().length
 if(item.study)qingFiles(item)
 else for(const ext of ['scad','stl']){
  const a=$('#'+ext)
  if(a.href)URL.revokeObjectURL(a.href)
  a.href=URL.createObjectURL(new Blob([ext==='scad'?item.code:Uint8Array.from(atob(item.data),s=>s.charCodeAt(0))],{type:ext==='scad'?'text/plain':'model/stl'}))
  a.download=item.id+'.'+ext
 }
 if(mesh){scene.remove(mesh,outline);outline.geometry.dispose()}
 mesh=new T.Mesh(geometry(item),mat)
 outline=new T.LineSegments(new T.EdgesGeometry(mesh.geometry,8),edges)
 scene.add(mesh,outline)
 const [x,y,z]=item.dims.map(d=>d*5/Math.max(...item.dims))
 grid.position.y=-z/2-.22
 shadow.position.y=grid.position.y+.01
 shadow.scale.set(x*1.4+.8,y*1.45+1.25,1)
 assemble();list();details();fit();pose()
 $('.part.active')?.scrollIntoView({block:'nearest'})
}
function step(n){
 $('#search').value=''
 const a=library(),item=a[(a.indexOf(current)+n+a.length)%a.length]
 if(item.study)chooseStudy(item);else choose(item)
}
$('#prev').onclick=()=>step(-1)
$('#next').onclick=()=>step(1)
const dialog=$('dialog')
function modal(title,body){
 $('h2').textContent=title
 $('#content').innerHTML=body
 dialog.showModal();dialog.scrollTop=0
}
$('#close').onclick=()=>dialog.close()
function audit(g){
 modal('構件清單 · Inventory',`<p>${items.filter(a=>a.g<18).length} structural timber (大木作) and ${items.filter(a=>a.g>=18).length} joinery (小木作) models, including layout and assembly studies. This is a working reconstruction. All modeled entries have source links. The historical entry (拒馬義子) is listed separately. The list below gives examples of outstanding work.</p><p lang="zh-Hant">圖錄包含大木作與小木作的構件、佈局及組合模型。各模型均附出處，拒馬義子另列史料條目。下列待考項目為例舉。</p>
 <p>Section models show stock dimensions. Profiles include shaped cuts. Studies include inferred geometry. Joinery and assembly fit remain unverified.</p><p lang="zh-Hant">截面模型顯示原材尺寸，輪廓模型包含切削形狀，示意模型含推定的部分。榫卯及組合後的密合度仍待驗證。</p>`+
 groups.map(([z,e],i)=>i===recordGroup?'<button id="readRecord">卷八 · 拒馬義子 · Read historical record</button>':`<div id="g${i}"><b>卷${vol(i)} · ${z} · ${e} (${items.filter(a=>a.g===i).length})</b> · Pending · 待補${pending(i)}</div>`).join('')+'<button id="allParts">全部構件 · Show all models ↓</button>')
 $('#readRecord').onclick=showRecord
 $('#allParts').onclick=()=>{
  $('#allParts').replaceWith(...items.map(item=>{
   const button=document.createElement('button')
   button.textContent=item.zh+' · '+item.en
   button.onclick=()=>{dialog.close();$('#search').value='';choose(item)}
   return button
  }))
 }
 if(typeof g==='number')$('#g'+g).scrollIntoView()
}
$('#audit').onclick=()=>audit()
$('#refs').onclick=()=>current.study?modal(designName(studyConfig),studyNotes(studyConfig.model)):modal('文獻 · References',
 '<p>原創建築模型、圖樣與說明 · Original architectural models, drawings and documentation © shi-yan and contributors · <a rel="license" href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank">CC BY-NC-SA 4.0</a></p>'+
 '<p>Open Sources on a part for its text, parallel reading and available illustrations. Scan numbers count the cover. NTUT viewers are for comparison. No external geometry was copied.</p>'+
 link('https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu','圖樣 · CADAL 06051724 · Illustrated volumes 30–32')+
 [20,21,22].map(n=>link('https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷'+n,'小木作功限 · Volume '+n)).join('')+
 link(wiki(0),'卷四 · 大木作制度一 · Structure I')+link(wiki(7),'卷五 · 大木作制度二 · Structure II')+
 catalog.chapters.map((c,i)=>i+18).filter(i=>vol(i)!==vol(i-1)).map(i=>link(wiki(i),'卷'+vol(i)+' · 小木作 · Joinery')).join('')+
 link('https://cate.pku.edu.cn/info/1013/1044.htm','北京大學 · Peking University · Song bracket assembly')+
 link('https://www.artmuseum.tsinghua.edu.cn/xsyj/gk/202111/W020211102411379529715.pdf#page=45','Tsinghua University Art Museum · 材分制')+
 link('https://tjhsieh.github.io/yingzaofashi/','北科大 · NTUT · Illustrated catalog')+
 '<p>All '+refs.length+' numbered viewer entries, including assemblies and plans. The catalog uses the same link for both 03-3-2 entries. Links may require external access.</p>'+
 refs.map(r=>link(ntut(r),r[1]+' · '+r[2]+' · 互動模型 Interactive model')).join(''))
document.onkeydown=e=>{
 if(dialog.open)return
 if(e.key==='Escape'){$('#stage').classList.remove('full');$('aside').classList.remove('visible')}
 if(e.target.matches('input,select'))return
 if(e.key==='/'){e.preventDefault();$('aside').classList.add('visible');$('#search').focus()}
 if(e.key==='ArrowRight')step(1)
 if(e.key==='ArrowLeft')step(-1)
}
const initialId=location.hash.slice(1)
modelPicker($('#model'))
$('#model').onchange=e=>openCollection(e.target.value)
const startParams=migrateQing(new URLSearchParams(initialId))
if(modelEnabled(startParams.get('model'))&&startParams.get('model')!=='song')openCollection(startParams.get('model'),startParams)
else choose(items.find(i=>i.id===initialId)||items.find(i=>i.id===(initialId===record.slug?'enclosure':'hua')))
if(initialId===record.slug)showRecord()
dialog.onclose=()=>{if(location.hash==='#'+record.slug)history.replaceState(null,'','#'+current.id)}
window.addEventListener('hashchange',()=>{if(location.hash==='#'+record.slug)showRecord()})
animate()
if(location.protocol==='file:' && location.pathname.endsWith('Timber-Atlas.html')){
 document.querySelector('.home').href='Pavilion.html'
 if(!current.study)document.querySelector('#studio').href='Pavilion.html'
}
