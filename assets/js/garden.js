// Bake a small, static group for each planting. All coordinates here are in chi.
// Ground cover only. The trees use EZ Tree’s own geometry and materials.
function makePlanting(hasTree,seed){
 let state=seed
 const rand=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296)
 const positions=[],colors=[]
 function triangle(a,b,c,color){
  positions.push(a.x,a.y,a.z,b.x,b.y,b.z,c.x,c.y,c.z)
  for(let i=0;i<3;i++)colors.push(color.r,color.g,color.b)
 }
 const tint=(hex,variation=.35)=>new T.Color(hex).convertSRGBToLinear().multiplyScalar(1-variation*.5+variation*rand())
 const stone=new T.IcosahedronGeometry(1,0)
 const faces=stone.attributes.position
 function lump(p,rx,ry,rz,paint){
  const angle=rand()*tau,cos=Math.cos(angle),sin=Math.sin(angle)
  const vertex=i=>{
   const x=rx*faces.getX(i),z=rz*faces.getZ(i)
   return V(x*cos-z*sin,ry*faces.getY(i),z*cos+x*sin).add(p)
  }
  for(let i=0;i<faces.count;i+=3)triangle(vertex(i),vertex(i+1),vertex(i+2),tint(paint,.28))
 }
 const radius=hasTree?5.4:3.1
 const edge=Array.from({length:36},(_,i)=>{
  const a=tau*i/36,r=radius*(.83+.17*rand()+.1*Math.sin(a*3))
  return V(r*Math.sin(a),.012,.72*r*Math.cos(a))
 })
 edge.forEach((p,i)=>triangle(V(0,.19,0),p,edge[(i+1)%edge.length],tint(0x94a363,.12)))
 for(let i=0;i<13;i++){
  const t=i*2.4,r=radius*(.24+rand()*.43),s=.35+rand()*.8
  const p=V(Math.cos(t)*r,.18,Math.sin(t)*r*.7)
  lump(p,s*1.28,s*(.38+rand()*.74),s,i%3?0x758943:0x888575)
 }
 for(let i=0;i<175;i++){
  const t=rand()*tau,r=Math.sqrt(rand())*.82*radius
  const p=V(Math.sin(t)*r,.08,Math.cos(t)*r*.72)
  for(let k=0;k<5;k++){
   const a=rand()*tau,h=.2+rand()*.6,dx=Math.cos(a),dz=Math.sin(a)
   triangle(p,p.clone().add(V(dz*.09,0,-dx*.09)),p.clone().add(V(dx*h*.45,h,dz*h*.45)),tint(k%2?0x859747:0xb0b86a))
  }
 }
 stone.dispose()
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 geometry.computeVertexNormals()
 return geometry
}
// The standalone viewer embeds the same UMD file that Pages loads on demand.
async function loadGarden(seed){
 if(!window['@dgreenheck/ez-tree']){
  await new Promise((resolve,reject)=>{
   const script=document.createElement('script')
   const embedded=document.getElementById('ez-source')
   script.onload=resolve
   script.onerror=()=>reject(new Error('EZ Tree failed to load'))
   if(embedded){
    script.textContent=embedded.textContent
    document.head.append(script)
    resolve()
   }else{
    script.src='assets/js/vendor/ez-tree.umd.js'
    document.head.append(script)
   }
  })
 }
 const group=createGarden(window['@dgreenheck/ez-tree'],seed)
 const maps=new Set()
 group.traverse(mesh=>{
  if(mesh.material)for(const texture of Object.values(mesh.material)){
   if(texture?.isTexture)maps.add(texture)
  }
 })
 // TextureLoader assigns image after load. Wait before rendering the static shadows.
 await Promise.all([...maps].map(texture=>new Promise((resolve,reject)=>{
  const deadline=performance.now()+30000
  function check(){
   if(texture.image)resolve()
   else if(performance.now()>deadline)reject(new Error('Tree texture unavailable'))
   else requestAnimationFrame(check)
  }
  check()
 })))
 return group
}
// Each consecutive set of six seeds covers every pair of species.
function treePair(seed){
 const species=['Pine','Oak','Aspen','Ash']
 const pair=[[0,1],[2,3],[0,2],[1,3],[1,2],[0,3]][seed%6]
 return pair.map((_,i)=>species[pair[(i+(seed>>>3))%2]])
}
function createGarden({Tree,TreePreset},seed){
 const pair=treePair(seed)
 const group=new T.Group()
 group.userData.seed=seed
 const material=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 for(let i=0;i<4;i++){
  const hasTree=i<2
  const mesh=new T.Mesh(makePlanting(hasTree,23+i),material)
  mesh.castShadow=mesh.receiveShadow=true
  if(hasTree){
   const tree=new Tree()
   const preset=TreePreset[pair[i]+' Medium']
   const treeSeed=(Math.imul(seed,1664525)+1013904223+i*2654435761)>>>0
   tree.loadFromJson({...structuredClone(preset),seed:treeSeed})
   const size=new T.Box3().setFromObject(tree).getSize(V())
   tree.scale.setScalar(Math.min(17.5/size.y,14/Math.max(size.x,size.z)))
   tree.rotation.y=i*2.4
   // Three r146 uses encoding instead of colorSpace for color maps.
   for(const part of [tree.branchesMesh,tree.leavesMesh])part.material.map.encoding=T.sRGBEncoding
   mesh.add(tree)
  }
  group.add(mesh)
 }
 return group
}
function positionGarden(group,building){
 const {w,d}=building.frames[0]
 const size=Math.min(1.25,Math.min(w,d)/10)
 const x=w+building.projection+8.5*size
 group.children.forEach((plant,i)=>{
  const side=i%2?1:-1
  plant.scale.setScalar(size*(i===1?.81:1))
  if(i<2)plant.position.set(side*x,0,-side*d*(i?.69:1.08))
  else plant.position.set(side*(w*.77+2),0,d+4.6)
 })
 group.userData.extent=new T.Box3().setFromObject(group)
}
