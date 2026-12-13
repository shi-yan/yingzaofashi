// The horizontal right axis survives even at the pole, where projecting the
// camera's forward vector onto the ground would give a zero-length vector.
function sectionNormal(camera,out=V()){
 const m=camera.matrixWorld.elements
 return out.set(m[0]-m[2],0,m[2]+m[0]).normalize()
}

// A pair of open roof skins would leave the winding stencil unbalanced.
// Build a closed, stencil-only shell from the upper skin, including the
// sloping verges. Interior edges cancel, so only boundary edges need sides.
function sectionShell(geometry,gable){
 const pos=geometry.attributes.position,vertices=[],edges=new Map()
 const key=p=>p.toArray().map(n=>Math.round(1e5*n)).join(',')
 const back=p=>gable?V(p.x-Math.sign(p.x)*.06,p.y,p.z):V(p.x,p.y-.14,p.z)
 function triangle(a,b,c){vertices.push(a.x,a.y,a.z,b.x,b.y,b.z,c.x,c.y,c.z)}
 function side(a,b){
  const u=key(a),v=key(b)
  if(!edges.delete(v+'|'+u))edges.set(u+'|'+v,[a,b])
 }
 for(let i=0;i<pos.count;i+=3){
  const a=V().fromBufferAttribute(pos,i),b=V().fromBufferAttribute(pos,i+(gable?1:2)),c=V().fromBufferAttribute(pos,i+(gable?2:1))
  triangle(a,b,c);triangle(back(c),back(b),back(a))
  side(a,b);side(b,c);side(c,a)
 }
 for(const [a,b] of edges.values()){
  triangle(b,a,back(a));triangle(b,back(a),back(b))
 }
 return new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(vertices,3))
}

// Zero-thickness sheets have no material to fill. A swept member does,
// but TubeGeometry omits its end disks. Close those rings only for the
// winding pass, preserving the source geometry for shading and export.
function sectionSolid(g){
 if(g.userData.sectionSheet)return null
 if(g.type!=='TubeGeometry'||g.parameters.closed)return g
 const {radialSegments:n,tubularSegments:length}=g.parameters
 const end=length*(n+1),indices=Array.from(g.index.array)
 for(let i=1;i<n-1;i++){
  indices.push(0,i,i+1,end,end+i+1,end+i)
 }
 const body=new T.BufferGeometry()
 body.setAttribute('position',g.attributes.position.clone())
 body.setIndex(indices)
 return body
}

// Hard creases and open boundaries are always candidates. A smooth edge
// becomes a contour only when its adjacent faces straddle the view ray.
// Match positions because STL faces and cylinder seams duplicate vertices.
function sectionEdges(g,ribs){
 const positions=[],left=[],right=[]
 function edge(a,b,n1,n2){
  positions.push(a.x,a.y,a.z,b.x,b.y,b.z)
  for(const [values,n] of [[left,n1],[right,n2]]){
   if(n)values.push(n.x,n.y,n.z,n.x,n.y,n.z)
   else values.push(0,0,0,0,0,0)
  }
 }
 if(ribs){
  const zeros=new T.BufferAttribute(new Float32Array(ribs.length),3)
  return {position:new T.Float32BufferAttribute(ribs,3),faceA:zeros,faceB:zeros}
 }
 const pos=g.attributes.position,indices=g.index
 const vertices=new Map(),pending=new Map(),crease=Math.cos(38*Math.PI/180)
 function vertex(i){
  const p=V().fromBufferAttribute(pos,indices?indices.getX(i):i)
  const key=p.toArray().map(x=>Math.round(x*1e5)).join(',')
  if(!vertices.has(key))vertices.set(key,{id:vertices.size,p})
  return vertices.get(key)
 }
 function side(a,b,n){
  const key=a.id<b.id?a.id+':'+b.id:b.id+':'+a.id
  const prior=pending.get(key)
  if(!prior){pending.set(key,{a,b,n});return}
  pending.delete(key)
  const dot=n.dot(prior.n)
  if(dot<=crease)edge(a.p,b.p)
  else if(dot<1-1e-9)edge(a.p,b.p,prior.n,n)
 }
 for(let i=0;i<(indices||pos).count;i+=3){
  const a=vertex(i),b=vertex(i+1),c=vertex(i+2)
  const n=T.Triangle.getNormal(a.p,b.p,c.p,V())
  if(!n.lengthSq())continue
  side(a,b,n);side(b,c,n);side(c,a,n)
 }
 for(const {a,b} of pending.values())edge(a.p,b.p)
 const attribute=values=>new T.Float32BufferAttribute(values,3)
 return {position:attribute(positions),faceA:attribute(left),faceB:attribute(right)}
}

// Exploded layers move vertically only. Precompute the plan bounds once,
// then submit only instances that can cross the rotating plane to the two
// stencil passes. Never compact the live model's instance buffer.
function sectionInstances(source,body){
 const bounds=new Float32Array(source.count*4)
 const box=new T.Box3(),matrix=new T.Matrix4()
 if(!source.geometry.boundingBox)source.geometry.computeBoundingBox()
 for(let i=0;i<source.count;i++){
  source.getMatrixAt(i,matrix)
  box.copy(source.geometry.boundingBox).applyMatrix4(matrix)
  const {min,max}=box
  bounds.set([min.x+max.x,min.z+max.z,max.x-min.x,max.z-min.z],4*i)
 }
 const from=source.instanceMatrix.array,to=body.instanceMatrix.array
 body.instanceMatrix.setUsage(T.DynamicDrawUsage)
 return ({x,z})=>{
  let count=0
  for(let i=0;i<source.count;i++){
   const j=i*4
   if(Math.abs(x*bounds[j]+z*bounds[j+1])>Math.abs(x)*bounds[j+2]+Math.abs(z)*bounds[j+3]+1e-4)continue
   to.set(from.subarray(i*16,i*16+16),count++*16)
  }
  body.count=count
  body.instanceMatrix.needsUpdate=true
 }
}

function sectionDrawing(model,instructions=false,print=false){
 const cut=new T.Plane(),other=new T.Plane(V())
 const lines=new T.Scene(),mask=new T.Scene(),caps=new T.Scene()
 const pairs=[],cache=new Map(),owned=[]
 const basic=opts=>new T.MeshBasicMaterial(opts)
 const winding={depthWrite:false,depthTest:false,colorWrite:false,stencilWrite:true,stencilFunc:T.AlwaysStencilFunc}
 const enter=basic({...winding,side:T.BackSide,stencilZPass:T.IncrementWrapStencilOp})
 const exit=basic({...winding,side:T.FrontSide,stencilZPass:T.DecrementWrapStencilOp})
 const fill=basic({color:new T.Color(0xffbd24),side:T.DoubleSide,toneMapped:false,
  stencilWrite:true,stencilFunc:T.NotEqualStencilFunc,stencilRef:0})
 const plane=new T.Mesh(new T.PlaneGeometry(400,1600),fill)
 caps.add(plane)
 const hidden=basic({colorWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:2})
 const ink=new T.ShaderMaterial({
  transparent:true,depthWrite:false,
  uniforms:{section:{value:other.normal},weight:{value:1}},
  vertexShader:`
   attribute mat4 placement;
   attribute vec3 faceA,faceB;
   uniform vec3 section;
   varying float distanceToCut;
   void main(){
    vec4 p=modelMatrix*placement*vec4(position,1.);
    distanceToCut=dot(p.xyz,section);
    if(dot(faceA,faceA)>0.){
     vec3 eye=projectionMatrix[2][3]==0. ? vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]) : cameraPosition-p.xyz;
     // Transform the ray to local coordinates, including nonuniform
     // scale and rotation. The common determinant cancels in the sign test.
     mat3 m=mat3(modelMatrix*placement);
     vec3 ray=vec3(dot(eye,cross(m[1],m[2])),dot(eye,cross(m[2],m[0])),dot(eye,cross(m[0],m[1])));
     if(dot(faceA,ray)*dot(faceB,ray)>0.)distanceToCut=-1.;
    }
    gl_Position=projectionMatrix*viewMatrix*p;
   }`,
  fragmentShader:`
   uniform float weight;
   varying float distanceToCut;
   void main(){
    if(distanceToCut<0.)discard;
    vec3 blue=vec3(.065,.235,.38);
    #ifdef PRINT_LINES
     gl_FragColor=vec4(0.,0.,0.,weight);
    #elif defined(INSTRUCTIONS)
     gl_FragColor=vec4(blue,.72);
    #elif defined(PAPER)
     gl_FragColor=vec4(blue*.78,.78);
    #else
     gl_FragColor=vec4(blue,.24);
    #endif
   }`
 })
 // The canvas is transparent outside the shaded half. Lay most ink behind
 // the model and just a faint tracing in front, preserving the cut faces.
 const paper=ink.clone()
 paper.uniforms=ink.uniforms
 paper.defines={PAPER:1}
 paper.blending=T.CustomBlending
 paper.blendSrc=T.OneMinusDstAlphaFactor
 paper.blendDst=T.OneFactor
 for(const l of model.levels)for(const m of l.children){
  const g=m.geometry
  const roofSkin=!m.isInstancedMesh&&l.userData.color==='cap'
  let body=null
  if(!instructions&&(!roofSkin||m.name==='roof')){
   if(m.isInstancedMesh){
    const solid=sectionSolid(g)
    if(solid){
     body=m.clone()
     body.geometry=solid
     if(solid!==g)owned.push(solid)
    }
   }else{
    const shell=roofSkin||m.name==='gable'?sectionShell(g,m.name==='gable'):g
    if(shell!==g)owned.push(shell)
    body=new T.Mesh(shell,enter)
   }
  }
  if(body){
   body.material=enter
   body.matrixAutoUpdate=false;body.frustumCulled=false
   mask.add(body)
  }
  const geo=new T.InstancedBufferGeometry()
  if(!cache.has(g))cache.set(g,sectionEdges(g,m.name==='cap'?l.userData.tileLines:null))
  for(const [name,attribute] of Object.entries(cache.get(g)))geo.setAttribute(name,attribute)
  geo.setAttribute('placement',m.isInstancedMesh?m.instanceMatrix.clone():new T.InstancedBufferAttribute(new Float32Array(new T.Matrix4().elements),16))
  geo.instanceCount=m.isInstancedMesh?m.count:1
  const line=new T.LineSegments(geo,ink)
  line.matrixAutoUpdate=false;line.frustumCulled=false
  lines.add(line);owned.push(geo)
  pairs.push({l,m,body,line,filter:body?.isInstancedMesh?sectionInstances(m,body):null})
 }
 // The assembly guide and technical finish share offset faces and contours.
 // Keep a separate clipping normal for ink on the solid side of a section.
 const solidInk=ink.clone()
 solidInk.defines=print?{PRINT_LINES:1}:{INSTRUCTIONS:1}
 const faces=[0xcadbe1,0xffac46].map(hex=>{
  const offset={side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:2}
  return print?basic(offset):new T.MeshLambertMaterial({...offset,color:new T.Color(hex)})
 })
 function renderStep(renderer,scene,camera,active){
  solidInk.uniforms.section.value.set(0,0,0)
  lines.overrideMaterial=solidInk
  const clear=renderer.autoClear,shadows=renderer.shadowMap.enabled
  try{
   renderer.shadowMap.enabled=false
   for(const pair of pairs){
    pair.saved=pair.m.material
    pair.m.material=faces[active?.has(pair.m)?1:0]
   }
   renderer.render(scene,camera)
   renderer.autoClear=false
   for(const {l,m,line} of pairs){
    line.visible=l.visible&&m.visible&&camera.layers.test(m.layers)
    line.matrix.copy(m.matrixWorld);line.matrixWorldNeedsUpdate=true
   }
   if(print&&active.size){
    solidInk.uniforms.weight.value=.46
    for(const {line,m} of pairs)if(active.has(m))line.visible=false
    renderer.render(lines,camera)
    solidInk.uniforms.weight.value=1
    for(const {line,m,l} of pairs)line.visible=l.visible&&m.visible&&active.has(m)
   }
   renderer.render(lines,camera)
  }finally{
   lines.overrideMaterial=null
   for(const pair of pairs)pair.m.material=pair.saved
   renderer.shadowMap.enabled=shadows
   renderer.autoClear=clear
  }
 }
 function render(renderer,scene,camera,technical=false){
  const previous=other.normal.clone()
  sectionNormal(camera,other.normal)
  const rotated=!previous.equals(other.normal)
  cut.normal.copy(other.normal).negate()
  plane.quaternion.setFromUnitVectors(V(0,0,1),other.normal)
  const clip=renderer.clippingPlanes,clear=renderer.autoClear,override=scene.overrideMaterial
  try{
   if(technical)scene.overrideMaterial=faces[0]
   renderer.clippingPlanes=[cut]
   renderer.render(scene,camera)
   renderer.autoClear=false
   for(const {l,m,body,line,filter} of pairs){
    line.visible=l.visible&&m.visible&&camera.layers.test(m.layers)
    line.matrix.copy(m.matrixWorld);line.matrixWorldNeedsUpdate=true
    if(body){
     if(rotated&&filter)filter(other.normal)
     body.visible=line.visible&&body.count!==0
     body.matrix.copy(m.matrixWorld);body.matrixWorldNeedsUpdate=true
    }
   }
   // Nonzero winding fills overlapping solids as a union, leaving voids open.
   mask.overrideMaterial=enter;renderer.render(mask,camera)
   mask.overrideMaterial=exit;renderer.render(mask,camera)
   renderer.clippingPlanes=[]
   renderer.render(caps,camera)
   if(technical){
    solidInk.uniforms.section.value.copy(cut.normal)
    lines.overrideMaterial=solidInk
    renderer.render(lines,camera)
   }
   // The drawing half contributes depth but no surface colour.
   renderer.clippingPlanes=[other]
   scene.overrideMaterial=hidden
   renderer.render(scene,camera)
   renderer.clippingPlanes=[]
   lines.overrideMaterial=paper
   renderer.render(lines,camera)
   lines.overrideMaterial=null
   renderer.render(lines,camera)
  }finally{
   lines.overrideMaterial=null
   scene.overrideMaterial=override
   renderer.clippingPlanes=clip
   renderer.autoClear=clear
  }
 }
 function dispose(){
  for(const {body} of pairs)if(body?.isInstancedMesh)body.dispose()
  for(const obj of [...faces,...owned,plane.geometry,enter,exit,fill,hidden,ink,solidInk,paper])obj.dispose()
 }
 return {render,renderStep,dispose}
}
