// Plan coordinates use x,z. The vertical axis is y. Dimensions are in chi.
const T=THREE, V=(x,y,z)=>new T.Vector3(x,y,z), tau=Math.PI*2
const palette={
 stone:0xb8afa0,light:0xd0c9bb,shade:0x958976,base:0x88765f,
 red:0xa63820,gable:0xa63820,ox:0x71261c,rail:0xbc4928,cream:0xf1ce8c,rafterEnd:0xf1ce8c,wood:0xb56a37,
 gold:0xd39b47,deep:0x1f4847,jade:0x37766c,blue:0x356061,
 roof:0x344753,cap:0x4b616e,edge:0x25313a,ridge:0x47606a,finial:0xc58939
}
const stock={
 cube:new T.BoxGeometry(),round:new T.CylinderGeometry(.5,.5,1,20),
 ball:new T.SphereGeometry(.5,16,10),cone:new T.CylinderGeometry(.25,.5,1,20)
}
for(const [id,b64] of Object.entries(timber)){
 const g=new T.STLLoader().parse(Uint8Array.from(atob(b64),c=>c.charCodeAt(0)).buffer)
 stock[id]=g.rotateX(-Math.PI/2).scale(.1,.1,.1)
 // Register the descending arm at the shoulder directly below its block.
 // The source study is 90 fen long including a 23-fen head, inclined 25°.
 if(id==='xia'||id==='pizhu'){
  const pitch=25*Math.PI/180
  g.rotateZ(pitch).translate(-67*.04,-15*.04,-5*.04).rotateZ(-pitch)
  // Keep the nose fixed and extend only the inboard tail through the wall.
  for(let j=1;j<=3;j++){
   const arm=g.clone(),pts=arm.attributes.position
   for(let k=0;k<pts.count;k++){
    const x=pts.getX(k)
    if(x>-1)continue
    const dx=-(30*j+24)*.04+67*.04*Math.cos(pitch)
    pts.setXYZ(k,x+dx,pts.getY(k)-dx*Math.tan(pitch),pts.getZ(k))
   }
   arm.computeVertexNormals()
   stock[id+'-'+j]=arm
  }
 }
 if(id==='huatou')g.translate(0,0,-.2)
 // Fit joinery to the clear opening. Structural meshes retain their origins.
 if(['leaf','lattice-double','triangle','slat','curve'].includes(id)){
  g.center();g.computeBoundingBox()
  const size=g.boundingBox.getSize(new T.Vector3())
  g.scale(1/size.x,1/size.y,1/size.z)
 }

}
// Four cheeks surround two crossing 10-fen seats. The depth of the
// fork is illustrative. Its underside bears on the ears of the atlas block.
{
 const shapes=[]
 for(let j=0;j<4;j++){
  const a=j*Math.PI/2,slot=5,r=18,cut=Math.asin(slot/r)
  const q=new T.Shape()
  q.moveTo(slot*(Math.cos(a)-Math.sin(a)),slot*(Math.sin(a)+Math.cos(a)))
  q.absarc(0,0,r,a+cut,a+Math.PI/2-cut,false)
  q.closePath()
  shapes.push(q)
 }
 stock['fork-foot']=new T.ExtrudeGeometry(shapes,{depth:1,bevelEnabled:false}).rotateX(-Math.PI/2)
}
// Retain the atlas arm's rolled nose and seat. The wrapped version has
// a shorter inboard tail to clear the mortised sill behind the cap.
stock['platform-hua']=stock.hua.clone()
{
 const arm=stock['platform-hua'],points=arm.attributes.position
 for(let i=0;i<points.count;i++){
  const x=points.getX(i)
  if(x<-.4)points.setX(i,-.4+(x+.4)*8/26)
 }
 arm.computeVertexNormals()
}
const materials={}
for(const [key,color] of Object.entries(palette)){
 materials[key]=new T.MeshStandardMaterial({color:new T.Color(color),roughness:.83,metalness:key==='finial'?.38:0,side:T.DoubleSide})
}
// Each paint used on timber shares one grain map in the plain finish.
// Small differences in board value keep adjoining pieces legible in shade.
const timberValue={red:.89,ox:.63,rail:.79,wood:1,gold:1.18,deep:.68,jade:.94,blue:.81,rafterEnd:1.1}
let grain
function applyFinish(root,cfg){
 const plain=cfg.finish==='plain',dark=cfg.tone==='dark'
 if(plain&&!grain){
  grain=timberTexture()
  grain.colorSpace=T.SRGBColorSpace
 }
 for(const [key,mat] of Object.entries(materials)){
  const timber=plain&&Object.hasOwn(timberValue,key)
  let color=palette[key]
  if(timber)color=dark?0x976f63:0xffffff
  if(plain&&(key==='cream'||key==='gable'))color=0xf7f1e3
  if(plain&&key==='finial')color=0x655347
  mat.color.setHex(color)
  if(timber)mat.color.multiplyScalar(Math.min(timberValue[key],dark?1.18:1))
  mat.roughness=timber&&dark ? .55 : .83
  const map=timber?grain:null
  if(mat.map!==map){mat.map=map;mat.needsUpdate=true}
 }
 if(!plain)return
 // STL parts and custom faces have no UVs. Project along the long axis
 // in local coordinates so the grain moves with each exploded part.
 root.traverse(mesh=>{
  if(!mesh.isMesh||!mesh.material.map)return
  const g=mesh.geometry,{position,normal,uv}=g.attributes
  if(uv)return
  if(!g.boundingBox)g.computeBoundingBox()
  const size=g.boundingBox.getSize(V()),upright=size.y>Math.max(size.x,size.z)
  const coords=new T.BufferAttribute(new Float32Array(position.count*2),2)
  for(let i=0;i<position.count;i++){
   const x=position.getX(i),y=position.getY(i),z=position.getZ(i)
   const u=upright?y:Math.abs(normal.getX(i))>.85?z:x
   const v=upright?x+z:Math.abs(normal.getY(i))>.75?z:y
   coords.setXY(i,u/6+.5,v/3+.5)
  }
  g.setAttribute('uv',coords)
 })
}
function footprint(cfg){
 const rect=cfg.shape==='rect', n=rect?4:+cfg.shape
 const w=cfg.width/2,d=rect?cfg.depth/2:w
 function outline(extra=0){
  if(rect)return [[w+extra,d+extra],[-w-extra,d+extra],[-w-extra,-d-extra],[w+extra,-d-extra]].map(([x,z])=>V(x,0,z))
  const r=(w+extra)/Math.cos(Math.PI/n)
  return Array.from({length:n},(_,i)=>{
   const a=Math.PI/2+(i-.5)*tau/n
   return V(r*Math.cos(a),0,r*Math.sin(a))
  })
 }
 const corners=outline(),posts=[],bays=[],cross=[]
 function line(a,b,num,angle){
  const row=[]
  for(let i=0;i<num;i++){
   const p=a.clone().lerp(b,i/num), q=a.clone().lerp(b,(i+1)/num)
   posts.push({p,angle})
   row.push([p,q])
  }
  return row
 }
 for(let j=0;j<n;j++){
  const a=corners[j],b=corners[(j+1)%n]
  bays.push(line(a,b,rect?(j%2?cfg.nz:cfg.nx):cfg.splits,Math.atan2(b.x-a.x,b.z-a.z)))
 }
 if(cfg.layout==='inner'){
  if(rect){
   for(let i=1;i<cfg.nx;i++){
    const x=w-2*w*i/cfg.nx
    cross.push([V(x,0,d),V(x,0,-d)])
    for(let j=1;j<cfg.nz;j++)posts.push({p:V(x,0,d-2*d*j/cfg.nz),angle:0})
   }
   for(let j=1;j<cfg.nz;j++){
    const z=d-2*d*j/cfg.nz
    cross.push([V(-w,0,z),V(w,0,z)])
   }
  }else{
   const inner=outline(-w*.48)
   inner.forEach((p,i)=>{
    posts.push({p,angle:i*tau/n})
    cross.push([p,inner[(i+1)%n]],[p,corners[i]])
   })
  }
 }
 return {outline,rect,w,d,n,posts,bays,cross}
}
// Equal purlin intervals from the volume 5 roof-4 study. t runs eave to ridge.
function foldLine(steps){
 const line=[1]
 for(let i=1;i<steps;i++)line.push(line[i-1]*(steps-i)/(steps-i+1)-.1/2**(i-1))
 return [...line,0].reverse()
}
// Each choice belongs to a reflection pair. Opposing side elevations share
// the same mask, and every storey uses the same axes. Only the seed varies.
function windowPlan(bays,seed=0){
 const n=bays.length
 let state=seed>>>0
 const random=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296)
 const plan=bays.map(side=>side.map(()=>null))
 for(let i=0;i<=n/2;i++){
  const count=bays[i].length
  const pairs=Math.ceil(count/2)-(i===0?1:0)
  if(!pairs)continue
  // Alternate rear groups so a shuffle changes actual openings, even on
  // a one-bay plan. The sides always retain a mirrored pair in that case.
  const rear=i===n/2
  const mandatory=Math.floor(random()*pairs)
  for(let j=0;j<pairs;j++){
   if(rear){
    if(j%2!==((pairs-1+seed)%2))continue
   }else{
    const required=i===0||i===1
    if(!(required&&j===mandatory)&&random()>.42)continue
   }
   const type=rear?'curve':i===0?'triangle':'slat'
   const width=(i===0?.68:rear?.52:.56)+.14*random()
   for(const face of new Set([i,(n-i)%n])){
    plan[face][j]=plan[face][count-1-j]={type,width}
   }
  }
 }
 return plan
}
function fenInCun(grade){return [0,.6,.55,.5,.48,.44,.4,.35,.3][grade]}
function pavilion(cfg,study=false,instructions=false){
 const plan=footprint(cfg),{rect,n}=plan
 let {outline,w,d,posts,bays,cross}=plan
 const root=new T.Group(),levels=[],batches=new Map(),raw=new Map()
 const pos=new T.Object3D(),axis=V(0,1,0)
 let group,storey=0,cut,stage=0
 // The study shares the assembly routines, but batches each course independently.
 const courses=new Map()
 function course(order,name,color,zh,en){
  if(!study){
   if(instructions)stage=order
   return
  }
  if(!courses.has(order)){
   layer(name,color)
   group.userData.order=order
   if(zh)group.userData.note=[zh,en]
   courses.set(order,group)
  }
  group=courses.get(order)
 }
 function layer(name,color){
  stage=0
  group=new T.Group()
  group.name=(storey&&floors>1?storey+'F · ':'')+name
  const [key,label]=name.split(' · ')
  group.userData={color,count:0,key,label,storey:storey&&floors>1?storey:0,title:name}
  levels.push(group)
  root.add(group)
 }
 function place(type,paint,p,x,y,z,rotation=0,part=''){
  const painted=part==='beam'||part==='lan'||type==='cube'&&paint==='deep'||type==='hua'
  const key=group.id+'-'+type+'-'+paint+'-'+part+'-'+stage+(painted?'|'+[x,y,z].map(n=>n.toFixed(5)).join(','):'')
  if(!batches.has(key))batches.set(key,{group,type,paint,part,stage,matrices:[]})
  pos.position.copy(p)
  pos.scale.set(x,y,z)
  if(typeof rotation==='number')pos.rotation.set(0,rotation,0)
  else pos.quaternion.setFromUnitVectors(axis,rotation)
  pos.updateMatrix()
  batches.get(key).matrices.push(pos.matrix.clone())
  group.userData.count++
 }
 function rod(a,b,width,depth,c,type='cube',over=0,part=''){
  const dir=b.clone().sub(a),len=dir.length()
  if(len<1e-5)return
  const mid=a.clone().lerp(b,.5)
  if(type==='cube'&&Math.abs(dir.y)<1e-6)place(type,c,mid,len+over,depth,width,-Math.atan2(dir.z,dir.x),part)
  else place(type,c,mid,width,len+over,depth,dir.normalize(),part)
 }
 function cyl(p,y,r,h,c,type='round'){place(type,c,V(p.x,y+h/2,p.z),r,h,r)}
 function face(a,b,c,m){
  const key=levels.length+'-'+m
  if(!raw.has(key))raw.set(key,{group,m,vertices:[]})
  if(a.distanceToSquared(b)<1e-12||b.distanceToSquared(c)<1e-12||a.distanceToSquared(c)<1e-12)return
  raw.get(key).vertices.push(a.x,a.y,a.z,b.x,b.y,b.z,c.x,c.y,c.z)
 }
 function quad(a,b,c,d,m){face(a,b,c,m);face(a,c,d,m)}
 const up=(p,h)=>V(p.x,h,p.z)
 function band(points,y,width,height,paint){
  if(study){
   // Cut each continuous plate at the corner and beyond the adjacent bearing.
   const start=points[cut.side]
   const reach=start.clone().sub(cut.start).dot(cut.normal)
   const end=cut.end.clone().addScaledVector(cut.normal,reach)
   end.addScaledVector(cut.along,32*fen)
   rod(up(start,y),up(end,y),width,height,paint,'cube',width*.85)
   const back=points[(cut.side+n-1)%n].clone().sub(start).normalize()
   const length=reach*Math.tan(Math.PI/n)+32*fen
   rod(up(start,y),up(start.clone().addScaledVector(back,length),y),width,height,paint,'cube',width*.85)
   return
  }
  points.forEach((a,i)=>rod(up(a,y),up(points[(i+1)%points.length],y),width,height,paint,'cube',width*.85))
 }
 function prism(pts,holes,y,h,paint){
  const vec=p=>new T.Vector2(p.x,p.z)
  const vertices=pts.concat(...holes)
  for(const tri of T.ShapeUtils.triangulateShape(pts.map(vec),holes.map(ring=>ring.map(vec)))){
   const [p,q,r]=tri.map(i=>vertices[i])
   face(up(p,y),up(q,y),up(r,y),paint)
   face(up(p,y+h),up(r,y+h),up(q,y+h),paint)
  }
  // Wind voids opposite to the perimeter for a closed section stencil.
  for(const ring of [pts,...holes.map(h=>h.slice().reverse())])ring.forEach((p,i)=>{
   const q=ring[(i+1)%ring.length]
   quad(up(p,y),up(p,y+h),up(q,y+h),up(q,y),paint)
  })
 }
 function slab(extra,y,h,paint){
  const pts=outline(extra)
  pts.forEach((p,i)=>{
   const q=pts[(i+1)%n]
   face(V(0,y+h,0),up(q,y+h),up(p,y+h),paint)
   face(V(0,y,0),up(p,y),up(q,y),paint)
   quad(up(p,y),up(p,y+h),up(q,y+h),up(q,y),paint)
  })
 }
 const factor=fenInCun(cfg.grade)/.4
 const dia=1.44*factor, floors=cfg.floors||1,enclosed=cfg.walls&&cfg.walls!=='open'
 const fen=.04*factor,jumps=cfg.jumps||1,step=30*fen,projection=jumps*step
 const wrapped=cfg.postJoint==='wrapped'
 const blockOffset=wrapped?40.5*fen:0
 const platformStep=jumps>1?step:0
 const deckOffset=Math.max(cfg.balcony?2.4:0,blockOffset+Math.max(24*fen,platformStep)+15*fen)
 const padSide=dia*1.48
 const short=Math.min(w,d),requested=short*(cfg.setback??16)/100
 const minBay=Math.min(...bays.flat().map(([a,b])=>a.distanceTo(b)))
 const inset=Math.max(0,Math.min(requested,(short-5.6)/Math.max(1,floors-1),
  short*(1-(dia+.95)/minBay)/Math.max(1,floors-1)))
 const plans=Array.from({length:floors},(_,i)=>i?footprint({...cfg,width:cfg.width-2*i*inset,depth:cfg.depth-2*i*inset}):plan)
 // Dimensions describe the enclosure. Extend the bearing line, platform
 // and roof together, keeping the original wall and stair coordinates.
 const frames=plans.map((wall,i)=>{
  const depth=cfg.porch==='all'||(!i&&cfg.porch==='ground')?(cfg.galleryDepth||4):0
  if(!depth)return wall
  const outer=footprint({...cfg,width:2*(wall.w+depth),depth:2*(wall.d+depth),layout:'rim'})
  outer.wall=wall
  outer.cross=wall.cross.slice()
  outer.bays.forEach((row,k)=>row.forEach(([p],j)=>outer.cross.push([p,wall.bays[k][j][0]])))
  outer.posts.push(...wall.posts)
  return outer
 })
 const upper=plans.at(-1)
 ;({outline,w,d,posts,bays,cross}=frames[0])
 // Reserve one shared shaft inside the smallest footprint. Keep posts and
 // the access landing clear, and report when the chosen grid is too dense.
 function locateStair(){
  const columns=plans.flatMap(p=>p.posts)
  const edges=upper.outline(-.9)
  const inside=(x,z)=>edges.every((a,i)=>{
   const b=edges[(i+1)%n]
   return (b.x-a.x)*(z-a.z)-(b.z-a.z)*(x-a.x)>=0
  })
  for(const scale of [1,.85,.7,.55])for(const rotate of [false,true]){
   const length=12*scale,width=6.6*scale
   const dx=(rotate?width:length)/2,dz=(rotate?length:width)/2
   for(let z=-upper.d+dz+.95;z<=upper.d-dz-.9;z+=.5){
    for(let x=-upper.w+dx+.95;x<=upper.w-dx-.9;x+=.5){
     const x0=x-dx,x1=x+dx,z0=z-dz,z1=z+dz
     const exitX=x0-(rotate?0:1.5*scale),exitZ=z0-(rotate?1.5*scale:0)
     if(!inside(exitX,exitZ)||!inside(x1,exitZ)||!inside(exitX,z1)||!inside(x1,z1))continue
     if(columns.some(({p})=>Math.hypot(Math.max(0,exitX-p.x,p.x-x1),Math.max(0,exitZ-p.z,p.z-z1))<dia*.79+.18))continue
     return {x0,z0,x1,z1,scale,rotate,points:[V(x0,0,z0),V(x1,0,z0),V(x1,0,z1),V(x0,0,z1)]}
    }
   }
  }
  return null
 }
 const well=floors>1&&cfg.stairs!==false?locateStair():null
 function stairs(bottom,top){
  layer('胡梯 · Interior stairs','wood')
  const {x0,z0,scale:s,rotate}=well
  const at=(x,y,z)=>V(x0+s*(rotate?z:x),y,z0+s*(rotate?x:z))
  const box=(x,y,z,l,h,w,c,part)=>place('cube',c,at(x,y,z),s*(rotate?w:l),h,s*(rotate?l:w),0,part)
  const mid=(bottom+top)/2,count=Math.ceil((top-bottom)*.6)
  const dy=(top-bottom)/(2*count),run=8.8
  box(10.35,mid-.12,3.3,3.1,.24,6.35,'wood')
  for(const second of [false,true]){
   const z=second?4.9:1.7,y=second?mid:bottom
   const x=t=>second?run*(1-t):run*t
   for(let i=0;i<count;i++){
    const h=y+(i+1)*dy
    box(x((i+.5)/count),h-.07,z,run/count+.04,.14,3,'wood','tread')
    box(x(i/count),h-dy/2,z,.11,dy,3,'ox','riser')
   }
   for(const sign of [-1,1]){
    const p=(t,h)=>at(x(t),y+t*(mid-bottom)+h,z+sign*1.46)
    rod(p(0,.04),p(1,.04),.19,.26,'ox')
    rod(p(0,2.8),p(1,2.8),.13,.13,'rail','round')
    for(let k=0;k<=4;k++)rod(p(k/4,0),p(k/4,2.8),.12,.12,'red')
   }
  }
  // Guard three sides of the opening and leave the access end clear.
  const guard=[at(0,top,0),at(12,top,0),at(12,top,6.6),at(0,top,6.6)]
  for(const p of guard)rod(p,up(p,top+2.7),.16,.16,'ox')
  for(let i=0;i<3;i++)for(const h of [1.3,2.7])rod(up(guard[i],top+h),up(guard[i+1],top+h),.12,.14,'rail')
  for(const z of [.3,6.3])rod(at(11.7,bottom,z),at(11.7,mid,z),.25,.25,'ox')
 }
 // Split horizontal framing at shaft headers, leaving the stair route open.
 function tie(a,b,width,height,paint,part){
  const draw=(p,q)=>rod(p,q,width,height,paint,'cube',0,part)
  if(!well||storey===floors)return draw(a,b)
  let lo=0,hi=1
  for(const axis of ['x','z']){
   const delta=b[axis]-a[axis],start=well[axis+'0'],end=well[axis+'1']
   if(Math.abs(delta)<1e-6){
    if(a[axis]<start||a[axis]>end)return draw(a,b)
   }else{
    const u=(start-a[axis])/delta,v=(end-a[axis])/delta
    lo=Math.max(lo,Math.min(u,v));hi=Math.min(hi,Math.max(u,v))
   }
  }
  if(lo>=hi)return draw(a,b)
  draw(a,a.clone().lerp(b,lo));draw(a.clone().lerp(b,hi),b)
 }
 let deck=1.6,bearing,stairBottom
 const center=V(0,0,0)
 const doorIndex=Math.floor((bays[0].length-1)/2)
 if(!study){
  layer('臺基 · Platform','stone')
  slab(2.25,0,.26,'shade')
  slab(2.08,.26,.24,'light')
  slab(1.9,.5,.75,'stone')
  slab(2.02,1.25,.12,'shade')
  slab(2.17,1.37,.23,'light')
  const stepWidth=Math.min(9,bays[0][0][0].distanceTo(bays[0][0][1])*.78)
  const entry=bays[0][doorIndex],front=entry[0].clone().lerp(entry[1],.5)
  for(let i=0;i<5;i++){
   place('cube',i%2?'stone':'light',V(front.x,(i+1)*.16,front.z+2.32+(4-i)*.64),stepWidth,(i+1)*.32,.68)
  }
  for(const sign of [-1,1]){
   const x=front.x+sign*(stepWidth/2+.18)
   rod(V(x,.23,d+5.28),V(x,1.77,d+2.1),.58,.55,'stone')
  }
 }
 const windows=cfg.walls==='plaster'?windowPlan(bays,cfg.windowSeed):null
 // Local x runs along the bay, local z points out of the building.
 function infill(doors,top){
  const frames=[]
  layer(doors?'門扇 · Doors':cfg.walls==='plaster'?'牆壁 · Walls':'窗牖與壁 · Windows & walls',doors?'rail':'cream')
  plans[storey-1].bays.forEach((side,i)=>side.forEach(([a,b],j)=>{
   const entry=i===0&&j===doorIndex&&(storey===1||cfg.balcony===true)
   if(entry!==doors)return
   const dir=b.clone().sub(a).normalize(),out=V(dir.z,0,-dir.x)
   const angle=-Math.atan2(dir.z,dir.x),mid=a.clone().lerp(b,.5)
   const at=(x,y,z=0)=>up(mid,deck+y).addScaledVector(dir,x).addScaledVector(out,z)
   const width=a.distanceTo(b)-dia*.92,h=top-deck-1.25*factor
   const trim=Math.min(.21,width*.08),clear=width-2*trim
   const box=(x,y,z,w,h,d,c)=>place('cube',c,at(x,y,z),w,h,d,angle)
   for(const s of [-1,1])box(s*(width-trim)/2,h/2,0,trim,h,.42,'ox')
   box(0,h-.15,0,clear,.3,.42,'red')
   box(0,.14,0,clear,.28,.42,'ox')
   if(doors){
    const gap=Math.min(clear,8,h*.78),leaf=gap/2,turn=(storey>1?-1:1)*(cfg.opening||0)*Math.PI/180
    const tall=Math.min(h-.65,10)
    if(clear>gap)for(const s of [-1,1])box(s*(clear+gap)/4,h/2,0,(clear-gap)/2,h-.6,.23,'wood')
    box(0,tall+.42,0,clear,.28,.44,'red')
    if(h>tall+.86)box(0,(h+tall+.26)/2,0,clear,h-tall-.86,.2,'deep')
    for(const s of [-1,1]){
     const hinge=at(s*leaf,.28+tall/2,.18)
     const rot=angle+s*turn
     const local=(x,z)=>hinge.clone().add(V(-s*x,0,z).applyAxisAngle(axis,rot))
     place('leaf','red',local(leaf/2,0),leaf*.99,tall,.27,rot)
     place('round','gold',local(leaf*.82,-.18),.26,.26,.26)
     for(const y of [-.41,.41])place('cube','ox',local(leaf/2,-.14).add(V(0,y*tall,0)),leaf*.99,.19,.09,rot)
    }
   }else if(cfg.walls==='plaster'){
    const formerEntry=storey>1&&!cfg.balcony&&i===0&&Math.abs(2*j+1-side.length)<=1
    const win=formerEntry?{type:'triangle',width:.7}:windows[i][j]
    if(!win){
     box(0,h/2,0,clear,h-.56,.22,'cream')
    }else{
     const head=Math.min(h-.65,10)+.42
     const high=win.type==='curve'
     const topRail=high?h-.55:head
     const sill=high?topRail-2.5:win.type==='triangle'?3.5:Math.max(3.5,head-5.8)
     const height=topRail-sill
     const kind=win.type==='triangle'&&height<4?'slat':win.type
     const span=clear*win.width,rail=Math.min(.23,span*.1)
     // Leave a real opening in the plaster, including on the inside face.
     const wall=(x,w,lo,hi)=>{if(hi>lo)box(x,(lo+hi)/2,0,w,hi-lo,.22,'cream')}
     wall(0,clear,.28,sill)
     wall(0,clear,topRail,h-.3)
     for(const sign of [-1,1])wall(sign*(clear+span)/4,(clear-span)/2,sill,topRail)
     frames.push(()=>{
      for(const sign of [-1,1])box(sign*span/2,(sill+topRail)/2,0,rail,height,.32,'ox')
      box(0,topRail,0,span+rail,.28,.38,'red')
      box(0,sill,0,span+rail*1.6,.26,.44,'red')
      box(0,sill-.16,0,span+rail*1.6,.06,.45,'gold')
      const inner=span-rail,bar=kind==='triangle'?height*.056:.2
      const count=Math.max(1,Math.floor((inner-.1)/(bar+.1)))
      const pitch=inner/(count+1)
      for(let k=1;k<=count;k++){
       const x=(k-(count+1)/2)*pitch
       const width=Math.min(pitch*.87,kind==='curve'?.27:bar)
       place(kind,'ox',at(x,(sill+topRail)/2),width,height-.24,kind==='triangle'?width/2:.07,angle)
      }
     })
    }
    box(0,.76,0,clear,.96,.3,'wood')
   }else{
    const sill=Math.min(2.6,h*.29),tall=h-sill-.36
    box(0,sill/2,0,clear,sill-.09,.25,'ox')
    box(0,sill,0,clear,.25,.48,'red')
    box(0,sill-.16,0,clear,.06,.5,'gold')
    const count=Math.max(1,Math.round(clear/2.75))
    for(let k=0;k<count;k++){
     const x=clear*((k+.5)/count-.5)
     place('lattice-double','wood',at(x,sill+tall/2,.04),clear/count,tall,.22,angle)
     box(x,sill/2,0,clear/count*.87,sill*.64,.31,'red')
    }
   }
  }))
  if(frames.length){
   layer('欞窗 · Barred windows','wood')
   frames.forEach(draw=>draw())
  }
 }
 // Project along the wall normal. One jump is measured between block centres.
 const fascia=30*fen,capSeat=(60+27*(jumps-1))*fen
 let rim,sets,panelSpans,perimeter
 const armType=cfg.arm||'xia'
 const firstAng=jumps===1?1:2
 const inclined=j=>armType!=='hua'&&j>=firstAng
 const fill=cfg.infill||'plaster'
 function layoutSets(){
 rim=outline(projection)
 sets=[];panelSpans=[];perimeter=bays.flat().length
 // Split bays at the infill brackets. Reduce their count where arms would collide.
 bays.forEach((side,i)=>side.forEach(([a,b],j)=>{
  const length=a.distanceTo(b),dir=b.clone().sub(a).normalize()
  const normal=V(dir.z,0,-dir.x)
  const middle=2*j+1===side.length
  const extra=Math.max(0,Math.min(middle?2:1,Math.floor(length/(74*fen))-1))
  for(let k=0;k<=extra;k++){
   const p=a.clone().lerp(b,k/(extra+1))
   panelSpans.push([p,a.clone().lerp(b,(k+1)/(extra+1)),normal])
   sets.push({p,normal,corner:!k&&!j?i:-1,between:k>0})
  }
 }))
 }
 function selectPair(top){
  let i=sets.findIndex((set,k)=>set.corner>=0&&sets[k+1]?.corner===-1)
  const example=i<0
  if(example)i=0
  const first=sets[i],side=first.corner,normal=first.normal
  const start=first.p,end=example?start.clone().lerp(sets[1].p,.5):sets[i+1].p
  const along=end.clone().sub(start).normalize()
  cut={start,end,along,normal,side,example,top}
  sets=[first,example?{p:end,normal,corner:-1,between:true}:sets[i+1]]
  panelSpans=[[start,end,normal]]
 }
 function brackets(top){
  const seat=top+capSeat,wallSeat=top+33*fen
  bearing=seat+fascia
  if(!study)layer('斗栱 · Bracket sets','wood')
  function piece(id,c,p,y,angle){
   if(study||instructions){
    if(id==='hua')stage=11
    if(id==='lu'||id==='lu-corner')course(2,'櫨枓 · Base blocks','deep','角柱上的大櫨枓承托三向出跳，另一枓承托正身鋪作。','The larger corner block supports three directions. The other carries the straight set.')
    if(id==='nidao')course(3,'泥道栱 · Wall-line arm','rail','沿牆線橫置，與出跳構件相交。','This arm runs along the wall and crosses the projecting work.')
    if(id==='san'&&y===27)course(4,'散枓 · Wall blocks','gold','承托泥道栱兩端上方的橫材。','Small blocks transfer the load at both ends of the wall-line arm.')
    if(id==='jiao')course(12+10*((y-33)/27),'交互枓 · Crossing blocks · '+(1+(y-33)/27),'jade','在出跳處承托交叉的栱。','These blocks seat the crossing arms at each projection.')
    if(id==='ling')crossCourse(1+(y-39)/27)
    if(id==='san'&&y>=54)course(14+10*((y-54)/27),'散枓 · Bearing blocks · '+(1+(y-54)/27),'gold','小枓分布在栱端與轉角，承托上方橫材。','Blocks at the arm ends and corner carry the timbers above.')
   }
   place(id,c,up(p,top+y*fen),factor,factor,factor,angle)
  }
  function crossCourse(j){
   course(10*j+3,'令栱 · Transverse arms · '+j,'wood','橫栱與斜向構件在轉角相接。','The transverse arms meet the diagonal work at the corner.')
  }
  function armCourse(j){
   course(10*j+1,(inclined(j)?armType==='xia'?'下昂 · Descending arm':'批竹昂 · Pointed arm':'華栱 · Projecting arm')+' · '+j,'rail',
    '向外出跳，將承托點移向屋檐。','These arms carry the bearing point outward toward the eaves.')
  }
  function projecting(start,tip,j,angle,stretch=1){
   armCourse(j)
   const y=33+27*(j-1)
   if(!inclined(j)){
    place('hua',stretch===1?'wood':'rail',up(start,top+(y-21)*fen),factor*stretch,factor,factor,angle)
    return
   }
   place(armType+'-'+j,'rail',up(tip,top+y*fen),factor*stretch,factor,factor,angle)
   const dir=tip.clone().sub(start).normalize()
   course(10*j,'華頭子與昂座 · Arm seats · '+j,'wood','昂下的承托木件。','The short head and seat support the inclined arm.')
   if(j===firstAng){
    const cradle=start.clone().addScaledVector(dir,8*fen*stretch)
    place('huatou','wood',up(cradle,top+(y-20)*fen),factor*stretch,factor,factor,angle)
   }
   // Simplified bearing at the previous seat. The sloping mortise is omitted.
   place('cube','wood',up(start,top+(y-9)*fen),10*fen,14*fen,10*fen,angle)
  }
  function arms(p,out,levels,corner){
   const angle=Math.atan2(-out.z,out.x),along=V(-out.z,0,out.x)
   const at=(distance,lateral=0)=>p.clone().addScaledVector(out,distance*fen).addScaledVector(along,lateral*fen)
   for(let j=1;j<=levels;j++){
    const y=33+27*(j-1),x=j*30
    projecting(at(x-30),at(x),j,angle)
    piece('jiao','jade',at(x),y,angle)
    // A transverse arm crosses the next projecting arm at the same block.
    piece('ling','wood',at(x),y+6,angle+Math.PI/2)
    for(const s of [-1,1]){
     if(!corner||s===corner)piece('san','gold',at(x,s*29),y+21,angle)
    }
   }
   if(!corner){
    piece('nidao','rail',p,12,angle+Math.PI/2)
    for(const s of [-1,1])piece('san','gold',at(0,s*25),27,angle)
   }
  }
  for(const {p,normal,corner,between} of sets){
   if(corner>=0)continue
   piece('lu',between?'jade':'deep',p,0,Math.atan2(-normal.z,normal.x))
   arms(p,normal,jumps,false)
  }
  // Interior columns carry the cross beams, with no external overhang.
  if(!study)for(const {p,angle} of posts.slice(perimeter)){
   for(const [id,x,z,y,rotation] of joint){
    const q=V(x*fen,0,-z*fen).applyAxisAngle(axis,angle).add(p)
    piece(id,({lu:'deep',san:'gold',jiao:'jade',hua:'wood',nidao:'rail',ling:'wood'})[id],q,y,angle+rotation*Math.PI/180)
   }
   if(instructions)stage=10*jumps+4
   for(const s of [-1,1]){
    const q=V(s*step,0,0).applyAxisAngle(axis,angle).add(p)
    rod(up(q,top+54*fen),up(q,seat+10*fen),10*fen,10*fen,'ox')
   }
   const v=V(step,0,0).applyAxisAngle(axis,angle)
   rod(up(p.clone().sub(v),seat+10*fen),up(p.clone().add(v),seat+10*fen),12*fen,20*fen,'wood')
  }
  if(!study)layer('轉角鋪作 · Corner sets','jade')
  for(const {p,normal,corner} of sets){
   if(corner<0)continue
   const previous=bays[(corner+n-1)%n][0]
   const v=previous[1].clone().sub(previous[0]).normalize()
   const other=V(v.z,0,-v.x)
   piece('lu-corner','deep',p,0,Math.atan2(-normal.z,normal.x))
   arms(p,normal,jumps,1)
   arms(p,other,jumps,-1)
   // Measure the diagonal from the actual miter (sqrt(2) for a rectangle).
   const delta=rim[corner].clone().sub(p)
   const angle=Math.atan2(-delta.z,delta.x),stretch=delta.length()/projection
   for(let j=0;j<jumps;j++){
    const start=p.clone().addScaledVector(delta,j/jumps)
    const tip=p.clone().addScaledVector(delta,(j+1)/jumps)
    const y=12+27*j
    projecting(start,tip,j+1,angle,stretch)
    piece('jiao','jade',tip,y+21,angle)
    crossCourse(j+1)
    // Connect the two side stacks to the diagonal at every jump.
    for(const edge of [normal,other]){
     const dir=delta.clone().addScaledVector(edge,-projection).multiplyScalar((j+1)/jumps)
     if(dir.length()>36*fen){
      const first=tip.clone().sub(dir)
      rod(up(first,top+(y+34.5)*fen),up(tip,top+(y+34.5)*fen),10*fen,15*fen,'wood','cube',10*fen)
     }
    }
    place('cube','wood',up(tip,top+(y+34.5)*fen),10*fen,15*fen,10*fen,angle)
    piece('san','gold',tip,y+42,angle)
   }
  }
  if(fill!=='open'){
   if(study)course(5,fill==='wood'?'栱眼壁版 · Timber panel':'栱眼壁 · Earthen plaster',fill==='wood'?'wood':'cream')
   else layer(fill==='wood'?'栱眼壁版 · Timber panels':'栱眼壁 · Earthen plaster',fill==='wood'?'wood':'cream')
   for(const [a,b,out] of panelSpans){
    const inset=p=>up(p,(top+wallSeat)/2).addScaledVector(out,-5*fen)
    const p=inset(a),q=inset(b)
    rod(p,q,.12,wallSeat-top,fill==='wood'?'wood':'cream','cube',.05)
    if(fill==='wood')place('cube','ox',p,.17,wallSeat-top,.17,0,'batten')
   }
  }
  if(study)course(10*jumps+4.5,'柱頭方 · Wall plates','deep','沿柱列連接兩組鋪作。','These horizontal timbers tie the two sets together along the wall.')
  else layer('梁栿 · Cross beams','wood')
  band(outline(),wallSeat+7.5*fen,10*fen,15*fen,'deep')
  // Build the head of the wall up to the underside of the transverse beams.
  const tieBase=wallSeat+15*fen
  band(outline(),(tieBase+seat)/2,9*fen,seat-tieBase,'rail')
  for(let j=1;j<jumps;j++)band(outline(),tieBase+27*j*fen,10*fen,9*fen,'deep')
  band(outline(),seat+15*fen,12*fen,30*fen,'deep')
  band(outline(),seat+2*fen,13*fen,3*fen,'gold')
  course(10*jumps+5,'梁栿 · Cross beams','wood','短樑從柱列向外伸至檐方。','The short beams extend from the column line to the eaves beam.')
  const beam=(a,b)=>tie(up(a,seat+12*fen),up(b,seat+12*fen),12*fen,24*fen,'wood','beam')
  if(!study){
   if(!rect||frames[storey-1].wall)for(const [a,b] of cross)beam(a,b)
   for(let i=0;i<n/2;i++){
    for(const [a] of bays[i]){
     const opposite=rect?(i===0?V(a.x,0,-a.z):V(-a.x,0,a.z)):a.clone().negate()
     if(!rect||a!==bays[i][0][0])beam(a,opposite)
    }
   }
  }
  for(const {p,normal,corner} of sets){
   beam(p,p.clone().addScaledVector(normal,projection))
   if(corner>=0){
    const previous=rim[(corner+n-1)%n]
    const v=rim[corner].clone().sub(previous).normalize()
    beam(p,p.clone().addScaledVector(V(v.z,0,-v.x),projection))
   }
  }
  if(!study){
   // A central transverse tie under each pair of opposed roof slopes.
   for(let i=0;i<n/2;i++){
    const mid=rim[i].clone().lerp(rim[i+1],.5)
    beam(mid,mid.clone().negate())
   }
   if(well&&storey<floors){
    well.points.forEach((p,i)=>{
     const q=well.points[(i+1)%4]
     rod(up(p,seat+12*fen),up(q,seat+12*fen),.27,24*fen,'ox')
    })
   }
  }
  if(!study)layer('橑檐方 · Eaves beam','deep')
  for(let j=1;j<jumps;j++){
   course(10*j+6,'挑檐橫材 · Intermediate ties · '+j,'jade','連接同一跳的兩組鋪作。','This tie links the two sets at the same projection.')
   const line=outline(step*j),base=top+(60+27*(j-1))*fen
   band(line,base+7.5*fen,10*fen,15*fen,'jade')
   band(line,base+2*fen,11*fen,2*fen,'gold')
  }
  course(10*jumps+6,'橑檐方 · Eaves beam','deep')
  band(rim,seat+fascia/2,10*fen,fascia,'deep')
  band(rim,seat+4*fen,11*fen,2*fen,'gold')
  band(rim,bearing-3*fen,11*fen,4*fen,'jade')
 }
 // Volume 4, 平坐. Dimensions here are in modular fen converted to chi.
 // Keep one projection for two/three-step eaves, none for a one-step eave.
 function platform(){
  const base=bearing,cap=base+15*fen,block=cap+15*fen
  const landing=block+(platformStep?39:33)*fen
  const rim=outline(blockOffset),outer=outline(blockOffset+(platformStep||24*fen))
  const sill=22.5*fen
  const inner=posts.slice(perimeter)
  const square=(p,r)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,z])=>V(p.x+x*r,0,p.z+z*r))
  layer('搭頭木 · Platform ties','wood')
  band(outline(),base+7.5*fen,30*fen,15*fen,'wood')
  for(const {p} of inner)place('cube','wood',up(p,base+7.5*fen),45*fen,15*fen,45*fen)
  // Stations on the outer cap. In the wrapped arrangement a corner has
  // one common block and one additional block along each adjoining side.
  const stations=[]
  bays.forEach((row,i)=>{
   const next=(i+1)%n,a=rim[i],b=rim[next],length=a.distanceTo(b)
   const dir=b.clone().sub(a).normalize(),out=V(dir.z,0,-dir.x)
   const flank=Math.min(40*fen,length/3)
   const distances=[0]
   if(wrapped)distances.push(flank,length-flank)
   for(let j=1;j<row.length;j++){
    const x=blockOffset*Math.tan(Math.PI/n)+j*row[0][0].distanceTo(row[0][1])
    if(!wrapped||distances.every(v=>Math.abs(x-v)>=33*fen))distances.push(x)
   }
   for(const x of distances){
    const corner=x===0
    const p=a.clone().addScaledVector(dir,x)
    const angle=Math.atan2(-out.z,out.x)
    stations.push({p,out,angle,corner,i})
    if(wrapped){
     const start=corner?row[0][0]:p.clone().addScaledVector(out,-blockOffset)
     rod(up(start,base+7.5*fen),up(p,base+7.5*fen),18*fen,15*fen,'wood','cube',32*fen)
    }
   }
  })
  if(wrapped||inner.length){
   layer('柱腳方 · Mortised sills','deep')
   // Continuous 45 × 30 fen perimeter sill. Leave the bottom solid and
   // cut the upper 10 fen to receive a 12-fen square tenon.
   function socket(border,voids,feet){
    prism(border,voids,cap,20*fen,'deep')
    prism(border,voids.concat(feet.map(({p})=>square(p,6*fen))),cap+20*fen,10*fen,'deep')
   }
   if(wrapped)socket(outline(sill),[outline(-sill)],posts.slice(0,perimeter))
   for(const post of inner)socket(square(post.p,sill),[],[post])
  }
  layer('普拍方 · Continuous cap','rail')
  band(rim,cap+7.5*fen,36*fen,15*fen,'rail')
  layer('平坐鋪作 · Platform brackets','jade')
  for(const {p,corner,angle,out,i} of stations){
   place(corner?'lu-corner':'lu','deep',up(p,block),factor,factor,factor,angle)
   const arm=(normal,rotation)=>{
    if(!platformStep){
     const back=wrapped?18:29
     const mid=p.clone().addScaledVector(normal,(29-back)*fen/2)
     place('cube','wood',up(mid,block+22.5*fen),(29+back)*fen,21*fen,10*fen,rotation)
    }else{
     place(wrapped?'platform-hua':'hua','wood',up(p,block+12*fen),factor,factor,factor,rotation)
     const tip=p.clone().addScaledVector(normal,platformStep)
     place('jiao','gold',up(tip,block+33*fen),factor,factor,factor,rotation)
    }
   }
   arm(out,angle)
   if(corner){
    const prev=rim[(i+n-1)%n],dir=p.clone().sub(prev).normalize()
    arm(V(dir.z,0,-dir.x),angle+tau/n)
   }else if(platformStep&&!wrapped){
    place('nidao','rail',up(p,block+12*fen),factor,factor,factor,angle+Math.PI/2)
   }else{
    place('cube','rail',up(p,block+19.5*fen),32*fen,15*fen,10*fen,angle+Math.PI/2)
   }
  }
  layer('鋪版方 · Deck joists','wood')
  band(outer,landing+7.5*fen,10*fen,15*fen,'deep')
  const edge=outline(deckOffset-5*fen)
  band(edge,landing+7.5*fen,10*fen,15*fen,'wood')
  for(let i=0;i<n;i++){
   const next=(i+1)%n
   const count=Math.ceil(edge[i].distanceTo(edge[next])/(75*fen))
   for(let j=0;j<count;j++){
    const at=line=>up(line[i].clone().lerp(line[next],j/count),landing+7.5*fen)
    rod(at(outer),at(edge),10*fen,15*fen,'wood')
   }
  }
  if(well)band(well.points,landing+7.5*fen,10*fen,15*fen,'deep')
  const surface=landing+15*fen
  // A schematic lining at the upper post line, behind the exposed blocks.
  // Vol. 4 specifies edge boards but gives no full-height enclosure detail.
  if(fill!=='open'){
   const seat=wrapped?cap+30*fen:block
   const paint=fill==='wood'?'wood':'cream'
   layer(fill==='wood'?'平坐壁版 · Platform boards':'平坐泥壁 · Platform plaster',paint)
   const inset=12*fen
   prism(outline(-inset),[outline(-inset-.12)],seat,surface-seat,paint)
  }
  layer('樓板 · Floor deck','wood')
  const holes=well?[well.points]:[]
  // Cut round post openings through the deck. Retain a continuous diagram
  // for impossible grids with overlapping posts (already flagged in the UI).
  const holesFit=posts.every(({p},i)=>posts.slice(i+1).every(q=>p.distanceTo(q.p)>dia+.02))
  if(holesFit)for(const {p} of posts)holes.push(Array.from({length:32},(_,k)=>{
   const a=tau*k/32,r=dia/2+.008
   return V(p.x+r*Math.cos(a),0,p.z+r*Math.sin(a))
  }))
  prism(outline(deckOffset),holes,surface,.4,'wood')
  deck=surface+.4
  band(outline(deckOffset),deck-.2,.23,.4,'red')
  band(outline(deckOffset),deck-.08,.25,.08,'gold')
  // Keep the hidden roots attached to their own layer for inspection.
  layer(wrapped?'纏柱造 · Tenoned feet':'叉柱造 · Forked feet','ox')
  for(const [i,{p,angle}] of posts.entries()){
   const fork=!wrapped&&i<perimeter
   const shoulder=fork?block+33*fen:cap+30*fen
   if(fork){
    place('fork-foot','ox',up(p,block+20*fen),fen,13*fen,fen,angle)
   }else{
    place('cube','ox',up(p,cap+25*fen),12*fen,10*fen,12*fen)
   }
   cyl(p,shoulder,dia,deck-shoulder,'red')
  }
 }
 for(storey=1;storey<=floors;storey++){
  ;({outline,w,d,posts,bays,cross}=frames[storey-1])
  const wall=frames[storey-1].wall
  layoutSets()
  if(storey>1){
   stairBottom=deck
   platform()
  }
  const seat=storey===1?deck+.55+.4*factor:deck,top=seat+cfg.height
  if(study)selectPair(top)
  if(!study){
   if(storey===1)for(const {p} of posts){
    place('cube','shade',up(p,deck+.13),padSide,.26,padSide)
    cyl(p,deck+.26,dia*1.38,.29,'light','cone')
    place('base','stone',up(p,deck+.55),factor,factor,factor)
   }
   if(storey>1&&well)stairs(stairBottom,deck)
   layer('鉤闌 · Railings','rail')
   if(cfg.rails&&(wall||(storey===1?!enclosed:cfg.balcony)))bays.forEach((side,i)=>side.forEach(([a,b],j)=>{
    if(storey===1&&!i&&j===doorIndex)return
    if(storey>1){
     const rim=outline(deckOffset-.14),v=rim[i],u=rim[(i+1)%n]
     a=v.clone().lerp(u,j/side.length);b=v.clone().lerp(u,(j+1)/side.length)
     cyl(a,deck,.35,2.95,'ox');cyl(a,deck+2.95,.39,.28,'gold','ball')
    }
    const len=a.distanceTo(b),count=Math.max(2,Math.round(len/2.8))
    for(const [h,thick,c] of [[.36,.32,'ox'],[1.78,.21,'rail'],[1.94,.08,'gold'],[2.65,.23,'rail']])
     rod(up(a,deck+h),up(b,deck+h),.31,thick,c)
    for(let k=1;k<count*3;k++){
     const p=a.clone().lerp(b,k/(count*3))
     const large=k%3===0
     place('cube',large?'ox':'rail',up(p,deck+(large?1.53:1.04)),large?.23:.115,large?2.24:1.4,large?.23:.115)
     if(large)place('cube','gold',up(p,deck+2.46),.38,.18,.38)
    }
   }))
   if(enclosed){infill(false,top);infill(true,top)}
  }
  if(study)course(0,'角柱 · Corner column','red','首層角柱承托轉角鋪作。','The first-floor corner post carries the corner set.')
  else layer(wall?'廊柱 · Outer columns':'柱 · Columns','red')
  for(const [i,{p}] of (study?[{p:cut.start}]:posts).entries()){
   if(wall&&i===perimeter)layer('柱 · Columns','red')
   place('hall-post','red',up(p,seat),factor,cfg.height/7.2,factor)
   for(const [y,h,c] of [[seat,.23,'ox'],[seat+.22,.07,'gold'],[top-1.05,.075,'gold'],[top-.95,.76,'ox'],[top-.19,.17,'gold']])
    cyl(p,y,dia*1.05,h,c)
  }
  if(study)course(1,'闌額 · Lintels','jade')
  else layer('闌額 · Lintels','jade')
  const spans=study?[[cut.start,cut.end.clone().addScaledVector(cut.along,18*fen)]]:[...bays.flat(),...(wall?wall.bays.flat():[]),...cross]
  for(const [a,b] of spans){
   for(const [offset,width,height,c] of [[-.68,.68,.98,'deep'],[-1.2,.73,.1,'gold'],[-.17,.84,.15,'wood'],[-.045,.9,.09,'gold'],[-.7,.71,.22,'jade']])
    tie(up(a,top+offset*factor),up(b,top+offset*factor),width*factor,height*factor,c,c==='deep'?'lan':'')
  }
  brackets(top)
  if(study)break
  // The enclosed wall inside a gallery has its own head infill. Stop at
  // the underside of the cross beams and leave the column ties independent.
  if(wall&&enclosed&&fill!=='open'){
   const timber=fill==='wood'
   layer(timber?'內圈額上壁版 · Inner wall-head boards':'內圈額上泥壁 · Inner wall-head plaster',timber?'wood':'cream')
   band(wall.outline(),top+capSeat/2,.25,capSeat,timber?'wood':'cream')
  }
  if(storey<floors)roof(true)
 }
 storey=0
 if(!study)roof(false)
 function roof(apron){
 // Each lower apron ends at the bases of the next tier's short posts.
 const span=Math.min(w,d),offset=projection+cfg.eaves
 const folded=!apron&&rect&&cfg.tiers===1&&cfg.profile==='fold'
 const ordinates=foldLine(4)
 const slope=apron?.5:folded?2/3:cfg.pitch/100
 for(let tier=0;tier<(apron?1:cfg.tiers);tier++){
  const last=!apron&&tier===cfg.tiers-1
  const ring=(span+projection)*Math.pow(.68,tier)
  const eave=ring+cfg.eaves*Math.pow(.76,tier)
  const inner=apron?Math.min(frames[storey].w,frames[storey].d):last?0:ring*.68
  // The end slopes stop at the gable sill. The long slopes then
  // continue to the ridge at constant width.
  const xie=last&&rect&&cfg.roof==='xie'
  const run=xie?d+eave-span:eave-inner
  const half=w+eave-span,stop=xie?Math.max((eave-ring)/run,Math.min(.36,half*.48/run)):1
  const gableX=half-run*stop,foldSpan=xie?d+projection:ring
  const height=(folded?foldSpan:run)*slope
  const support=(eave-ring)/run
  function rise(t){
   if(!folded)return height*(.5*t+.5*t*t)
   const x=4*(1-(1-t)*run/foldSpan)
   const j=Math.max(0,Math.min(3,Math.floor(x)))
   return height*(ordinates[j]+(ordinates[j+1]-ordinates[j])*(x-j))
  }
  // Seat the underside of the rafter on the eaves beam. Curve only the
  // projecting tail upward at the corners, keeping the bearing line level.
  const base=bearing+.44-rise(support)
  const elevation=t=>base+rise(t)
  const start=outline(eave-span),finish=outline(inner-span)
  const lift=Math.min(2.15,eave*.13)*cfg.lift/100
  const panels=[]
  layer(apron?'腰椽 · Apron rafters':'椽架 · Roof frame '+(tier+1),'wood')
  // Keep each curved rafter as one member even though it uses several rods.
  group.userData.rafters=[]
  for(let side=0;side<n;side++){
   const next=(side+1)%n, a=start[side],b=start[next],c=finish[side],f=finish[next]
   const length=a.distanceTo(b),endLength=c.distanceTo(f)
   const endPanel=xie&&side%2===1,maxT=endPanel?stop:1
   function point(s,t,dy=0){
    const p=a.clone().lerp(b,s)
    if(xie){
     p.x*=1-run*Math.min(t,stop)/half
     p.z*=1-t
    }else p.lerp(c.clone().lerp(f,s),t)
    p.y=elevation(t)+lift*Math.pow(Math.abs(2*s-1),4)*Math.pow(Math.max(0,1-t/support),3)+dy
    return p
   }
   // A fixed lateral offset keeps rafter and tile courses parallel until the hip.
   function course(u,t,dy=0){
    const len=xie?length-2*run*Math.min(t,stop):length*(1-t)+endLength*t
    return point(len<.0001?.5:.5+u/len,t,dy)
   }
   function limit(u){
    const cutoff=(length-2*Math.abs(u))/(xie?2*run:length-endLength)
    return cutoff>=stop?maxT:cutoff
   }
   panels.push({maxT,length,point,course,limit})
   const rafterCount=Math.ceil(length/.88)
   for(let k=0;k<rafterCount;k++){
    const u=length*((k+.5)/rafterCount-.5),tmax=limit(u)
    const cuts=[0,...(support<tmax?[support]:[]),tmax]
    for(let j=1;j<5;j++)cuts.push(tmax*j/5)
    cuts.sort((a,b)=>a-b)
    let lengthAlong=0
    for(let j=1;j<cuts.length;j++){
     const aa=course(u,cuts[j-1],-.29),bb=course(u,cuts[j],-.29)
     lengthAlong+=aa.distanceTo(bb)
     rod(aa,bb,.3,.3,'wood','round',.06,'rafter')
    }
    group.userData.rafters.push({point:course(u,tmax/2,-.29),length:lengthAlong,path:cuts.map(t=>course(u,t,-.29))})
    rod(course(u,0,-.29),course(u,.02,-.29),.255,.255,'rafterEnd','round',.07,'rafter')
   }
   for(let k=0;k<8;k++){
    rod(point(0,k*stop/8,-.33),point(0,(k+1)*stop/8,-.33),.46,.46,'ox','cube',.13)
   }
   const purlins=[.25,.5,.75].map(x=>support+(1-support)*x)
   const tieY=tier===0?bearing-6*fen:bearing
   if(tier>0&&side<n/2){
    const mid=point(.5,support)
    rod(up(mid,bearing-.18),up(mid.clone().negate(),bearing-.18),.5,.36,'wood')
   }
   for(const t of purlins){
    if(t>maxT)continue
    const tuck=xie&&!endPanel&&t>=stop?-.24:0
    rod(point(0,t,-.59),point(1,t,-.59),.36,.36,'ox','round',tuck,'purlin')
    const head=point(.5,t,-.72)
    if(head.y>tieY)rod(up(head,tieY),head,.38,.38,'wood')
   }
   if(tier===0){
    // Close the wall head up to the rafters along the column line.
    const wallT=Math.min(maxT,offset/run)
    const railY=elevation(wallT)-.44
    const a=outline()[side],b=outline()[next]
    if(railY>bearing)rod(up(a,(railY+bearing)/2),up(b,(railY+bearing)/2),10*fen,railY-bearing,'ox','cube',10*fen)
   }
  }
  if(last){
   const a=panels[0].point(0,1,-.59),b=panels[0].point(1,1,-.59)
   const end=panels[1].point(1,1,-.59)
   const c=a.distanceTo(b)>.01?b:end
   rod(a,c,.4,.4,'ox','round',xie?-.24:0,'purlin')
   const head=a.clone().lerp(c,.5)
   rod(up(head,tier===0?bearing-6*fen:bearing),head,.5,.5,'wood')
  }
  layer(apron?'纏腰 · Interfloor eaves':'屋面 · Roof '+(tier+1),'cap')
  const tileLines=group.userData.tileLines=[]
  for(const {point,course,limit,length,maxT} of panels){
   const count=Math.ceil(length/.53),spacing=length/count
   const samples=folded?[0,...Array.from({length:17},(_,i)=>1-(1-i/16)*foldSpan/run)]:Array.from({length:15},(_,i)=>i/14)
   const rows=[...new Set([...samples,stop,support])].filter(t=>t<=maxT).sort((a,b)=>a-b)
   for(let j=0;j<24;j++){
    const s=j/24,r=(j+1)/24
    for(let k=0;k<rows.length-1;k++){
     const t=rows[k],u=rows[k+1]
     quad(point(s,t),point(r,t),point(r,u),point(s,u),'roof')
     quad(point(s,t,-.14),point(s,u,-.14),point(r,u,-.14),point(r,t,-.14),'wood')
    }
    quad(point(s,0),point(s,0,-.16),point(r,0,-.16),point(r,0),'edge')
    rod(point(s,0,-.23),point(r,0,-.23),.2,.23,'deep','cube',.05)
    rod(point(s,0,-.38),point(r,0,-.38),.23,.075,'gold','cube',.045)
   }
   for(let i=0;i<count;i++){
    const u=(i+.5)*spacing-length/2,end=limit(u)
    const ribs=Math.max(2,Math.ceil(end*run/.9))
    for(let j=0;j<ribs;j++){
     const t=j/ribs*end,v=(j+1)/ribs*end
     for(let k=0;k<4;k++){
      const roll=(a,b)=>course(u+Math.cos(a*Math.PI/4)*.115,b,.022+Math.sin(a*Math.PI/4)*.115)
      const start=roll(k,t),end=roll(k,v)
      if(k===2)tileLines.push(start.x,start.y,start.z,end.x,end.y,end.z)
      quad(start,roll(k+1,t),roll(k+1,v),end,'cap')
     }
    }
    rod(course(u,0,.01),course(u,.015,.01),.27,.27,'ridge','round',.095)
   }
   const hip=t=>point(0,t,.19+.34*Math.pow(1-t,12))
   for(let i=0;i<18;i++){
    rod(hip(i*stop/18),hip((i+1)*stop/18),.46,.46,'ridge','round',.08)
    rod(hip(i*stop/18).add(V(0,-.22,0)),hip((i+1)*stop/18).add(V(0,-.22,0)),.53,.42,'edge','cube',.08)
   }
   const tip=hip(0)
   cyl(tip,tip.y-.1,.48,.47,'finial','ball')
  }
  if(!last){
   layer(apron?'承座 · Deck supports':'腰簷 · Upper supports '+(tier+1),'red')
   const rim=outline(inner-span),y=base+height
   band(rim,y+.17,.52,.4,'ox')
   const neck=apron?.78:2.05
   if(apron){
    band(rim,y+.46,.55,.64,'deep')
    band(rim,y+.66,.59,.08,'gold')
    for(const {p} of frames[storey].posts){
     rod(up(p,bearing-.1),up(p,y+neck),.52,.52,'wood')
    }
    bearing=y+neck
    continue
   }
   for(let i=0;i<n;i++){
    const a=rim[i],b=rim[(i+1)%n],count=Math.ceil(a.distanceTo(b)/.67)
    rod(up(a,y+1.04),up(b,y+1.04),.14,1.7,'deep')
    for(let j=0;j<count;j++)place('cube',j%6?'wood':'rail',up(a.clone().lerp(b,j/count),y+1),.23,2,.23)
    cyl(a,y,.76,neck,'red')
   }
   band(rim,y+1.78,.54,.15,'gold')
   band(rim,y+1.95,.63,.2,'red')
   bearing=y+neck
  }
  if(last){
   const y=base+height, corners=outline(-span)
   const a=xie?V(gableX,0,0):corners[0],b=xie?V(-gableX,0,0):corners[2]
   if(a.distanceTo(b)>.1){
    rod(up(a,y+.15),up(b,y+.15),.8,.68,'ridge','cube',.55)
    rod(up(a,y+.54),up(b,y+.54),.68,.68,'edge','round',.54)
    for(const p of [a,b]){
     cyl(p,y+.4,.85,1.05,'ridge','cone')
     cyl(p,y+1.4,.43,.5,'finial','ball')
    }
   }else{
    for(const [off,r,h,m,type] of [[0,1.8,.55,'ridge','round'],[.55,1.35,.45,'finial','cone'],[.95,1.05,1.12,'finial','ball'],[2,.6,.45,'gold','cone'],[2.42,.32,.65,'finial','cone']])
     cyl(center,y+off,r,h,m,type)
   }
  }
  if(xie){
   layer('山花 · Gable ends','gable')
   const sill=elevation(stop),halfBase=run*(1-stop)
   for(const sign of [-1,1]){
    const g=(z,y,offset=0)=>V(sign*(gableX+offset),y,z)
    rod(g(-halfBase,sill+.1),g(halfBase,sill+.1),.45,.3,'ridge')
    for(const side of [-1,1]){
     const edge=(t,dy=0,offset=0)=>g(side*run*(1-t),elevation(t)+dy,offset)
     for(let i=0;i<20;i++){
      const t=stop+(1-stop)*i/20,u=stop+(1-stop)*(i+1)/20
      // Clear the purlin end caps and wind both halves toward the exterior.
      const a=edge(side===sign?u:t,0,.03),b=edge(side===sign?t:u,0,.03)
      quad(up(a,sill),a,b,up(b,sill),'gable')
      rod(edge(t,.15),edge(u,.15),.48,.48,'ridge','round',.05)
      rod(edge(t,-.14),edge(u,-.14),.35,.35,'ox','round',.05)
      if(i>=3)rod(edge(t,-.31),edge(u,-.31),.16,.16,'gold','round',.04)
     }
    }
    const radius=(height+base-sill)*.22
    for(const scale of [1,.56]){
     const pts=Array.from({length:5},(_,i)=>g(Math.sin(i*Math.PI/2)*radius*scale,sill+radius*(1.6+Math.cos(i*Math.PI/2)*scale),.07))
     for(let i=0;i<4;i++)rod(pts[i],pts[i+1],radius*.1,radius*.1,'gold','round',.04)
    }
   }
  }
 }
 }
 if(study){
  levels.sort((a,b)=>a.userData.order-b.userData.order)
  // Orient the selected facade toward +Z even when the pair is on a side wall.
  const middle=cut.start.clone().lerp(cut.end,.5).addScaledVector(cut.normal,projection/2)
  const transform=new T.Matrix4().makeRotationY(-Math.atan2(cut.normal.x,cut.normal.z))
   .multiply(new T.Matrix4().makeTranslation(-middle.x,0,-middle.z))
  cut.transform=transform
  for(const batch of batches.values())for(const matrix of batch.matrices)matrix.premultiply(transform)
 }
 for(const {group,type,paint,part,stage,matrices} of batches.values()){
  const mesh=new T.InstancedMesh(stock[type],materials[paint],matrices.length)
  matrices.forEach((m,i)=>mesh.setMatrixAt(i,m))
  mesh.name=type+' · '+paint
  mesh.userData.part=part||type
  if(instructions)mesh.userData.stage=stage
  mesh.castShadow=mesh.receiveShadow=true
  mesh.frustumCulled=false
  group.add(mesh)
 }
 for(const {group,m,vertices} of raw.values()){
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  geo.computeVertexNormals()
  const mesh=new T.Mesh(geo,materials[m])
  mesh.name=m
  mesh.castShadow=mesh.receiveShadow=true
  group.add(mesh)
 }
 return {cut,frames,plans,inset,well,windows,projection,sets,offset:projection+cfg.eaves,root,levels:levels.filter(l=>l.children.length),plan}
}

// Depth precision falls quadratically with perspective distance. Reuse the
// measured layer bounds, including their current exploded-view translations.
const depthBox=new T.Box3()
function fitDepth(camera,target,levels,focused,garden,groundBox){
 camera.updateMatrixWorld()
 const view=camera.matrixWorldInverse
 const distance=camera.position.distanceTo(target)
 depthBox.copy(groundBox).applyMatrix4(view)
 // The decorative ground can extend behind the eye. Don't let its unseen
 // foreground force the perspective near plane back to the camera.
 const groundNear=camera.isPerspectiveCamera ? distance*.2 : 0
 let near=Math.min(distance,Math.max(groundNear,-depthBox.max.z))
 let far=Math.max(distance,-depthBox.min.z)
 for(const layer of levels){
  if(!layer.visible||(focused&&layer!==focused))continue
  depthBox.copy(layer.extent).translate(layer.position).applyMatrix4(view)
  near=Math.min(near,-depthBox.max.z)
  far=Math.max(far,-depthBox.min.z)
 }
 if(garden?.visible){
  depthBox.copy(garden.userData.extent).applyMatrix4(view)
  near=Math.min(near,-depthBox.max.z)
  far=Math.max(far,-depthBox.min.z)
 }
 camera.near=Math.max(camera.isPerspectiveCamera ? .05 : 0,near-1)
 camera.far=far+1
 camera.updateProjectionMatrix()
}
