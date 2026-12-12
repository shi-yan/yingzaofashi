// Geometry checks independent of a browser or GPU.
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import assert from 'node:assert/strict'
const js=['assets/js/vendor/three.min.js','assets/js/vendor/STLLoader.js','assets/js/building-data.js','assets/js/pavilion.js','assets/js/garden.js','assets/js/bill.js','assets/js/section.js','assets/js/sequence.js','assets/js/measurements.js','assets/js/drafting.js','assets/js/manual-data.js']
const {T,sectionEdges,stock,labelBill,dimensions,atlasReadings,assemblySteps,sectionNormal,sectionInstances,billOfMaterials,applyFinish,materials,fitDepth,pavilion,foldLine,windowPlan,treePair,createGarden,positionGarden}=runInNewContext(js.map(p=>readFileSync(p,'utf8')).join(';\n')+';({T,sectionEdges,stock,labelBill,dimensions,atlasReadings,assemblySteps,sectionNormal,sectionInstances,billOfMaterials,applyFinish,materials,fitDepth,pavilion,foldLine,windowPlan,treePair,createGarden,positionGarden})',{atob,console,TextDecoder,structuredClone,timberTexture:()=>new T.Texture()})
// The STL pad and the rotated rafter in the PDF each need two continuous
// sides. Their rim creases alone leave both sides of the drawing open.
for(const [shape,matrix] of [
 [stock.base,new T.Matrix4()],
 [stock.round,new T.Matrix4().makeRotationZ(-Math.PI/2).scale(new T.Vector3(.3,12,.3))]
]){
 const {faceA,faceB,position}=sectionEdges(shape)
 const eye=new T.Vector3(.85,.8,1.2).transformDirection(matrix.invert())
 let coverage=0
 for(let i=0;i<faceA.count;i+=2){
  const dot=attr=>new T.Vector3().fromBufferAttribute(attr,i).dot(eye)
  if(dot(faceA)*dot(faceB)<0)coverage+=Math.abs(position.getY(i)-position.getY(i+1))
 }
 shape.computeBoundingBox()
 const {min,max}=shape.boundingBox
 assert(Math.abs(coverage-2*(max.y-min.y))<1e-5)
}
assert.equal(sectionEdges(stock.cube).position.count,24)

// The section follows azimuth only, even as the view approaches plan.
for(const camera of [new T.PerspectiveCamera(),new T.OrthographicCamera()]){
 for(const angle of [0,Math.PI/4,Math.PI,Math.PI*1.9]){
  const back=new T.Vector3(Math.sin(angle),0,Math.cos(angle))
  for(const y of [-1,.4,1e6]){
   camera.position.copy(back).setY(y)
   camera.lookAt(0,0,0);camera.updateMatrixWorld()
   const normal=sectionNormal(camera)
   assert.equal(normal.y,0)
   assert(Math.abs(normal.dot(back)-Math.SQRT1_2)<1e-6)
   assert(Math.abs(normal.dot(new T.Vector3(back.z,0,-back.x))-Math.SQRT1_2)<1e-6)
  }
 }
}
{
 const source=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial(),3)
 source.setMatrixAt(0,new T.Matrix4().makeTranslation(4,0,0))
 source.setMatrixAt(1,new T.Matrix4().makeTranslation(0,10,4))
 source.setMatrixAt(2,new T.Matrix4().makeTranslation(.4,0,.4))
 const body=source.clone(),filter=sectionInstances(source,body)
 filter({x:1,z:0})
 assert.equal(body.count,2)
 assert.equal(body.instanceMatrix.array[14],4)
 filter({x:0,z:1})
 assert.equal(body.count,2)
 assert.equal(body.instanceMatrix.array[12],4)
 assert.equal(source.instanceMatrix.array[12],4)
}
const atlasIds=new Set(JSON.parse(readFileSync('assets/js/catalog.js','utf8').split('const catalog=')[1]).items.map(p=>p.id))
function checkBill(levels){
 const rows=billOfMaterials(levels),meshes=levels.flatMap(l=>l.children)
 const assigned=rows.flatMap(r=>[...r.meshes])
 assert.equal(assigned.length,meshes.length)
 assert.equal(new Set(assigned).size,meshes.length)
 for(const r of rows){
  assert(atlasIds.has(r.ref),r.title)
  assert(r.samples.length>0&&r.samples.every(s=>Number.isFinite(s.point.length())&&s.span>0))
  assert.equal([...r.sizes.values()].reduce((a,b)=>a+b,0),r.samples.length)
 }
 const count=id=>rows.find(r=>r.id===id)?.samples.length||0
 const instances=key=>meshes.filter(m=>m.name.startsWith(key+' ·')).reduce((n,m)=>n+m.count,0)
 for(const key of ['lu','lu-corner','san','jiao','hall-post','leaf','triangle','slat','curve','lattice-double']){
  assert.equal(count(key),instances(key))
 }
 assert.equal(count('rafter'),meshes.filter(m=>m.name==='round · rafterEnd').reduce((n,m)=>n+m.count,0))
 assert.equal(count('tread'),count('riser'))
}
const cfg={width:24,depth:22,nx:3,nz:2,splits:2,height:11,grade:6,pitch:64,eaves:4,lift:82,rails:true,profile:'fold'}
// The browser supplies the grain canvas. Check the finish mapping and UVs
// on the same model across switches, including the wood-coloured rafter tips.
{
 const {root,levels}=pavilion({...cfg,shape:'rect',layout:'rim',tiers:1,walls:'plaster',roof:'xie'})
 const gable=levels.find(l=>l.name.includes('山花'))
 const panel=gable.children.find(m=>!m.isInstancedMesh)
 const trim=gable.children.find(m=>m.name==='round · gold')
 assert(panel.material.color.equals(materials.red.color))
 const {position,normal}=panel.geometry.attributes
 for(let i=0;i<position.count;i++)assert(position.getX(i)*normal.getX(i)>0)
 const original=Object.values(materials).map(m=>m.color.clone())
 for(const tone of ['light','dark']){
  applyFinish(root,{finish:'plain',tone})
  for(const key of ['stone','light','base','shade','roof','cap','edge','ridge']){
   assert(materials[key].color.equals(original[Object.keys(materials).indexOf(key)]))
   assert(!materials[key].map)
  }
  for(const key of ['wood','red','gold','deep','jade','rafterEnd'])assert(materials[key].map)
  assert(!panel.material.map&&panel.material.color.equals(materials.cream.color))
  assert(trim.material.map)
  assert(!materials.cream.map&&materials.cream.color.b>.7)
  assert.equal(materials.wood.color.r<.6,tone==='dark')
  root.traverse(m=>{
   if(m.isMesh&&m.material.map)assert(m.geometry.attributes.uv.array.every(Number.isFinite))
  })
 }
 applyFinish(root,{finish:'painted'})
 Object.values(materials).forEach((m,i)=>assert(!m.map&&m.color.equals(original[i])))
}
// A distant exploded model must still resolve the .14-chi gap between
// tiles and roof lining, even with a 16-bit depth buffer.
{
 const v=(...args)=>new T.Vector3(...args)
 const ground=new T.Box3(v(-85,-.05,-85),v(85,0,85))
 const extent=new T.Box3(v(-24,0,-18),v(24,12,18))
 const levels=[0,280].map(y=>({visible:true,extent,position:v(0,y,0)}))
 const target=v(0,146,0)
 for(const camera of [new T.PerspectiveCamera(32),new T.OrthographicCamera()]){
  for(const offset of [v(0,0,460),v(900,1500,850),v(0,0,5100)]){
   camera.position.copy(target).add(offset)
   camera.lookAt(target)
   fitDepth(camera,target,levels,null,null,ground)
   for(const l of levels)for(const corner of [extent.min,extent.max]){
    const p=corner.clone().add(l.position)
    const z=p.clone().project(camera).z
    assert(Math.abs(z)<1)
    const lining=p.addScaledVector(camera.getWorldDirection(v()),.14)
    assert((lining.project(camera).z-z)*65535/2>1)
   }
  }
 }
}
assert.equal(foldLine(4)[3],.65)
for(const shape of ['6','8','rect']){
 for(const tiers of [1,2,3]){
  for(const layout of ['rim','inner']){
   const inner=layout==='inner'
   const {plan,levels,sets}=pavilion({...cfg,shape,layout,tiers})
   const expected=shape==='rect'?(inner?12:10):+shape*(2+Number(inner))
   assert.equal(plan.posts.length,expected)
   assert.equal(levels.length,9+2*tiers+tiers-1)
   const blocks=id=>levels.flatMap(l=>l.children).filter(m=>m.name.startsWith(id+' ·')).reduce((n,m)=>n+m.count,0)
   assert.equal(blocks('lu-corner'),plan.n)
   assert.equal(blocks('lu')+blocks('lu-corner'),expected+sets.filter(s=>s.between).length)
   for(const level of levels)for(const mesh of level.children){
    assert(mesh.geometry.attributes.position.array.every(Number.isFinite))
    assert(mesh.geometry.attributes.normal.array.every(Number.isFinite))
    if(mesh.isInstancedMesh)assert(mesh.instanceMatrix.array.every(Number.isFinite))
   }
  }
 }
}
console.log('18 building variants passed')
for(const floors of [1,2,3])for(const shape of ['rect','6','8'])for(const walls of ['lattice','plaster']){
 const {levels}=pavilion({...cfg,shape,layout:'inner',tiers:floors,floors,walls,roof:'xie',opening:45*(floors-1)})
 const meshes=levels.flatMap(l=>l.children)
 const instances=part=>meshes.filter(m=>m.name.startsWith(part+' ·')).reduce((n,m)=>n+m.count,0)
 checkBill(levels)
 assert.equal(instances('leaf'),2)
 assert.equal(instances('lattice-double')>0,walls==='lattice')
 assert.equal(levels.filter(l=>l.name.includes('Floor deck')).length,floors-1)
 assert.equal(levels.some(l=>l.name.includes('Gable ends')),shape==='rect')
 for(const mesh of meshes){
  assert(mesh.geometry.attributes.position.array.every(Number.isFinite))
  if(mesh.isInstancedMesh)assert(mesh.instanceMatrix.array.every(Number.isFinite))
  if(mesh.name.startsWith('leaf ·')||mesh.name.startsWith('lattice-double ·')){
   mesh.geometry.computeBoundingBox()
   const box=mesh.geometry.boundingBox
   for(const axis of ['x','y','z'])assert(Math.abs(box.max[axis]-box.min[axis]-1)<1e-5)
  }
 }
}
console.log('18 enclosed variants passed')
// Check assembled geometry in chi, including the actual beam and rafter transforms.
const near=(x,y)=>assert(Math.abs(x-y)<.0001,x+' differs from '+y)
for(const shape of ['rect','6','8'])for(const jumps of [1,2,3]){
 const grade=[0,8,6,1][jumps],fen=[0,.03,.04,.06][jumps]
 const {levels,plan,projection,offset}=pavilion({...cfg,shape,grade,jumps,tiers:1,roof:'xie',eaves:3.5,infill:['','open','wood','plaster'][jumps]})
 near(projection,30*jumps*fen)
 near(offset,projection+3.5)
 const layer=name=>levels.find(l=>l.name.startsWith(name))
 assert.equal(!!layer('栱眼'),jumps>1)
 const matrices=(name,part)=>layer(name).children.filter(m=>m.name===part).flatMap(m=>{
  const result=[]
  for(let i=0;i<m.count;i++)result.push(m.instanceMatrix.array.slice(i*16,i*16+16))
  return result
 })
 const firstAng=jumps===1?1:2
 for(let j=1;j<=jumps;j++){
  const heads=matrices('轉角','xia-'+j+' · rail')
  assert.equal(heads.length,j<firstAng?0:plan.n*3)
  if(j>=firstAng){
   const tip=plan.outline(j*30*fen)[0]
   const shoulder=heads.find(m=>Math.hypot(m[12]-tip.x,m[14]-tip.z)<.0001)
   assert(shoulder)
   assert(matrices('轉角','jiao · jade').some(m=>Math.hypot(m[12]-shoulder[12],m[13]-shoulder[13],m[14]-shoulder[14])<.0001))
  }
 }
 const beam=matrices('橑檐','cube · deep')[0]
 near(beam[14],plan.d+projection)
 const top=beam[13]+beam[5]/2
 const blocks=matrices('轉角','san · gold')
 for(const corner of plan.outline(projection)){
  const block=blocks.find(m=>Math.hypot(m[12]-corner.x,m[14]-corner.z)<.0001)
  assert(block)
  near(block[13]+6*fen,top-30*fen)
 }
 const rafters=matrices('椽架','round · wood')
 assert(rafters.some(m=>{
  // Remove the small end overlap and recover the inner end of a tail.
  const length=Math.hypot(m[4],m[5],m[6]),f=.5-.03/length
  return Math.abs(m[14]+f*m[6]-beam[14])<.0001&&Math.abs(m[13]+f*m[5]-.15-top)<.0001
 }))
 near(Math.max(...matrices('屋面','round · ridge').map(m=>m[14]+Math.abs(m[6])*(.5-.0475/Math.hypot(m[4],m[5],m[6])))),plan.d+offset)
}
console.log('9 corner, beam, rafter and eave placements passed')

for(const arm of ['hua','pizhu']){
 const {levels}=pavilion({...cfg,shape:'rect',tiers:1,jumps:3,arm})
 const parts=levels.find(l=>l.name.startsWith('斗')).children
 assert.equal(parts.some(m=>m.name.startsWith('xia-')),false)
 assert.equal(parts.some(m=>m.name.startsWith('pizhu-')),arm==='pizhu')
 assert.equal(parts.some(m=>m.name.startsWith('huatou')),arm==='pizhu')
 assert.equal(parts.some(m=>m.name.startsWith('hua ·')),true)
}
console.log('Rounded and bamboo-cut alternatives passed')
// Both left-right reflection and symmetry within each elevation are required.
for(const n of [4,6,8])for(let count=1;count<=6;count++){
 const bays=Array.from({length:n},(_,i)=>Array(n===4&&i%2?7-count:count).fill(null))
 for(let seed=0;seed<12;seed++){
  const layout=windowPlan(bays,seed)
  assert.deepEqual(layout,windowPlan(bays,seed))
  assert(layout.flat().some(Boolean))
  assert.equal(layout[0][Math.floor((count-1)/2)],null)
  if(count>=3)assert(layout[0].some(Boolean))
  layout.forEach((row,i)=>{
   assert.deepEqual(row,row.slice().reverse())
   assert.deepEqual(row,layout[(n-i)%n])
  })
  const mask=rows=>rows.flat().map(Boolean)
  assert.notDeepEqual(mask(layout),mask(windowPlan(bays,seed+1)))
 }
}
for(const height of [7,11]){
 const design={...cfg,height,shape:'rect',walls:'plaster',tiers:1,floors:3,windowSeed:0}
 const {levels,windows}=pavilion(design)
 assert.equal(levels.filter(l=>l.name.includes('欞窗')).length,3)
 assert.deepEqual(windows,pavilion({...design,opening:90,floors:1}).windows)
 const parts=levels.flatMap(l=>l.children)
 for(const kind of ['curve','slat',...(height===11?['triangle']:[])])
  assert(parts.some(m=>m.name.startsWith(kind+' ·')))
}
console.log('216 reflected layouts and two window assemblies passed')
for(const shape of ['rect','6','8'])for(const balcony of [false,true]){
 const {levels,plans,inset,well}=pavilion({...cfg,width:34,shape,layout:'rim',floors:3,tiers:1,balcony,walls:'plaster',jumps:2})
 assert(well&&inset>0)
 for(let k=1;k<plans.length;k++)near(plans[k-1].w-plans[k].w,inset)
 for(const key of ['纏腰','胡梯','樓板','承座'])assert.equal(levels.filter(l=>l.name.includes(key)).length,2)
 assert.equal(levels.filter(l=>l.name.includes('門扇')).length,balcony?3:1)
 assert.equal(levels.filter(l=>l.name.includes('鉤闌')).length,balcony?2:0)
 for(const l of levels.filter(l=>l.name.includes('胡梯')))assert(!l.children.some(m=>m.name.startsWith('base ·')))
}
console.log('6 multi-floor layouts with and without balconies passed')
for(const shape of ['rect','6','8'])for(const porch of ['ground','all']){
 const options={...cfg,width:34,shape,layout:'rim',floors:2,tiers:1,porch,galleryDepth:5,walls:'plaster',stairs:false}
 const {levels,frames,plans,well}=pavilion(options)
 assert.equal(well,null)
 assert(!levels.some(l=>l.name.includes('胡梯')))
 assert.equal(levels.filter(l=>l.name.includes('廊柱')).length,porch==='all'?2:1)
 for(const [i,frame] of frames.entries()){
  const outer=!i||porch==='all'
  near(frame.w-plans[i].w,outer?5:0)
  near(frame.d-plans[i].d,outer?5:0)
  assert.equal(frame.posts.length,plans[i].posts.length*(outer?2:1))
  if(outer)assert.equal(frame.wall,plans[i])
 }
 for(const l of levels)for(const m of l.children){
  if(m.isInstancedMesh)assert(m.instanceMatrix.array.every(Number.isFinite))
  else assert(m.geometry.attributes.position.array.every(Number.isFinite))
 }
}
console.log('6 outer gallery and closed deck variants passed')

const treeContext={console,structuredClone}
runInNewContext(readFileSync('assets/js/vendor/three.min.js','utf8')+';THREE.TextureLoader.prototype.load=()=>new THREE.Texture()',treeContext)
runInNewContext(readFileSync('assets/js/vendor/ez-tree.umd.js','utf8'),treeContext)
const ez=treeContext['@dgreenheck/ez-tree']
const pairs=new Set()
for(const seed of [0,1,2,3,4,5,4294967295]){
 const species=treePair(seed)
 assert.notEqual(species[0],species[1])
 pairs.add([...species].sort().join())
 const garden=createGarden(ez,seed)
 positionGarden(garden,{frames:[{w:21,d:15}],projection:2.4})
 assert.equal(garden.children.length,4)
 let faces=0
 for(const mesh of garden.children){
  const {position,color}=mesh.geometry.attributes
  assert(position.array.every(Number.isFinite) && color.array.every(Number.isFinite))
  assert.equal(position.count,color.count)
  faces+=position.count/3
 }
 for(const [i,bed] of garden.children.slice(0,2).entries()){
  const [tree]=bed.children
  assert.equal(tree.options.leaves.type,species[i].toLowerCase())
  assert(tree.leavesMesh.material.alphaTest>0)
  for(const mesh of [tree.branchesMesh,tree.leavesMesh]){
   assert(mesh.material.map.isTexture)
   assert(mesh.geometry.attributes.position.array.every(Number.isFinite))
   faces+=mesh.geometry.index.count/3
  }
 }
 assert(faces>0 && faces<50000)
 console.log('Landscape passed',species,faces,'triangles')
}
assert.equal(pairs.size,6)

// The focused cutaway retains exactly one ground-floor corner and one straight set.
for(const shape of ['rect','6','8'])for(const jumps of [1,2,3])for(const infill of ['open','wood','plaster']){
 const arm=['hua','xia','pizhu'][jumps-1]
 const {levels,sets,cut}=pavilion({...cfg,shape,jumps,arm,infill,porch:'ground',floors:3,layout:'rim'},true)
 const meshes=levels.flatMap(l=>l.children)
 const count=id=>meshes.filter(m=>m.name.startsWith(id+' ·')).reduce((n,m)=>n+m.count,0)
 assert.equal(sets.length,2)
 assert.equal(cut.example,false)
 assert.equal(count('hall-post'),1)
 assert.equal(count('lu-corner'),1)
 assert.equal(count('lu'),1)
 assert.equal(count('jiao'),4*jumps)
 assert.equal(count('ling'),3*jumps)
 assert.equal(levels.some(l=>l.name.includes('栱眼壁')),infill!=='open')
 assert.equal(levels.some(l=>l.name.includes('栱眼壁版')),infill==='wood')
 assert(levels.every((l,i)=>l.name.startsWith('1F')&&(!i||l.userData.order>levels[i-1].userData.order)))
 assert(meshes.every(m=>m.isInstancedMesh&&m.instanceMatrix.array.every(Number.isFinite)))
}
const cornerOnly=pavilion({...cfg,shape:'8',width:18,grade:1,splits:1,layout:'rim'},true)
assert(cornerOnly.cut.example)
assert.equal(cornerOnly.sets.length,2)
console.log('27 first-floor studies and a corner-only plan passed')

// Inspect generated meshes at every interface instead of assuming a stone base upstairs.
function checkUpperDecks(options){
 const {frames,levels,well}=pavilion(options)
 checkBill(levels)
 const f=[0,.06,.055,.05,.048,.044,.04,.035,.03][options.grade]
 const wrapped=options.postJoint==='wrapped'
 for(const [i,frame] of frames.entries()){
  const floor=levels.filter(l=>l.name.startsWith((i+1)+'F · '))
  const layer=key=>floor.find(l=>l.name.includes(key))
  const instances=(l,name)=>l.children.filter(m=>m.name.startsWith(name+' ·')).flatMap(m=>
   Array.from({length:m.count},(_,i)=>m.instanceMatrix.array.slice(16*i,16*i+16)))
  const count=(i?floor:levels.filter(l=>l.name.startsWith('臺基'))).reduce((total,l)=>total+instances(l,'base').length,0)
  assert.equal(count,i?0:frame.posts.length)
  if(!i)continue
  const deck=layer('樓板'),feet=layer(wrapped?'纏柱造':'叉柱造')
  const surface=deck.children.find(m=>!m.isInstancedMesh&&m.name==='wood').geometry.attributes.position
  assert(!instances(deck,'cone').length&&!instances(deck,'cube · shade').length)
  const roots=instances(feet,'round')
  assert.equal(roots.length,frame.posts.length)
  const blocks=layer('平坐鋪作')
  const corners=instances(blocks,'lu-corner')
  const sideBlocks=instances(blocks,'lu')
  const lining=layer('平坐壁版')||layer('平坐泥壁')
  if(options.infill==='open')assert(!lining)
  else{
   const mesh=lining.children[0]
   assert.equal(mesh.name,options.infill==='wood'?'wood':'cream')
   const pos=mesh.geometry.attributes.position
   const bottom=corners[0][13]+(wrapped?15*f:0)
   const underside=Math.min(...Array.from({length:surface.count},(_,k)=>surface.getY(k)))
   for(const p of frame.outline(-12*f))for(const y of [bottom,underside]){
    assert(Array.from({length:pos.count},(_,k)=>Math.hypot(pos.getX(k)-p.x,pos.getZ(k)-p.z,pos.getY(k)-y)).some(d=>d<1e-4))
   }
  }
  assert.equal(corners.length,frame.n)
  const rim=frame.outline(wrapped?40.5*f:0)
  for(const p of rim){
   const distance=m=>Math.hypot(m[12]-p.x,m[14]-p.z)
   assert(corners.some(m=>distance(m)<1e-4))
   if(wrapped)assert.equal(sideBlocks.filter(m=>distance(m)<=40*f+.0001).length,2)
  }
  const fork=instances(feet,'fork-foot'),tenons=instances(feet,'cube')
  const perimeter=frame.bays.flat().length
  assert.equal(fork.length,wrapped?0:perimeter)
  assert.equal(tenons.length,frame.posts.length-fork.length)
  for(const m of fork){
   const block=[...corners,...sideBlocks].find(b=>Math.hypot(b[12]-m[12],b[14]-m[14])<1e-4)
   assert(block)
   near(m[13],block[13]+20*f)
  }
  if(wrapped){
   const sill=layer('柱腳方').children[0].geometry
   sill.computeBoundingBox()
   near(sill.boundingBox.max.y-sill.boundingBox.min.y,30*f)
   near(sill.boundingBox.max.z-frame.d,22.5*f)
   for(const t of tenons)near(t[13]+t[5]/2,sill.boundingBox.max.y)
  }
  const normals=frame.bays.map(([[a,b]])=>{
   const edge=b.clone().sub(a).normalize()
   const project=(x,z)=>x*edge.z-z*edge.x
   let outer=-Infinity
   for(let k=0;k<surface.count;k++)outer=Math.max(outer,project(surface.getX(k),surface.getZ(k)))
   return (x,z)=>outer-project(x,z)
  })
  let top=-Infinity
  for(let k=0;k<surface.count;k++)top=Math.max(top,surface.getY(k))
  const shafts=floor.flatMap(l=>instances(l,'hall-post'))
  for(const m of roots){
   const x=m[12],z=m[14],r=m[0]/2
   const aligned=t=>Math.hypot(t[12]-x,t[14]-z)<1e-4
   const foot=fork.find(aligned),shaft=shafts.find(aligned)
   const t=tenons.find(aligned)
   near(m[13]-m[5]/2,foot?foot[13]+foot[5]:t[13]+t[5]/2)
   near(m[13]+m[5]/2,top)
   near(shaft[13],top)
   for(const distance of normals)assert(distance(x,z)>r+.21)
   if(well)assert(x+r<=well.x0||x-r>=well.x1||z+r<=well.z0||z-r>=well.z1)
  }
 }
}
for(const postJoint of ['forked','wrapped']){
 checkUpperDecks({...cfg,postJoint,width:34,shape:'rect',layout:'rim',tiers:1,floors:2,porch:'ground',galleryDepth:4,balcony:false,jumps:2,roof:'xie',walls:'plaster'})
 for(const shape of ['rect','6','8'])for(const grade of [1,6,8])for(const balcony of [false,true]){
  checkUpperDecks({...cfg,shape,grade,postJoint,balcony,infill:grade===1?'wood':grade===8?'open':'plaster',layout:'inner',tiers:1,jumps:grade===1?3:grade===6?2:1,floors:3,porch:'all',galleryDepth:4,stairs:false})
 }
}
console.log('38 multi-story timber joint and deck variants passed')

for(const shape of ['rect','6','8'])for(const floors of [1,2,3]){
 const options={...cfg,shape,floors,tiers:2,jumps:floors,arm:['hua','xia','pizhu'][floors-1],
  walls:'plaster',layout:'rim',postJoint:floors===3?'wrapped':'forked',roof:shape==='rect'?'xie':'hip'}
 const model=pavilion(options,false,true)
 const plan=assemblySteps(model.levels)
 const roofFrame=plan.findLastIndex(s=>s.name==='椽架')
 const roofCover=plan.findIndex(s=>s.name==='屋面')
 const walls=plan.findIndex(s=>s.name==='牆壁')
 assert.ok(roofFrame>0&&walls>roofFrame&&roofCover>walls)
 plan.forEach((s,i)=>{
  if(s.name==='胡梯')assert.ok(i>roofFrame&&i<walls)
  if(s.fitting)assert.ok(i>roofFrame&&i<roofCover)
 })
 if(model.well)assert.equal(plan.filter(s=>s.name==='胡梯').length,floors-1)
 const families=labelBill(billOfMaterials(model.levels))
 const codes=new Set()
 for(const row of families){
  const reading=atlasReadings[row.ref]
  assert.ok(reading.quote&&reading.sources.length&&reading.intro.every(Boolean)&&reading.size.every(Boolean),row.ref)
  const sizes=plan.flatMap(step=>step.parts.filter(p=>p.id===row.id).map(p=>p.sizes))
  for(const [key,v] of row.variants){
   assert(!codes.has(v.code))
   codes.add(v.code)
   assert.equal(v.count,sizes.reduce((total,s)=>total+(s.get(key)||0),0))
  }
 }
 const meshes=plan.flatMap(s=>[...s.meshes])
 assert.equal(plan[0].name,'臺基')
 assert.ok(plan.findIndex(s=>s.name==='柱')<plan.findIndex(s=>s.name==='斗栱'))
 assert.equal(plan.filter(s=>s.title.includes('Base blocks')).length,floors)
 assert.ok(plan.every(s=>s.parts.length&&s.title&&!s.title.includes('undefined')))
 assert.equal(new Set(meshes).size,meshes.length)
 assert.equal(meshes.length,model.levels.flatMap(l=>l.children).length)
 const totals=parts=>{
  const counts={}
  for(const p of parts)counts[p.id]=(counts[p.id]||0)+p.samples.length
  return counts
 }
 assert.deepEqual(totals(plan.flatMap(s=>s.parts)),totals(billOfMaterials(pavilion(options).levels)))
}
console.log('9 assembly plans match their full bills of materials')

for(const infill of ['plaster','wood','open']){
 const options={...cfg,shape:'rect',width:34,layout:'rim',floors:2,tiers:1,
  porch:'all',galleryDepth:4,walls:'plaster',jumps:2,infill}
 const model=pavilion(options,false,true)
 checkBill(model.levels)
 const plan=assemblySteps(model.levels)
 const panels=plan.filter(s=>s.name.startsWith('內圈額上'))
 assert.equal(panels.length,infill==='open'?0:2)
 for(const panel of panels){
  assert.ok(plan.indexOf(panel)>plan.findLastIndex(s=>s.name==='斗栱'))
  assert.ok(panel.fitting)
  assert.ok([...panel.meshes].every(m=>m.material===materials[infill==='wood'?'wood':'cream']))
 }
 // Measure vertical extents of each instance, including rotated ties.
 const bounds=step=>{
  const box=new T.Box3(),matrix=new T.Matrix4()
  for(const mesh of step.meshes)for(let i=0;i<mesh.count;i++){
   mesh.getMatrixAt(i,matrix)
   box.union(mesh.geometry.boundingBox.clone().applyMatrix4(matrix))
  }
  return box
 }
 for(const storey of [1,2]){
  const floor=plan.filter(s=>s.storey===storey)
  const lintels=bounds(floor.find(s=>s.name==='闌額'))
  assert.ok(lintels.max.y-lintels.min.y<2)
  if(infill!=='open')near(bounds(panels[storey-1]).min.y,lintels.max.y)
 }
}
console.log('Inner gallery infill follows framing for both finishes and disappears in open mode')

assert.deepEqual([...dimensions(1)],['1 尺','30 cm','11.811″'])
assert.deepEqual([...dimensions(1.016)],['1.016 尺','30.48 cm','1′ 0″'])
