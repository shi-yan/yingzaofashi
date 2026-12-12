// Offline asset generator. Only branch ring centers and radii are retained.
// EZ Tree initializes textures on import. No image processing is needed here.
import * as THREE from 'three'
import {writeFileSync} from 'node:fs'
THREE.TextureLoader.prototype.load=()=>new THREE.Texture()
const {Tree}=await import('@dgreenheck/ez-tree')
function pine(seed,spread){
 const tree=new Tree()
 tree.loadPreset('Pine Medium')
 const {branch,leaves}=tree.options
 tree.options.seed=seed
 branch.children[0]=30
 branch.sections[1]=4
 branch.length[1]=spread
 branch.angle[1]=83
 branch.radius[0]=1.48
 branch.gnarliness[0]=.135
 branch.gnarliness[1]=.13
 branch.start[1]=.32
 leaves.count=0
 tree.generate()
 const vertices=tree.branches.verts
 let index=0
 const branches=Array.from({length:1+branch.children[0]},(_,id)=>{
  const level=id?1:0,segments=branch.segments[level]
  return Array.from({length:branch.sections[level]+1},()=>{
   const center=new THREE.Vector3()
   for(let i=0;i<segments;i++)center.add(new THREE.Vector3().fromArray(vertices,index+i*3))
   center.divideScalar(segments)
   const radius=center.distanceTo(new THREE.Vector3().fromArray(vertices,index))
   index+=3*(segments+1)
   return [...center.toArray(),radius].map(x=>Math.round(x*100)/100)
  })
 })
 if(index!==vertices.length)throw Error('Unexpected EZ Tree ring layout')
 return branches
}
writeFileSync(new URL('../../pine-data.js',import.meta.url),'// Branches generated with EZ Tree 1.1.0 (MIT) by Daniel Greenheck.\nconst pines='+JSON.stringify([pine(117,29),pine(412,24)])+'\n')
