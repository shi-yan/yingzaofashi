// Copy shared buffers once. Never detach preview geometry.
async function renderSnapshot(width) {
 const geometries=new Map(), paints=new Map(), textures=new Map(), meshes=[]
 const buffers=[]
 function copy(array){
  const data=array.slice()
  buffers.push(data.buffer)
  return data
 }
 for(const root of [building.root,garden]){
  if(!root?.visible) continue
  root.updateMatrixWorld(true)
  root.traverseVisible(m=>{
   if(!m.isMesh || !m.material.visible)return
   const g=m.geometry,a=m.material
   if(!geometries.has(g)){
    const attrs={}
    for(const key of ['position','normal','uv','color']){
     const attr=g.attributes[key]
     if(attr)attrs[key]=[copy(attr.array),attr.itemSize,attr.normalized]
    }
    geometries.set(g,{attrs,index:g.index&&copy(g.index.array)})
   }
   if(!paints.has(a)){
    if(a.map&&!textures.has(a.map))textures.set(a.map,textures.size)
    paints.set(a,{color:a.color.toArray(),roughness:a.roughness??.85,metalness:a.metalness??0,
     alphaTest:a.alphaTest,vertexColors:a.vertexColors,map:textures.get(a.map)})
   }
   meshes.push({geometry:geometries.get(g),paint:paints.get(a),world:m.matrixWorld.toArray(),
    instances:m.isInstancedMesh?copy(m.instanceMatrix.array.subarray(0,16*m.count)):null})
  })
 }
 const {fov,aspect,left,right,top,bottom,zoom,near,far}=camera
 const view={offset:camera.view,fov,aspect,left,right,top,bottom,zoom,near,far,position:camera.position.toArray(),rotation:camera.quaternion.toArray()}
 const height=Math.round(width/previewAspect)
 const maps=[]
 for(const t of textures.keys()){
  const bitmap=await createImageBitmap(t.image,{imageOrientation:t.flipY?'flipY':'none',premultiplyAlpha:'none'})
  buffers.push(bitmap)
  maps.push({bitmap,wrapS:t.wrapS,wrapT:t.wrapT,repeat:t.repeat.toArray(),srgb:t.colorSpace===T.SRGBColorSpace})
 }
 return {data:{meshes,view,maps,width,height,model:cfg.model},buffers}
}
