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
 for(const el of [$('#libraries'),$('#joint'),$('#audit'),$('#scad'),$('#stl'),all('#tabs button')[1]])el.hidden=extra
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
 studyConfig=studySettings(model,params)
 const menu=$('#atlasPreset')
 presetMenu(menu)
 showPreset(menu,studyConfig)
 menu.onchange=()=>openCollection('qing',new URLSearchParams(qingPreset(menu.value)))
 const data=buildStudy(studyConfig)
 data.thatch?.dispose()
 studyBack=new URLSearchParams(params)
 for(const [k,v] of Object.entries(studyConfig))studyBack.set(k,v)
 studyBack.delete('part');studyBack.delete('size')
 $('#studio').href=home+'#'+studyBack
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
  const dims=m.userData.dimensions.map(n=>+n.toFixed(5)),key=dims.join(' × ')
  if(!item.variants.has(key))item.variants.set(key,{dims,geo:m.geometry,scale:m.scale,count:0})
  item.variants.get(key).count++
 }
 const featured={hall:'單翹',qing:compactQing(studyConfig)?'由戧':'單翹',nagare:'虹梁',shoin:'障子',wayo:'肘木',minka:'扠首'}
 const item=lookup.get(params.get('part'))||lookup.get(featured[model])||studyItems[0]
 chooseStudy(item,params.get('size'))
}
function chooseStudy(item,key){
 const variant=item.variants.get(key)||item.variants.values().next().value
 item.key=variant.dims.join(' × ')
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
   btn.innerHTML='<canvas></canvas><span>'+item.zh+'<small>'+item.en+'</small></span>'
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
 if(tab===2){d.innerHTML=studyNotes(m);return}
 const {dims,count}=current.variant
 d.innerHTML='<div class="metrics">'+dims.map((n,i)=>'<div><div class="label">Local · '+'XYZ'[i]+'</div><span>'+n+'</span> <small>'+studyUnit(m)+'</small><div>'+dimensions(n)[1]+'</div></div>').join('')+
 '<div><div class="label">數量 · Count</div><span>× '+count+'</span></div></div>'+
 '<label>尺寸 · Size <select id="studySize"></select></label>'+
 '<p>試作 · '+designName(studyConfig)+' · Model bounds, including separate surface and trim pieces. 1 '+studyUnit(m)+' ≈ 30 cm.</p>'
 const selector=$('#studySize')
 for(const [key,v] of current.variants)selector.add(new Option(key+'  × '+v.count,key))
 selector.value=current.key
 selector.onchange=()=>chooseStudy(current,selector.value)
}
