// Run from the project root. Pin expected examples separately from the generators.
// Print a Markdown report even when an example fails.
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
const read=file=>readFileSync(file,'utf8')
const source=name=>read('assets/js/'+name+'.js')
const song=runInNewContext([source('vendor/three.min'),source('vendor/STLLoader'),source('building-data'),source('pavilion'),source('paint-rules'),'({fenInCun,songBorder})'].join(';\n'),{atob,TextDecoder})
const catalog=runInNewContext(source('catalog')+';catalog')
const passages=JSON.parse(read('assets/data/passages.json'))
const q=runInNewContext([source('vendor/three.min'),'const T=THREE',source('study-atlas'),
 ...['parts','qing-joinery','qing-frames','hall','qing'].map(id=>read('experiments/timber/'+id+'.js')),
 source('traditions'),source('qing-evidence'),source('paint-rules'),
 '({qingOil,qingSource,qingEvidence,qingPreset,qingPresets,buildStudy})'
].join(';\n'),{URLSearchParams})
const log=console.log
let failures=0,checks=0
function record(ok,what,detail){
 checks++
 if(!ok)failures++
 log('| '+(ok?'Pass':'FAIL')+' | '+what+' | '+detail+' |')
}
function measure(title,actual,expected){
 const ok=actual.length===expected.length&&actual.every((v,i)=>Math.abs(v-expected[i])<1e-5)
 record(ok,title,'Expected '+expected.join(' × ')+', measured '+actual.map(n=>Number(n.toFixed(5))).join(' × '))
}
const link=(id,title)=>'['+title+']('+q.qingSource(id).url+')'
log('# Timber model audit\n')
log('This checks selected reference examples and local citation coverage. An entry with a citation can still have incorrect geometry. No chapter is counted as complete.\n')
log('Regenerate from the project root with `node assets/scripts/audit-traditions.mjs > experiments/timber/AUDIT.md`. Run `node experiments/timber/check-qing.mjs` separately for geometric checks.\n')
log('## Reference checks\n\n| Result | Example | Observation |\n|---|---|---|')
const song4='https://zh.wikisource.org/zh-hant/營造法式/第四卷'
for(const [i,width] of [9,8.25,7.5,7.2,6.6,6,5.25,4.5].entries()){
 const item=catalog.items.find(a=>a.id==='cai-'+(i+1))
 const unit=song.fenInCun(i+1)
 measure('[Song IV]('+song4+') grade '+(i+1)+', Studio and Atlas width × thickness in cun',
  [15*unit,10*unit,item?.dims[2]??NaN,item?.dims[1]??NaN],[width,width*2/3,width,width*2/3])
}
const song14='[Song XIV](https://zh.wikisource.org/zh-hant/營造法式/第十四卷)'
for(const [i,fen] of [.6,.55,.5,.48,.44,.4,.35,.3].entries()){
 const beam=song.songBorder(i+1,'beam'),arm=song.songBorder(i+1,'arm')
 measure(song14+' grade '+(i+1)+' beam and arm borders and clear bands in chi',
  [beam.border,beam.clear,arm.border,arm.clear],[fen/5,fen/7.5,fen/10,fen/15])
}
const single={...q.qingPreset('imperial'),bracketJumps:1,paintRule:0}
measure(link('paint','Qing 59')+' 單昂 貼金油 in qian per set at 1, 2½, 5 and 6 cun',
 [1,2.5,5,6].map(doukou=>q.qingOil({...single,doukou})??NaN),[1.08,6.78,27.2,39.06])
record([{brackets:0},{bracketJumps:2},{paintRule:1},{doukou:1.25},{frameRule:1}].every(change=>q.qingOil({...single,...change})===null),
 'Qing gilding schedule exclusions','No extrapolation to other assemblies, ink finishes or intermediate sizes')
const missing=catalog.items.filter(a=>[0,1].some(i=>{
 const text=passages[a.id]?.[i]
 return !text||!a.sources?.[i]?.url.endsWith('#:~:text='+encodeURIComponent(text))
}))
record(!missing.length,'Song Atlas paired passage keys',catalog.items.length+' entries, missing '+(missing.map(m=>m.id).join(', ')||'none'))
const rows=[],review=new Map()
for(const id of Object.keys(q.qingPresets)){
 const cfg=q.qingPreset(id),data=q.buildStudy(cfg)
 const parts=new Map(),counts={Documented:0,Derived:0,Reconstructed:0,Illustrative:0}
 for(const m of data.inventory){
  const key=m.parent.name+'/'+m.name
  if(parts.has(key))continue
  const e=q.qingEvidence(cfg,m.name,m.parent.name)
  parts.set(key,e)
  if(!Object.hasOwn(counts,e.level)||!e.rule||!e.url.startsWith('https://'))record(false,id,key)
  counts[e.level]++
  if(['Illustrative','Reconstructed'].includes(e.level)){
   if(!review.has(m.name))review.set(m.name,new Set())
   review.get(m.name).add(id)
  }
 }
 rows.push('| '+[id,...Object.values(counts)].join(' | ')+' |')
 const find=(name,group)=>data.inventory.find(m=>m.name===name&&(!group||m.parent.name===group))
 const size=(name,axis,group)=>find(name,group)?.userData.dimensions[axis]??NaN
 if(id==='imperial'){
  measure(link('hall','Qing 1')+' clear eave shaft height × diameter in chi',[size('檐柱',1),size('檐柱',0)],[14.2,1.5])
  for(const [name,length,h,d] of [['大額枋',17.75,1.5,1.3],['小額枋',17.75,1,.8],['由額墊板',17.75,.5,.25],['平板枋',19.25,.5,.75]]){
   const centre=data.inventory.find(m=>m.name===name&&Math.abs(m.position.x)<1e-6&&m.position.z>0)
   measure(link('hall','Qing 1')+' central bay '+name+' in chi',centre?.userData.dimensions||[],[length,h,d])
  }
  const bay=data.groups.平身科.children
  const count=name=>bay.filter(m=>m.name===name).length
  measure(link('joint','Qing 29')+' 十八斗 and 廂拱 per 單翹重昂平身科',[count('十八斗')/count('大斗'),count('廂拱')/count('大斗')],[6,2])
  measure(link('hall','Qing 1')+' inner column height and ceiling board height × thickness in chi',
   [size('金柱',1),size('天花墊板',1),size('天花墊板',2)],[21.37,.75,.25])
  for(const [group,ref,w] of [['平身科','bay',3],['柱頭科','post',4]])
   measure(link(ref,'Qing 28')+' '+group+' block length × depth × height in doukou',
    [0,2,1].map(i=>size('大斗',i,group)*10/cfg.doukou),[w,3,2])
 }
 if(id==='eight')measure(link('eight','Qing 8')+' eave post height × diameter in chi',[size('檐柱',1),size('檐柱',0)],[9.6,.84])
 if(id==='pavilion'){
  for(const [name,dims] of [['抹角梁',[7.29,1.08,.9]],['交金墩',[2.1,.4,.7]],['花梁頭',[2.94,.9,.9]],['枕頭木',[2.29,.52,.21]]])
   measure(link('square','Qing 22')+' '+name+' length × height × thickness in chi',find(name)?.userData.dimensions||[],dims)
 }
 if(id==='pavilion'){
  const strip=find('瓦口'),v=strip.geometry.attributes.position
  const ends=[]
  for(let i=0;i<v.count;i++)if(Math.abs(v.getX(i)-7.4)<1e-5)ends.push(v.getY(i))
  measure(link('square','Qing 22')+' 瓦口 projected span × section height × thickness in chi',
   [size('瓦口',0),Math.max(...ends)-Math.min(...ends),size('瓦口',2)],[14.8,.1,.05])
 }
 if(id==='pavilion')measure(link('square','Qing 22')+' eave post height × diameter in chi',[size('檐柱',1),size('檐柱',0)],[8,.7])
 if(id==='round')measure(link('round','Qing 23')+' long and short beam lengths in chi',[size('扒梁',0),size('井口扒梁',1)],[8.71,5])
}
log('\n'+checks+' checks, '+failures+' failures. Grade 7 follows the stated section dimensions. The Atlas notes a conflicting gloss.\n')
log('## Known gaps outside those checks\n')
log('- '+song14+' supplies border ratios and colour combinations. The flowers, layout on cut faces and display swatches are interpretations.')
log('- '+link('paint','Qing 59')+' supplies single-ang bracket quantities. '+link('courtPaint','Court manual VII')+' also lists painted beam work. The scrolling designs, placement on other frames and RGB values remain illustrative.')
log('- '+link('corner','Qing 3')+' describes raised corner rafters. The attached gallery cut follows modeled roof coverage. Historical bearing and water drainage remain unresolved.')
log('\n## Chapter review map\n')
log('This is a manually maintained index of review priorities by volume. Only the examples above are tested against pinned numbers. D = selected documented rule, R = reconstruction, I = illustrative, ? = unreviewed, — = outside this check. These labels do not certify a whole chapter.\n')
for(const [book,total,url] of [['Song',34,'https://zh.wikisource.org/zh-hant/營造法式'],['Qing',74,'https://www.shidianguji.com/book/JZ001/chapter/1l6pcbymea5gj']]){
 const sections=JSON.parse(read('assets/data/chapter-audit.json'))[book]
 log('### ['+book+' contents]('+url+')\n')
 log('| Volumes | Scope | Parts | Dimensions | Assembly | Appearance | Next review |\n|---|---|---|---|---|---|---|')
 let next=1
 for(const [start,end,scope,status,review] of sections){
  if(start!==next||end<start||!/^[DRI?—]{4}$/.test(status))throw Error(book+' invalid entry at '+next)
  log('| '+[start===end?start:start+'–'+end,scope,...status,review].join(' | ')+' |')
  next=end+1
 }
 if(next!==total+1)throw Error(book+' incomplete chapter index')
 log('')
}
log('\n## Qing evidence by preset\n\nEach row counts distinct part names per layer. Labels describe individual claims, not complete members.\n')
log('| Preset | Documented | Derived | Reconstructed | Illustrative |\n|---|---:|---:|---:|---:|')
log(rows.join('\n'))
log('\n## Review queue\n\nQing part names with reconstructed or illustrative claims, ordered by number of affected presets.\n')
for(const [name,ids] of [...review].sort((a,b)=>b[1].size-a[1].size))log('- '+name+' ('+ids.size+' presets, e.g. '+[...ids].slice(0,2).join(', ')+')')
log('\n### Song Atlas gaps recorded by the catalog\n')
for(const [i,gap] of catalog.gaps.entries())log('- **'+catalog.groups[i].join(' · ')+'** — '+gap)
process.exitCode=failures?1:0
