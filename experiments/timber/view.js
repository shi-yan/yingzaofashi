const query=new URLSearchParams(location.search)
function param(name,fallback,min,max){
 const value=Number(query.get(name) || fallback)
 return Number.isFinite(value)?Math.max(min,Math.min(max,value)):fallback
}
const shop=workshop(),isHall=model==='hall',isQing=isHall||model==='qing'
const detail=['bay','set'].find(v=>query.has(v))
const parts=japStudy?japaneseParts(model,param):isHall?hallParts(Math.round(param('cun',2.5,2,3)*2)/2,Math.round(param('center',7,6,8))):isQing?qingParts(param('span',10,9,14)):nagareParts(param('span',6,5,8),param('porch',.55,.45,.8))
if(japStudy){
 japanese(shop,parts)
 shop.root.scale.setScalar(.77)
}else if(isHall){
 for(const [name,color] of Object.entries({ochre:0xb66b20,glaze:0xf5ab32})){
  palette[name]=color
  materials[name]=materials.gold.clone()
 }
 hall(shop,parts,detail)
 if(!detail)shop.root.scale.setScalar(.55*.25/parts.u)
 else floor.visible=false
}else if(isQing)qing(shop,parts,param('lift',.94,.4,1.4))
else nagare(shop,parts)
const frame=query.has('frame')
if(frame&&shop.groups.roof)shop.groups.roof.visible=false
if(frame&&isHall&&!detail){shop.groups.rafters.visible=false;shop.groups.screens.visible=false}
if(japStudy){
 if(frame){
  for(const key of ['rafters','attic','screens'])if(shop.groups[key])shop.groups[key].visible=false
 }
 if(query.has('roomsView')){
  for(const key of ['roof','rafters','attic','frame'])if(shop.groups[key])shop.groups[key].visible=false
 }
}
applyFinish(shop.root,{finish:query.has('plain')||(!isQing&&model!=='wayo')?'plain':'painted',tone:model==='minka'?'dark':'light'})
if(shop.thatch)materials.reed.map=shop.thatch
scene.add(shop.root)
grid.visible=false
const bounds=new T.Box3().setFromObject(shop.root)
const target=bounds.getCenter(V()),az=param('az',japStudy?(model==='minka'?53:31):isHall?26:isQing?32:51,-180,180)*Math.PI/180
const side=param('elevation',japStudy?(model==='shoin'?14:model==='wayo'?5:10):isHall?4:isQing?15:12,0,80)*Math.PI/180
camera.position.copy(target).addScaledVector(V(Math.sin(az)*Math.cos(side),Math.sin(side),Math.cos(az)*Math.cos(side)),70)
orbit.target.copy(target);orbit.update()
function resize(){
 const ratio=innerWidth/innerHeight
 // Fit the projected visible vertices, including stairs and the hip tips.
 camera.updateMatrixWorld()
 shop.root.updateMatrixWorld()
 const projected=new T.Box3(),v=V()
 shop.root.traverseVisible(m=>{
  if(!m.isMesh)return
  const transform=new T.Matrix4().multiplyMatrices(camera.matrixWorldInverse,m.matrixWorld)
  const pts=m.geometry.attributes.position
  for(let i=0;i<pts.count;i++)projected.expandByPoint(v.fromBufferAttribute(pts,i).applyMatrix4(transform))
 })
 const size=projected.getSize(V()),offset=projected.getCenter(V())
 const delta=V(offset.x,offset.y,0).applyQuaternion(camera.quaternion)
 orbit.target.add(delta);camera.position.add(delta)
 const half=.565*Math.max(size.y,size.x/ratio)
 Object.assign(camera,{left:-half*ratio,right:half*ratio,top:half,bottom:-half,near:.1,far:180})
 camera.updateProjectionMatrix()
 renderer.setSize(innerWidth,innerHeight)
 renderer.render(scene,camera)
}
renderer.shadowMap.needsUpdate=true
resize()
addEventListener('resize',resize)
orbit.addEventListener('change',()=>renderer.render(scene,camera))
orbit.enableDamping=false
window.study={parts,unit:isQing?'chi':'shaku',inventory:shop.inventory.map(m=>({
 layer:m.parent.name,name:m.name,size:m.userData.dimensions,origin:m.position.toArray(),rotation:m.quaternion.toArray()
}))}
