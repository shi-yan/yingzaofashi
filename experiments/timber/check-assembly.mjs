import {runInNewContext} from 'node:vm'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const source=name=>readFileSync(new URL(name+'.js',import.meta.url),'utf8')
const js=name=>source('../../assets/js/'+name)
const {studyBuilding,qingPresets,qingPreset,assemblySteps,studyLayers,billOfMaterials,setStepVisibility,stepNote}=runInNewContext([
 ...['vendor/three.min','vendor/STLLoader','building-data','pavilion','bill','sequence','traditions'].map(js),
 ...['parts','qing-joinery','qing-frames','qing','hall'].map(source),
 '({studyBuilding,qingPresets,qingPreset,assemblySteps,studyLayers,billOfMaterials,setStepVisibility,stepNote})'
].join(';\n'),{atob,TextDecoder,URLSearchParams})
function totals(rows){
 const sizes=new Map()
 for(const row of rows)for(const [size,n] of row.sizes){
  const key=row.id+' '+size
  sizes.set(key,(sizes.get(key)||0)+n)
 }
 return [...sizes].sort()
}
const cases=Object.entries(qingPresets).map(([id])=>[id,qingPreset(id)])
for(const bracketJumps of [1,2,3,4])cases.push(['projection '+bracketJumps,{...qingPreset('enclosedHexagon'),bracketJumps,infillSets:0}])
for(const [id,c] of cases){
 const model=studyBuilding(c,true),plan=assemblySteps(model.levels)
 const meshes=new Set(model.levels.flatMap(l=>l.children))
 for(const step of plan){
  assert.ok(!step.unassigned&&step.parts.length&&!step.extent.isEmpty(),id+' '+step.title)
  assert.ok(stepNote(step).every(Boolean),step.title)
  for(const m of step.meshes)assert.ok(meshes.delete(m),id+' repeated '+m.name)
 }
 assert.equal(meshes.size,0,id)
 assert.deepEqual(totals(plan.flatMap(s=>s.parts)),totals(billOfMaterials(studyBuilding(c).levels)),id)
 const bracket=plan.filter(s=>s.focus)
 if(bracket.length){
  assert.equal(bracket.length,3*c.bracketJumps+6+(c.bracketJumps===3&&c.infillSets?2:0),id)
  assert.equal(bracket[0].parts[0].id,'大斗')
  assert.equal(bracket.at(-1).parts[0].id,'桁碗')
  for(let i=1;i<bracket.length;i++)assert.ok(bracket[i].course>=bracket[i-1].course)
  for(const step of bracket)for(const m of step.meshes)assert.equal(m.userData.course,step.course)
 }
 const last=plan.length-1
 for(const index of [last,1,last]){
  setStepVisibility(model,plan,plan[index],index)
  plan.forEach((step,i)=>{for(const m of step.meshes)assert.equal(m.visible&&m.parent.visible,i<=index,id)})
 }
 console.log(id,plan.length,'steps passed')
}
