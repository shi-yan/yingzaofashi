const query=new URLSearchParams(location.search)
function param(name,fallback,min,max){
 const value=Number(query.get(name) || fallback)
 return Number.isFinite(value)?Math.max(min,Math.min(max,value)):fallback
}
const shop=workshop(),isQing=model==='qing'
const parts=isQing?qingParts(param('span',10,9,14)):nagareParts(param('span',6,5,8),param('porch',.55,.45,.8))
if(isQing)qing(shop,parts,param('lift',.94,.4,1.4))
else nagare(shop,parts)
const frame=query.has('frame')
if(frame)shop.groups.roof.visible=false
applyFinish(shop.root,{finish:query.has('plain')||!isQing?'plain':'painted',tone:'light'})
scene.add(shop.root)
grid.visible=false
const bounds=new T.Box3().setFromObject(shop.root)
const target=bounds.getCenter(V()),az=param('az',isQing?32:51,-180,180)*Math.PI/180
const side=param('elevation',isQing?15:12,0,80)*Math.PI/180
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
