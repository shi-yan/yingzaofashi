// Atlas uses the same generators as Studio, with a neutral material for previews.
const V=(x,y,z)=>new THREE.Vector3(x,y,z)
const stock={
 cube:new THREE.BoxGeometry(),round:new THREE.CylinderGeometry(.5,.5,1,20),
 ball:new THREE.SphereGeometry(.5,16,10),cone:new THREE.CylinderGeometry(.25,.5,1,20)
}
const palette={},materials={wood:new THREE.MeshBasicMaterial()}
materials.gold=materials.wood
let studyItems=[],studyConfig,studyGroup,studyBack
function openCollection(model,params=new URLSearchParams()){
 const extra=model!=='song'
 $('#model').value=model
 $('#modelBadge').hidden=!extra
 $('#atlasPreset').hidden=!extra
 const bench=extra&&params.has('joint')
 $('#qingBench').hidden=!bench
 $('#joint').textContent=extra&&bench?'返回建築 · Building parts':'斗栱 · Explore the joint'
 $('#libraries').hidden=$('#audit').hidden=extra
 $('#scad').hidden=$('#stl').hidden=all('#tabs button')[1].hidden=false
 $('#search').value=''
 tab=0
 for(const item of studyItems){
  geometries.get(item)?.dispose()
  geometries.delete(item);thumbs.delete(item)
 }
 studyItems=[];studyGroup=''
 const home=location.pathname.endsWith('Timber-Atlas.html')?'Pavilion.html':'index.html'
 $('#studio').href=home
 if(!extra)return choose(items.find(i=>i.id==='hua'))
 studyConfig=studySettings(model,params.size?params:undefined)
 const menu=$('#atlasPreset')
 presetMenu(menu)
 showPreset(menu,studyConfig)
 menu.onchange=()=>openCollection('qing',new URLSearchParams(qingPreset(menu.value)))

 studyBack=new URLSearchParams(params)
 for(const [k,v] of Object.entries(studyConfig))studyBack.set(k,v)
 studyBack.delete('part');studyBack.delete('size')
 const back=new URLSearchParams(studyBack)
 for(const k of ['joint','gradeCun','jumpsQ'])back.delete(k)
 $('#studio').href=home+'#'+back
 const data=bench?bracketBench(params):buildStudy(studyConfig)
 data.thatch?.dispose()
 const seen=new Set()
 for(const id of Object.keys(studyLayers)){
  for(const m of data.groups[id]?.children||[]){
   if(seen.has(m.name))continue
   seen.add(m.name)
   studyItems.push({study:true,id:m.name,zh:m.name,en:memberNames[m.name],group:id,variants:new Map()})
  }
 }
 const lookup=new Map(studyItems.map(i=>[i.id,i]))
 for(const m of data.inventory){
  const item=lookup.get(m.name)
  const dims=m.userData.dimensions.map(n=>+n.toFixed(5)),key=dims.join(' × ')+cutLabel(m.userData.cut)
  if(!item.variants.has(key))item.variants.set(key,{key,cut:m.userData.cut,dims,geo:m.geometry,scale:m.scale,count:0,group:m.parent.name})
  item.variants.get(key).count++
 }
 const featured={hall:'單翹',qing:compactQing(studyConfig)?'由戧':'單翹',nagare:'虹梁',shoin:'障子',wayo:'肘木',minka:'扠首'}
 const item=lookup.get(params.get('part'))||(bench?studyItems[0]:lookup.get(featured[model]))||studyItems[0]
 chooseStudy(item,params.get('size'))
}
function chooseStudy(item,key){
 const variant=item.variants.get(key)||item.variants.values().next().value
 item.key=variant.key||variant.dims.join(' × ')
 item.dims=[variant.dims[0],variant.dims[2],variant.dims[1]]
 item.variant=variant
 studyGroup=item.group
 geometries.get(item)?.dispose();geometries.delete(item);thumbs.delete(item)
 choose(item)
}
function studyList(){
 const nav=$('nav'),q=$('#search').value.trim().toLowerCase()
 nav.replaceChildren()
 for(const [id,label] of Object.entries(studyLayers)){
  const rows=studyItems.filter(a=>a.group===id&&(a.zh+' '+a.en+' '+label).toLowerCase().includes(q))
  if(!rows.length)continue
  const [zh,en]=label.split(' · '),b=document.createElement('button')
  const expanded=!!q||studyGroup===id
  b.className='group'+(expanded?' open':'')
  b.innerHTML=icon('right')+'<em>'+zh+'</em>'+en+'<small>'+rows.length+'</small>'
  b.setAttribute('aria-expanded',expanded)
  b.onclick=()=>{$('#search').value='';studyGroup=!q&&expanded?'':id;studyList()}
  nav.append(b)
  if(expanded)for(const item of rows){
   const btn=document.createElement('button')
   btn.className='part'+(current===item?' active':'')
   btn.innerHTML='<canvas></canvas><span>'+item.en+'<small lang="zh-Hant">'+item.zh+'</small></span>'
   btn.onclick=()=>chooseStudy(item)
   if(!item.variant){
    item.variant=item.variants.values().next().value
    const [x,y,z]=item.variant.dims
    item.dims=[x,z,y]
   }
   thumbnail(item,btn.firstChild)
   nav.append(btn)
  }
 }
 if(!nav.children.length)nav.textContent='未找到構件 · No matching components.'
}
function studyDetails(){
 const d=$('#details'),m=studyConfig.model
 all('#tabs button').forEach((b,i)=>b.classList.toggle('active',tab===i))
 all('#tabs button')[2].textContent='來源 · Sources'
 d.scrollTop=0
 const evidence=qingEvidence(studyBack.has('joint')?{model:'qing'}:studyConfig,current.id,current.variant.group)
 const ref='<p><b>'+evidence.level+'</b> · <a target="_blank" rel="noopener" href="'+evidence.url+'">'+evidence.name+' <span class="symbol" aria-hidden="true">open_in_new</span></a><br>'+evidence.rule+'</p>'
 if(tab===2){d.innerHTML=ref+studyNotes(m);return}
 if(tab===1){
  const pre=document.createElement('pre')
  pre.textContent=current.code;d.replaceChildren(pre);return
 }
 const {dims,count}=current.variant
 d.innerHTML='<div class="metrics">'+dims.map((n,i)=>'<div><div class="label">Local · '+'XYZ'[i]+'</div><span>'+n+'</span> <small>'+studyUnit(m)+'</small><div>'+dimensions(n)[1]+'</div></div>').join('')+
 '<div><div class="label">數量 · Count</div><span>× '+count+'</span></div></div>'+
 '<label>尺寸 · Size <select id="studySize"></select></label>'+
 ref+(current.assembly?'<p>Modelled assembly · Select a part in the sidebar for individual SCAD and STL files.</p>':current.closed?'':'<p>Open surface mesh · Visualization only.</p>')+
 '<p>試作 · '+designName(studyConfig)+' · Model bounds, including separate surface and trim pieces. 1 '+studyUnit(m)+' ≈ 30 cm.</p>'
 const selector=$('#studySize')
 for(const [key,v] of current.variants)selector.add(new Option(key+(v.cut>1?' '+v.group:'')+'  × '+v.count,key))
 selector.value=current.key
 selector.onchange=()=>chooseStudy(current,selector.value)
}

// Standalone course study. Preserve the active building parameters when
// switching to the bracket bench or following the link back to Studio.
function bracketBench(params){
 const kind=['平身科','柱頭科','角科'].find(k=>k===params.get('joint'))||'平身科'
 const actual=compactQing(studyConfig)?+(10*pavilionUnit(studyConfig)).toFixed(6):studyConfig.doukou
 const grades=Array.from({length:11},(_,i)=>1+i/2)
 if(!grades.includes(actual))grades.push(actual)
 const requested=Number(params.get('gradeCun'))
 const grade=grades.includes(requested)?requested:actual
 const jumps=Math.max(1,Math.min(4,Math.round(Number(params.get('jumpsQ'))||studyConfig.bracketJumps)))
 const data=workshop()
 qingBrackets(data,grade/10,0,jumps)(0,0,kind==='角科'?Math.PI/4:0,kind,compactQing(studyConfig)?Math.PI/[4,6,8,studyConfig.circlePosts][studyConfig.planShape]:Math.PI/4)
 classifyCuts(data.inventory)
 const box=new T.Box3().setFromObject(data.root),center=box.getCenter(V()),size=box.getSize(V())
 const verts=[]
 for(const m of data.inventory){
  const g=m.geometry,attr=g.attributes.position
  for(let i=0;i<(g.index||attr).count;i++){
   const v=V().fromBufferAttribute(attr,g.index?g.index.getX(i):i).applyMatrix4(m.matrixWorld).sub(center)
   verts.push(...v.toArray())
  }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.computeVertexNormals()
 const dims=size.toArray().map(x=>+x.toFixed(5))
 studyItems.push({id:'set',zh:kind,en:'Bracket assembly',study:true,group:kind,assembly:true,layout:data.inventory,center,jumps,
  variants:new Map([[dims.join(' × '),{geo,scale:V(1,1,1),dims,count:1,group:kind}]])})
 const controls=$('#qingBench')
 controls.replaceChildren()
 for(const [key,options,value,title] of [
  ['joint',['平身科','柱頭科','角科'],kind,'Position'],
  ['gradeCun',grades,grade,'Doukou'],
  ['jumpsQ',[1,2,3,4],jumps,'Courses']]){
  const el=document.createElement('select')
  el.setAttribute('aria-label',title)
  for(const opt of options)el.add(new Option(key==='jumpsQ'?(2*opt+1)+' 踩':key==='gradeCun'?opt+' 寸':opt,opt))
  el.value=value
  studyBack.set(key,value)
  el.onchange=()=>{
   const q=new URLSearchParams(studyBack)
   q.set(key,el.value)
   openCollection('qing',q)
  }
  controls.append(el)
 }
 return data
}
function assembleQing(item){
 const unit=5/Math.max(...item.dims)
 for(const src of item.layout){
  const g=src.geometry.clone().applyMatrix4(src.matrixWorld)
  g.translate(-item.center.x,-item.center.y,-item.center.z).scale(unit,unit,unit)
  const m=new T.Mesh(g,mat)
  m.add(new T.LineSegments(new T.EdgesGeometry(g,8),edges))
  m.userData={row:src.userData.course,unit,base:0,owned:true}
  layers.add(m)
 }
 separate()
}
