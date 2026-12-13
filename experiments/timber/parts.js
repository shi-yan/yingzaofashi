// Dimensions in local units (Qing chi or Japanese shaku). Y up, front +Z.
function qingParts(span,options={}){
 const {columnRatio=80,eaveRatio=30,upperSlope=76,railing=0}=options
 const d=.07*span, h=columnRatio/100*span
 // At minimum pitch and span a four-jump saddle can pass the fascia.
 // Allow its two-unit nose, half-width and an extra unit behind the trim.
 let eave=eaveRatio/100*h
 if(options.brackets&&options.eaveTiers===1){
  const cos=options.planShape===3?Math.cos(Math.PI/options.circlePosts):1
  eave=Math.max(eave,(3*options.bracketJumps/cos+3.5)*pavilionUnit({...options,bayWidth:span}))
 }
 return {span,d,h,eave,upperSlope:upperSlope/100,railing,rafter:.3*d,
  tie:[span+2*d,d,d-.2], board:[span-d-.2,d-.1,.3*d],
  purlin:span+3*d, inner:span/2+3*d, king:1.5*d,
  corner:[3*d*1.4,1.5*(d-.1),d+.2]}
}
// Compact pavilions derive the bracket unit from the opening, in chi.
function pavilionUnit(c){
 const halfTurn=Math.PI/[4,6,8,c.circlePosts||6][c.planShape]
 const factor=c.planShape===3?Math.sin(halfTurn):Math.tan(halfTurn)
 return Math.min(.01*c.bayWidth,c.bayWidth*factor/40)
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
 function sweep(name,c,points,r,segments=points.length*2){
  return put(name,c,V(),new T.TubeGeometry(new T.CatmullRomCurve3(points),segments,r,10,false))
 }
 function sheet(name,c,point,nu,nv){
  const g=new T.BufferGeometry(),verts=[],idx=[]
  g.userData.sectionSheet=true // Surface only, no interior for a section cap.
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
 function tagSince(start,key,value){
  for(let i=start;i<inventory.length;i++)inventory[i].userData[key]=value
 }
 return {root,groups,inventory,tagSince,layer,put,box,post,beam,sweep,sheet,outline}
}
const signs=[-1,1]
const samples=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n))

// Each additional eave rises around a clerestory, independently of floor count.
// w and d locate the upper bearings, not the outer edges of the tiles.
function qingEaves(shop,w,d,y,over,tiers=1,sides=4,round=false,tiles='glaze'){
 const {box,beam,sheet,sweep,layer}=shop
 const h=over*1.08,turn=Math.PI*2/sides
 for(let k=tiers-1;k>0;k--){
  const start=shop.inventory.length,base=y+(tiers-1-k)*h
  layer('roof')
  for(let i=0;i<sides;i++){
   const angle=i*turn,half=i%2?d:w,offset=i%2?w:d
   const extent=over*(1+.28*k)
   const at=(t,rise,out)=>{
    const r=offset+out
    if(round)return V(0,base+rise,r).applyAxisAngle(V(0,1,0),angle+t*turn/2)
    return V(t*(sides===4?half+out:r*Math.tan(turn/2)),base+rise,r).applyAxisAngle(V(0,1,0),angle)
   }
   const edge=(t,f)=>at(t,h*(.48*(1-f)**1.5+(round?0:.16*t**4*f*f)),extent*f)
   // Each additional eave has its own supporting frame inside the drum.
   layer('frame')
   const foot=at(1,0,0)
   shop.post('檐廊短柱','red',...foot.toArray(),h*.16,h)
   for(const v of [.4,.94]){
    if(round)sweep('腰檐桁','ox',samples(16,a=>at(2*a-1,h*v,0)),h*.065)
    else beam('腰檐桁','ox',at(-1,h*v,0),at(1,h*v,0),h*.13,h*.13,true)
   }
   if(!round){
    // A straight hip beam follows a tangent below the curved corner.
    // Allow for its half-depth and the lower roof on either side of the hip.
    const f=2/3,rise=.48*(1-f)**1.5+.16*f*f,slope=-.72*Math.sqrt(1-f)+.32*f
    const axis=t=>at(1,h*(rise+(t-f)*slope-.11),extent*t)
    beam('腰檐角梁','red',axis(0),axis(1),h*.11,h*.15)
   }
   layer('roof')
   sheet('腰檐',tiles,(a,f)=>edge(2*a-1,f),48,10)
   sheet('檐廊','red',(a,f)=>at(2*a-1,h*f,0),16,1)
   for(const v of [.48,.86,1])sweep('檐廊','deep',samples(12,a=>at(2*a-1,h*v,0)),h*.055)
   sweep('連檐','ox',samples(32,a=>edge(2*a-1,1)),h*.045)
   if(!round)sweep('垂脊','gold',samples(12,f=>edge(1,f)),h*.055)
   const count=Math.max(8,Math.round(edge(-1,1).distanceTo(edge(1,1))/(h*.084)))
   for(let j=0;j<count;j++){
    const t=j*2/count-1
    sweep('筒瓦',tiles,samples(8,f=>edge(t,f)),h*.032)
    if(j%3===0){
     const v=V(0,-h*.058,0)
     sweep('檐椽','red',samples(8,f=>edge(t,f).add(v)),h*.033)
    }
   }
  }
  shop.tagSince(start,'tier',tiers-k)
 }
 return y+(tiers-1)*h
}

// Panel lengths and window heights follow the clear opening on any facade.
function qingPanel(shop,point,angle,width,height,mode,door){
 if(!mode||mode===1&&door)return
 const {box,layer}=shop
 layer('screens')
 const rect=(name,color,x,y,z,w,h,d)=>box(name,color,...point(x,y,z).toArray(),w,h,d,angle)
 const unit=height/70,brick=mode===3&&!door
 const sill=brick?height*.32:0
 if(brick){
  rect('檻牆','shade',0,sill/2,0,width,sill,4*unit)
  rect('檻牆','light',0,sill,0,width,unit,4.4*unit)
 }
 const n=door?6:4,k=width/n
 for(let j=0;j<n;j++){
  const x=k*(j+.5)-width/2
  for(const s of [-1,1]){
   rect('邊梃','ox',x+s*k*.46,(sill+height)/2,0,k*.08,height-sill,1.65*unit)
   rect('抹頭','red',x,height*(.58+s*.22),.71*unit,k*.9,1.4*unit,.5*unit)
  }
  rect('隔扇','ox',x,(sill+height)/2,0,k*.98,height-sill,1.1*unit)
  if(!brick)rect('裙板','red',x,height*.17,.62*unit,k*.88,height*.26,.4*unit)
  rect('窗紙','cream',x,height*.58,.66*unit,k*.84,height*.42,.3*unit)
  for(const dx of [-.25,0,.25])rect('欞','red',x+dx*k,height*.58,.9*unit,.34*unit,height*.42,.4*unit)
  for(let v=0;v<6;v++)rect('欞','red',x,height*(.38+.08*v),.9*unit,k,.4*unit,.4*unit)
 }
}
