// Copy shared buffers once. Never detach preview geometry.
async function renderSnapshot(width,realistic=false) {
 const slots=new Map(Object.entries(materials).map(([key,material])=>[material,key]))
 // A single palette entry can represent both a glazed tile and a painted beam.
 function surface(mesh){
  if(!realistic)return
  if(mesh.material===building.paintMaterial)return cfg.model==='qing'&&cfg.paintRule===0?'gilded':'pigment'
  const key=slots.get(mesh.material)
  if(!key)return
  if(['stone','light','shade','base'].includes(key))return 'stone'
  if(['cream','gable'].includes(key))return mesh.name==='窗紙'?undefined:'plaster'
  if(key==='finial'||mesh.name==='瓦釘')return 'bronze'
  if(cfg.model==='qing'&&['瓦面','望板','腰檐','正脊','筒瓦','瓦當','脊筒','正吻','脊飾','垂脊','戧脊'].includes(mesh.name)){
   return cfg.tileFinish===2?'tile':'glaze'
  }
  if(['roof','cap','edge','ridge'].includes(key))return 'tile'
  if(!Object.hasOwn(timberValue,key))return
  if(cfg.finish==='plain')return cfg.tone==='dark'?'polished':'wood'
  if(key==='gold'&&mesh.name==='彩畫'&&cfg.paintRule===0)return 'bronze'
  return 'lacquer'
 }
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
   const finish=root===building.root?surface(m):undefined
   const id=a.id+':'+finish
   if(!paints.has(id)){
    // Keep painted motifs and garden textures. The worker generates the other maps.
    const map=!finish||finish==='pigment'||finish==='gilded'?a.map:null
    if(map&&!textures.has(map))textures.set(map,textures.size)
    // The plain timber preview also tints shared green tile slots with wood.
    const color=finish==='glaze'?new T.Color(palette[slots.get(a)]):a.color
    paints.set(id,{finish,color:color.toArray(),roughness:a.roughness??.85,metalness:a.metalness??0,
     alphaTest:a.alphaTest,vertexColors:a.vertexColors,map:textures.get(map)})
   }
   meshes.push({geometry:geometries.get(g),paint:paints.get(id),world:m.matrixWorld.toArray(),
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
