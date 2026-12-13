// Verify the winding mask on the same instanced geometry used in Studio.
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import assert from 'node:assert/strict'
const source=name=>readFileSync(new URL(name+'.js',import.meta.url),'utf8')
const js=name=>source('../../assets/js/'+name)
const {studyBuilding,qingPreset,sectionSolid}=runInNewContext([
 js('vendor/three.min'),'const T=THREE',js('study-atlas'),js('section'),js('traditions'),
 ...['parts','qing-joinery','qing-frames','qing','hall'].map(source),
 '({studyBuilding,qingPreset,sectionSolid})'
].join(';\n'),{URLSearchParams})

// Each directed edge must cancel with its reverse, including the seam
// duplicated by TubeGeometry. A flipped cap fails even if both ends exist.
function balanced(g){
 const pos=g.attributes.position,idx=g.index,edges=new Map()
 const ids=new Map(),vertices=[]
 for(let i=0;i<pos.count;i++){
  const k=[pos.getX(i),pos.getY(i),pos.getZ(i)].map(x=>Math.round(x*1e6)).join(',')
  if(!ids.has(k))ids.set(k,ids.size)
  vertices.push(ids.get(k))
 }
 for(let i=0;i<(idx||pos).count;i+=3){
  for(let j=0;j<3;j++){
   const a=i+j,b=i+(j+1)%3
   const u=vertices[idx?idx.getX(a):a],v=vertices[idx?idx.getX(b):b]
   if(u===v)continue
   const k=Math.min(u,v)*ids.size+Math.max(u,v)
   edges.set(k,(edges.get(k)||0)+(u<v?1:-1))
  }
 }
 return [...edges.values()].every(n=>n===0)
}
for(const id of ['enclosedHexagon','imperial','gardenWalk']){
 const model=studyBuilding(qingPreset(id)),checked=new Set(),sheets=new Set()
 for(const l of model.levels)for(const m of l.children){
  const g=m.geometry
  if(checked.has(g))continue
  checked.add(g)
  const count=g.index?.count,body=sectionSolid(g)
  if(g.userData.sectionSheet){
   assert.equal(body,null)
   sheets.add(m.name)
  }else if(g.type==='TubeGeometry'){
   assert.equal(g.index.count,count)
   assert.notEqual(body,g)
   assert.ok(balanced(body),id+' '+m.name+' has an open winding mask')
  }else assert.equal(body,g)
 }
 assert.ok(sheets.has(id==='enclosedHexagon'?'望板':'瓦面'))
 if(id==='enclosedHexagon')assert.ok(sheets.has('腰檐')&&sheets.has('檐廊'))
 console.log(id,checked.size,'geometries checked')
}
