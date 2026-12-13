// Dimensions in local units (Qing chi or Japanese shaku). Y up, front +Z.
function qingParts(span,{columnRatio=80,eaveRatio=30,upperSlope=76,railing=0}={}){
 const d=.07*span, h=columnRatio/100*span
 return {span,d,h,eave:eaveRatio/100*h,upperSlope:upperSlope/100,railing,rafter:.3*d,
  tie:[span+2*d,d,d-.2], board:[span-d-.2,d-.1,.3*d],
  purlin:span+3*d, inner:span/2+3*d, king:1.5*d,
  corner:[3*d*1.4,1.5*(d-.1),d+.2]}
}
function nagareParts(span,porch){
 const d=span*.1
 return {span,d,opening:.6*span,depth:span*.82,porch:span*porch,
  floor:span*.58,post:.76*d,rail:.32*d,rafter:.24*d}
}

// Keep a local, unrotated bounding size for each part, including custom profiles.
function workshop(){
 const root=new T.Group(),groups={},inventory=[]
 let parent
 function layer(name){
  if(!groups[name]){parent=new T.Group();parent.name=name;groups[name]=parent;root.add(parent)}
  parent=groups[name]
 }
 function put(name,color,p,g,size=[1,1,1]){
  const m=new T.Mesh(g,materials[color]||materials.wood)
  m.name=name;m.position.copy(p);m.scale.set(...size)
  m.castShadow=m.receiveShadow=true
  if(!g.boundingBox)g.computeBoundingBox()
  const dims=g.boundingBox.getSize(V()).multiply(m.scale).toArray()
  if(![...dims,...p.toArray()].every(Number.isFinite)||dims.filter(x=>x>0).length<2||Math.min(...size)<=0)throw Error(name)
  m.userData.dimensions=dims
  inventory.push(m)
  parent.add(m)
  return m
 }
 function box(name,c,x,y,z,w,h,d,angle=0){
  const m=put(name,c,V(x,y,z),stock.cube,[w,h,d]);m.rotation.y=angle;return m
 }
 function post(name,c,x,y,z,w,h,shape='round'){
  return put(name,c,V(x,y+h/2,z),stock[shape],[w,h,w])
 }
 function beam(name,c,a,b,w,d=w,round=false){
  const v=b.clone().sub(a),len=v.length()
  const m=put(name,c,a.clone().lerp(b,.5),round?stock.round:stock.cube,[w,len,d])
  const side=V(v.z,0,-v.x).normalize()
  if(side.lengthSq())m.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(side,v.normalize(),side.clone().cross(v)))
  return m
 }
 // A single curved member swept along a center line.
 function sweep(name,c,points,r){
  return put(name,c,V(),new T.TubeGeometry(new T.CatmullRomCurve3(points),points.length*2,r,10,false))
 }
 function sheet(name,c,point,nu,nv){
  const g=new T.BufferGeometry(),verts=[],idx=[]
  for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){
   verts.push(...point(i/nu,j/nv).toArray())
   if(i*j){const k=i*(nv+1)+j;idx.push(k-nv-2,k-1,k,k,k-nv-1,k-nv-2)}
  }
  g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setIndex(idx);g.computeVertexNormals()
  return put(name,c,V(),g)
 }
 function outline(name,c,pts,width,x,y,z,angle=0){
  const shape=new T.Shape(pts.map(([a,b])=>new T.Vector2(a,b)))
  const g=new T.ExtrudeGeometry(shape,{depth:width,bevelEnabled:false}).translate(0,0,-width/2)
  const m=put(name,c,V(x,y,z),g);m.rotation.y=angle;return m
 }
 return {root,groups,inventory,layer,put,box,post,beam,sweep,sheet,outline}
}
const signs=[-1,1]
const samples=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n))
