// Geometry checks independent of a browser or GPU.
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import assert from 'node:assert/strict'
const js=['vendor/three.min.js','vendor/STLLoader.js','building-data.js','pavilion.js']
const {pavilion,foldLine}=runInNewContext(js.map(p=>readFileSync(p,'utf8')).join(';\n')+';({pavilion,foldLine})',{atob,console,TextDecoder})
const cfg={width:24,depth:22,nx:3,nz:2,splits:2,height:11,grade:6,pitch:64,eaves:4,lift:82,rails:true,profile:'fold'}
assert.equal(foldLine(4)[3],.65)
for(const shape of ['6','8','rect']){
 for(const tiers of [1,2,3]){
  for(const layout of ['rim','inner']){
   const inner=layout==='inner'
   const {plan,levels}=pavilion({...cfg,shape,layout,tiers})
   const expected=shape==='rect'?(inner?12:10):+shape*(2+Number(inner))
   assert.equal(plan.posts.length,expected)
   assert.equal(levels.length,5+2*tiers+tiers-1)
   assert.equal(levels.find(l=>l.name.startsWith('斗')).children.reduce((n,m)=>n+m.count,0),9*expected)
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
 assert.equal(instances('leaf'),2*floors)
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
