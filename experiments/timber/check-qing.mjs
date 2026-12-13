// Exercise the shared generators without a WebGL context.
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import assert from 'node:assert/strict'
import {roofClearance} from './roof-clearance.mjs'
const read=file=>readFileSync(new URL(file,import.meta.url),'utf8')
const {buildStudy,studySettings,qingPresets,memberNames,qingBrackets,workshop,qingBlocks,qingBlockGeometry,qingTriangles,qingSTL,V,minorSection,qingEvidence}=runInNewContext([
 read('../../assets/js/vendor/three.min.js'),'const T=THREE',
 read('../../assets/js/study-atlas.js'),read('parts.js'),read('qing-joinery.js'),read('qing-frames.js'),read('hall.js'),read('qing.js'),
 read('../../assets/js/qing-evidence.js'),read('../../assets/js/qing-export.js'),read('../../assets/js/traditions.js'),'({buildStudy,studySettings,qingPresets,memberNames,qingBrackets,workshop,qingBlocks,qingBlockGeometry,qingTriangles,qingSTL,V,minorSection,qingEvidence})'
].join('\n'),{URLSearchParams})

let total=0
function build(model,params){
 total++
 const design=studySettings(model,new URLSearchParams(params))
 const data=buildStudy(design)
 const counts={}
 for(const m of data.inventory){
  assert.ok(m.quaternion.toArray().every(Number.isFinite),m.name)
  assert.ok(memberNames[m.name],m.name)
  counts[m.name]=(counts[m.name]||0)+1
 }
 return {counts,design,data}
}
// Check the rendered geometry, independent of the generator's join function.
// Each strip of a gallery covering has three vertices along the run.
function galleryClearance(data,legs){
 const covers=data.inventory.filter(m=>m.name==='瓦面').slice(-legs).map(m=>{
  const v=m.geometry.attributes.position,n=v.count/3-1
  const axis=v.getX(0)===v.getX(2)?'getX':'getZ',run=axis==='getX'?'getZ':'getX'
  return p=>{
   const x=axis==='getX'?p.x:p.z,z=axis==='getX'?p.z:p.x
   const f=n*(x-v[axis](0))/(v[axis](3*n)-v[axis](0))
   if(f<-.001||f>n+.001)return false
   const i=Math.max(0,Math.min(n-1,Math.floor(f))),t=f-i
   const edge=(key,j)=>v[key](3*i+j)*(1-t)+v[key](3*i+3+j)*t
   return z>=edge(run,0)-1e-4&&z<=edge(run,2)+1e-4&&p.y<edge('getY',0)
  }
 })
 for(const m of data.inventory.filter(m=>m.name==='廊椽')){
  const v=m.geometry.attributes.position
  for(let i=0;i<v.count;i++){
   const p=V().fromBufferAttribute(v,i)
   if(!covers.some(inside=>inside(p)))assert.fail('Gallery rafter outside roof at '+p.toArray())
  }
 }
}
for(const preset of ['passage','gardenWalk','curved','eight','residence']){
 for(const returnWing of [1,2]){
  const {data}=build('qing',{...qingPresets[preset][1],returnWing,galleryBays:2,frontBays:3,brackets:0})
  galleryClearance(data,returnWing)
 }
}
// Interpolate the actual roof mesh over each vertex of the swept rafters.
function checkGable(data){
 const skin=data.inventory.find(m=>m.name==='瓦面').geometry.attributes.position
 const last=skin.count/5-1
 let clearance=Infinity
 for(const m of data.inventory.filter(m=>m.name==='椽')){
  const v=m.geometry.attributes.position
  for(let i=0;i<v.count;i++){
   const z=v.getZ(i)
   let a=0,b=last
   if(z<skin.getZ(a)||z>skin.getZ(b))continue
   while(b-a>1){
    const mid=(a+b)>>1
    if(skin.getZ(mid)<z)a=mid
    else b=mid
   }
   const t=(z-skin.getZ(a))/(skin.getZ(b)-skin.getZ(a))
   clearance=Math.min(clearance,skin.getY(a)*(1-t)+skin.getY(b)*t-v.getY(i))
  }
 }
 assert.ok(Number.isFinite(clearance)&&clearance>0,'Rafter clearance '+clearance)
}
for(const n of [4,5,6,7,8])for(const slopeScale of [80,120]){
 const {data}=build('qing',{frameRule:n===8?3:1,minorPurlins:n,frontBays:3,minorRun:4,slopeScale,bayWidth:9})
 checkGable(data)
}
for(const circlePosts of [4,6,8])for(const bayWidth of [9,10,14]){
 const {counts,data}=build('qing',{...qingPresets.round[1],circlePosts,bayWidth,eaveTiers:2})
 assert.equal(counts.檐柱,circlePosts)
 assert.equal(counts.檐廊短柱,circlePosts)
 assert.equal(counts.扒梁,2)
 assert.equal(counts.井口扒梁,2)
 const ring=data.inventory.find(m=>m.name==='望板').geometry.boundingBox.min.y
 for(const m of data.inventory.filter(m=>['扒梁','井口扒梁','交金墩','太平梁'].includes(m.name))){
  m.updateMatrix()
  const attr=m.geometry.attributes.position
  for(let i=0;i<attr.count;i++){
   const p=V().fromBufferAttribute(attr,i).applyMatrix4(m.matrix)
   assert.ok(p.y<ring-.5*Math.max(0,Math.hypot(p.x,p.z)-bayWidth/4),m.name+' through roof')
  }
 }
}
for(const returnWing of [1,2]){
 const {counts,data}=build('qing',{...qingPresets.wing[1],returnWing})
 galleryClearance(data,returnWing)
 assert.equal(counts.廊柱,returnWing===2?16:8)
 assert.ok(!counts.坐凳板&&!counts.倒掛楣子)
 const posts=data.inventory.filter(m=>m.name==='廊柱')
 assert.equal(new Set(posts.map(m=>[m.position.x,m.position.z].join())).size,posts.length)
 if(returnWing===2)for(const x of [-1,1])for(const z of [-1,1]){
  const corner=data.d+data.projection+24
  assert.ok(posts.some(m=>Math.abs(m.position.x+.68*data.w-2.35*x)<1e-6&&Math.abs(m.position.z-corner-2.35*z)<1e-6))
 }
 assert.equal(counts.廊枋,2*returnWing)
 assert.ok(counts.廊椽&&counts.雀替)
 if(returnWing===2){
  const [a,b]=data.inventory.filter(m=>m.name==='瓦面').slice(-2).map(m=>m.geometry.attributes.position)
  for(let i=0;i<a.count;i+=3)assert.ok(V().fromBufferAttribute(a,i+2).distanceTo(V().fromBufferAttribute(b,i))<1e-5)
 }
}
for(const frontBays of [3,5,7])for(const purlins of [5,7,9])for(const roofForm of [0,1]){
 const {counts,design:c,data}=build('qing',{frontBays,purlins,roofForm,
  storeys:2,gallery:roofForm,intervals:6,bayTaper:2,postHeight:90,
  infillSets:roofForm,roofRise:roofForm?75:125,projectionUnits:38})
 assert.equal(counts.桁,purlins-1)
 assert.equal(counts.脊桁,1)
 assert.equal(counts.下檐柱>0,true)
 assert.equal(!!counts.欄杆,!!c.gallery)
 assert.equal(!!data.groups.平身科,!!c.infillSets)
 assert.equal(!!counts.山花,!!roofForm)
 assert.ok(data.w>data.d)
 const tread=data.inventory.find(m=>m.name==='樓梯')
 for(const beam of data.inventory.filter(m=>m.name==='承重梁')){
  assert.ok(Math.abs(beam.position.x)-beam.scale.x/2>=tread.scale.x/2||
   Math.abs(beam.position.z)-beam.scale.z/2>Math.abs(tread.position.z))
 }
}
for(const bayWidth of [9,10,14])for(const upperSlope of [65,105]){
 const {counts,data}=build('qing',{roofForm:2,frontBays:1,brackets:0,enclosure:0,bayWidth,upperSlope,railing:2,columnRatio:105,eaveRatio:36})
 assert.equal(counts.由戧,4)
 assert.equal(counts.交金墩,4)
 assert.equal(counts.雷公柱,1)
 assert.equal(counts.檐柱,4)
 assert.ok(counts.腦椽>0)
 const find=name=>data.inventory.find(m=>m.name===name)
 const ring=find('檐桁'),skin=find('望板')
 const y=ring.position.y+ring.scale.x/2+bayWidth*.07*.3
 assert.ok(Math.abs(skin.geometry.boundingBox.min.y-(y+bayWidth/8))<1e-5)
}
for(const planShape of [0,1,2,3]){
 const {counts}=build('qing',{roofForm:2,frontBays:1,planShape,eaveTiers:3,bracketJumps:planShape+1})
 const sides=[4,6,8,6][planShape]
 assert.equal(counts.檐柱,sides)
 assert.equal(counts.腰檐,2*sides)
 assert.ok(counts.大斗)
 assert.equal(!!counts.重翹,planShape===3)
}
for(const roofForm of [2,3,4]){
 const {counts,data}=build('qing',{roofForm,frontBays:3,veranda:1,enclosure:3,brackets:0})
 assert.equal(!!counts.雷公柱,roofForm===2)
 assert.equal(!!counts.脊桁,roofForm!==2)
 assert.equal(!!counts.山尖,roofForm!==2)
 assert.equal(data.w===data.d,roofForm===2)
 assert.ok(counts.檻牆&&!counts.大斗)
}

for(const id of Object.keys(qingBlocks)){
 const geo=qingBlockGeometry(id)
 const mesh=qingTriangles({geo,scale:V(1,1,1)})
 assert.ok(mesh.closed,id)
 assert.equal(qingSTL(mesh).byteLength,84+50*mesh.faces.length)
 const [w,d,h]=qingBlocks[id]
 for(const [i,n] of [w,d,h].entries()){
  const coords=mesh.points.map(p=>p[i])
  assert.ok(Math.abs(Math.max(...coords)-Math.min(...coords)-n*300)<.001,id)
 }
}
for(let cun=1;cun<=6;cun+=.5)for(const kind of ['柱頭科','平身科','角科'])for(let jumps=1;jumps<=4;jumps++){
 const shop=workshop(),u=cun/10
 qingBrackets(shop,u,0,jumps)(0,0,0,kind)
 const [first,arm]=shop.inventory
 assert.equal(first.name,'大斗')
 assert.equal(first.userData.dimensions[0],qingBlocks[kind][0]*u)
 assert.equal(arm.position.y,1.2*u)
 assert.ok(shop.inventory.every(m=>Number.isInteger(m.userData.course)))
 assert.equal(shop.inventory.at(-1).userData.course,jumps+2)
 if(kind==='平身科'&&jumps===3){
  for(const [name,course] of [['十八斗',4],['廂拱',5]]){
   assert.ok(shop.inventory.some(m=>m.name===name&&m.position.z<0&&m.userData.course===course))
  }
 }
}
// Check the default pavilion against the two roof profiles. Check along
// straight beams too, since a chord can cross the roof between its ends.
function checkHexagon(data,c){
 const a=c.bayWidth/2,eave=2*a*c.columnRatio*c.eaveRatio/10000,R=a+eave
 const surface=name=>data.inventory.find(m=>m.name===name).geometry.boundingBox.min.y
 const upper=surface('望板')-a/4,lower=surface('腰檐'),h=eave*1.08
 const members=new Set(['抹角梁','由戧','老角梁','仔角梁','檐椽','腦椽','飛檐椽','椽頭','腰檐角梁'])
 for(const m of data.inventory){
  if(!members.has(m.name))continue
  const low=m.name==='腰檐角梁'||m.parent===data.groups.roof
  const pos=m.geometry.attributes.position
  m.updateMatrix()
  function clearance(v){
   v.applyMatrix4(m.matrix)
   const turn=Math.PI/3,theta=Math.atan2(v.x,v.z)
   const angle=theta-turn*Math.round(theta/turn)
   const z=Math.hypot(v.x,v.z)*Math.cos(angle),x=Math.abs(z*Math.tan(angle))/Math.tan(turn/2)
   const f=Math.max(0,z-a)/eave
   if(f>(low?1.28:1)+1e-5)return // heads projecting beyond the fascia
   const y=low?lower+h*(.48*Math.max(0,1-f/1.28)**1.5+.16*(x/z)**4*(f/1.28)**2):
    upper+(z<a/2?a/4+(a/2-z)*c.upperSlope/100:(a-z)/2)+(.21*eave+c.cornerLift*(x/R)**4)*f*f
   assert.ok(v.y<y+1e-5,m.name+' above '+(low?'lower':'upper')+' roof by '+(v.y-y))
  }
  for(let i=0;i<pos.count;i++)clearance(V().fromBufferAttribute(pos,i))
  if(['老角梁','腰檐角梁','由戧','抹角梁'].includes(m.name)){
   for(const x of [-.5,.5])for(let j=1;j<40;j++)clearance(V(x,j/40-.5,-.5))
  }
 }
}
// Short and long eaves, all five hall roofs and six compact plans.
for(const roofForm of [0,1,2,3,4])for(const [projectionUnits,cornerUnits,roofRise,bracketJumps,eaveTiers] of [[22,16,125,4,1],[30,10,100,3,1],[38,4,75,1,3]]){
 const {data,design}=build('qing',{frontBays:3,roofForm,projectionUnits,cornerUnits,roofRise,bracketJumps,eaveTiers,infillSets:0})
 assert.deepEqual(roofClearance(data,V,design),{},JSON.stringify(design))
}
for(const [planShape,circlePosts] of [[0,6],[1,6],[2,6],[3,4],[3,6],[3,8]]){
 for(const [bayWidth,columnRatio,eaveRatio,cornerLift,upperSlope,eaveTiers,bracketJumps] of [
  [9,65,20,1.4,105,2,4],[14,105,36,1.4,65,3,3],[9,65,20,.4,65,1,4],[14,65,20,1.4,105,3,2],[10,80,30,.94,76,1,0]
 ]){
  const c={roofForm:2,frontBays:1,planShape,circlePosts,bayWidth,columnRatio,eaveRatio,cornerLift,upperSlope,eaveTiers,brackets:+!!bracketJumps,bracketJumps:bracketJumps||3,infillSets:0}
  const {data}=build('qing',c)
  assert.deepEqual(roofClearance(data,V,c),{},JSON.stringify(c))
 }
}
for(const returnWing of [1,2])for(const galleryBays of [2,5]){
 for(const preset of ['imperial','passage','eight']){
  const {data}=build('qing',{...qingPresets[preset][1],frontBays:3,returnWing,galleryBays,
   bayWidth:galleryBays===2?9:14,slopeScale:galleryBays===2?80:120,projectionUnits:22,infillSets:0})
  assert.ok(data.inventory.some(m=>m.name==='廊椽'))
  galleryClearance(data,returnWing)
 }
}
// Probe the front lower roof at the actual triangulated surface. Include
// points along the purlin span, where the corner upturn is absent.
for(const bracketJumps of [3,4]){
 const {data}=build('qing',{...qingPresets.enclosedHexagon[1],bayWidth:9,columnRatio:65,eaveRatio:20,cornerLift:1.4,upperSlope:105,bracketJumps})
 const g=data.inventory.find(m=>m.name==='腰檐').geometry
 const pos=g.attributes.position,idx=g.index
 const outer=g.boundingBox.max.z,inner=g.boundingBox.min.z
 const inside=p=>{
  const u=(1+p.x/(p.z*Math.tan(Math.PI/6)))*24,v=(p.z-inner)/(outer-inner)*10
  if(u<0||u>48||v<0)return
  assert.ok(v<10,'Bearing outside lower roof')
  const start=6*(Math.min(47,Math.floor(u))*10+Math.floor(v))
  for(let j=start;j<start+6;j+=3){
   const [a,b,c]=[0,1,2].map(t=>V().fromBufferAttribute(pos,idx.getX(j+t)))
   const det=(b.z-c.z)*(a.x-c.x)+(c.x-b.x)*(a.z-c.z)
   const s=((b.z-c.z)*(p.x-c.x)+(c.x-b.x)*(p.z-c.z))/det
   const t=((c.z-a.z)*(p.x-c.x)+(a.x-c.x)*(p.z-c.z))/det
   if(Math.min(s,t,1-s-t)<-1e-4)continue
   assert.ok(p.y<a.y*s+b.y*t+c.y*(1-s-t),'Bearing through lower roof')
   return
  }
  assert.fail('No covering triangle')
 }
 for(const id of ['桁碗','挑檐桁']){
  const members=data.inventory.filter(m=>m.name===id&&m.position.z>4.49)
  assert.ok(members.length)
  for(const m of members){
   m.updateMatrix()
   const attr=m.geometry.attributes.position
   for(let i=0;i<attr.count;i++){
    const p=V().fromBufferAttribute(attr,i).applyMatrix4(m.matrix)
    inside(p)
    if(id==='挑檐桁'){p.x=0;inside(p)}
   }
  }
 }
}
for(const [id,[,params]] of Object.entries(qingPresets)){
 const {counts,data,design}=build('qing',params)
 if(id==='enclosedHexagon'){
  assert.deepEqual(studySettings('qing'),design)
  assert.equal(counts.檐柱,6)
  assert.equal(counts.腰檐,6)
  assert.ok(counts.檻牆)
  assert.equal(counts.平板枋,6)
  assert.ok(!counts.花梁頭)
  checkHexagon(data,design)
 }
 for(const group of Object.values(data.groups))for(const key of new Set(group.children.map(m=>m.name))){
  const e=qingEvidence(design,key,group.name)
  assert.ok(e.url.startsWith('https://')&&!/undefined|NaN/.test(e.rule),id+' '+key)
 }
 if(id==='pavilion'){
  assert.equal(counts.枕頭木,8)
  assert.equal(counts.瓦口,4)
  for(const name of ['枕頭木','瓦口']){
   const m=data.inventory.find(m=>m.name===name)
   assert.ok(qingTriangles({geo:m.geometry,scale:m.scale}).closed,name)
   assert.equal(qingEvidence(design,name,m.parent.name).level,'Derived')
  }
 }
 if(id==='imperial'){
  const arms=data.inventory.filter(m=>m.name==='正心瓜拱')
  assert.equal(new Set(arms.map(m=>m.userData.cut)).size,2)
  assert.equal(counts.望板,4)
  assert.ok(counts.閘檔板)
  const find=name=>data.inventory.find(m=>m.name===name&&m.position.z===16.5)
  const stack=['天花枋','天花墊板','老檐枋','老檐墊板'].map(find)
  const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-5,a+' vs '+b)
  close(stack[1].scale.y,.75)
  close(stack[1].scale.z,.25)
  close(find('金柱').scale.y,21.37)
  for(let i=1;i<stack.length;i++)close(stack[i-1].position.y+stack[i-1].scale.y/2,stack[i].position.y-stack[i].scale.y/2)
  const purlin=data.inventory.find(m=>m.name==='桁'&&m.position.z===stack[3].position.z)
  close(stack[3].position.y+.5,purlin.position.y-purlin.scale.x/2)
  assert.equal(data.groups.角科.children.filter(m=>m.name==='大斗').length,4)
 }
 if(id==='gateTower')assert.ok(counts.拱券&&!counts.下檐柱&&!counts.樓梯)
 if(id==='lookout')assert.ok(counts.窗間牆&&!counts.拱券)
 if(id==='gate')assert.equal(counts.門扇,2)
 if(id==='gardenWalk'){
  assert.equal(counts.坐凳板,14)
  assert.ok(counts.坐凳欄杆&&counts.倒掛楣子)
  for(const m of data.inventory){
   if(m.name==='廊柱')assert.equal(m.geometry.type,'BoxGeometry')
   if(m.name==='坐凳板'){
    assert.equal(m.scale.x,.65)
    assert.equal(m.scale.z,.2)
    assert.ok(Math.abs(m.position.y+.1-.74-1.55)<1e-6)
   }
  }
 }
 if(id==='wing')assert.ok(counts.廊柱&&counts.廊梁)
 if(id==='storehouse')assert.ok(counts.九架梁)
 if(id==='eight'){
  assert.equal(counts.金桁,6)
  assert.ok(counts.六架梁&&counts.四架梁&&counts.月梁&&!counts.正脊)
  const {section,h,d}=minorSection(design)
  assert.equal(+h.toFixed(2),9.6)
  assert.equal(+d.toFixed(2),.84)
  assert.equal(section[0][0],-14.5)
 }
}
for(const n of [4,5,6,7,8]){
 const {counts}=build('qing',{frameRule:n===8?3:1,minorPurlins:n,minorRun:2.5,bodyDepth:18,slopeScale:80,bayWidth:14,frontBays:3})
 assert.equal(counts.檐桁+counts.金桁+(counts.脊桁||0),n)
}
console.log(total,'Qing buildings, 132 bracket assemblies and six block meshes passed')
