// Exercise the shared generators without a WebGL context.
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import assert from 'node:assert/strict'
const read=file=>readFileSync(new URL(file,import.meta.url),'utf8')
const {buildStudy,studySettings}=runInNewContext([
 read('../../assets/js/vendor/three.min.js'),'const T=THREE',
 read('../../assets/js/study-atlas.js'),read('parts.js'),read('hall.js'),read('qing.js'),
 read('../../assets/js/traditions.js'),'({buildStudy,studySettings})'
].join('\n'),{URLSearchParams})

function build(model,params){
 const design=studySettings(model,new URLSearchParams(params))
 const data=buildStudy(design)
 const counts={}
 for(const m of data.inventory){
  assert.ok(m.quaternion.toArray().every(Number.isFinite),m.name)
  counts[m.name]=(counts[m.name]||0)+1
 }
 return {counts,design,data}
}
for(const frontBays of [3,5,7])for(const purlins of [5,7,9])for(const roofForm of [0,1]){
 const {counts,design:c,data}=build('hall',{frontBays,purlins,roofForm,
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
 const {counts,data}=build('qing',{bayWidth,upperSlope,railing:2,columnRatio:105,eaveRatio:36})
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
console.log('18 hall and 6 pavilion configurations passed')
