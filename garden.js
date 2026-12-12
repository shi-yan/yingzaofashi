// Bake a small, static group for each planting. All coordinates here are in chi.
// EZ Tree supplies the branch skeletons. Foliage, grass and rocks are procedural.
function makePlanting(pine,seed){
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
 const axis=V(0,1,0)
 function stem(a,b,r,s){
  const q=new T.Quaternion().setFromUnitVectors(axis,b.clone().sub(a).normalize())
  const at=(p,i,radius)=>V(Math.cos(i*tau/6)*radius,0,Math.sin(i*tau/6)*radius).applyQuaternion(q).add(p)
  for(let i=0;i<6;i++){
   const v=at(a,i,r),w=at(b,i,s),x=at(a,i+1,r),y=at(b,i+1,s)
   const c=tint(0x59412f)
   triangle(v,w,x,c);triangle(x,w,y,c)
  }
 }
 if(pine){
  pine.forEach((points,index)=>{
   const path=points.map(([x,y,z])=>V(x*.34,y*.34,z*.34))
   for(let i=1;i<path.length;i++){
    stem(path[i-1],path[i],Math.max(.045,points[i-1][3]*.39),Math.max(.035,points[i][3]*.39))
    if(index===0||i<2)continue
    const p=path[i],size=(.84+rand()*.48)*(1.45-p.y*.035)
    lump(p,size*1.44,size*.67,size*1.24,0x315b43)
    for(let j=0;j<5;j++){
     const t=tau*j/5
     const pos=p.clone().add(V(Math.sin(t)*size*.88,size*(.18+rand()*.34),Math.cos(t)*size*.88))
     lump(pos,size*.8,size*(.38+rand()*.28),size*.68,[0x507948,0x436e4d,0x63864d,0x356548][Math.floor(rand()*4)])
    }
   }
  })
 }
 const radius=pine?5.4:3.1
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
function createGarden(){
 const group=new T.Group()
 const material=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 for(const [i,pine] of [...pines,null,null].entries()){
  const mesh=new T.Mesh(makePlanting(pine,23+i),material)
  mesh.castShadow=mesh.receiveShadow=true
  group.add(mesh)
 }
 return group
}
function positionGarden(group,building){
 const {w,d}=building.frames[0]
 const size=Math.min(1.25,Math.min(w,d)/10)
 const x=w+building.projection+5.8*size
 group.children.forEach((plant,i)=>{
  const side=i%2?1:-1
  plant.scale.setScalar(size*(i===1?.81:1))
  if(i<2)plant.position.set(side*x,0,-side*d*.62)
  else plant.position.set(side*(w*.77+2),0,d+4.6)
 })
}
