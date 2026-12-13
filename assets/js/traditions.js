// Shared by Studio and Atlas. Dimensions are in the generator's native units.
const traditions={
 song:{name:'宋式樓閣 · Song pavilion'},
 qing:{name:'四角攢尖亭 · Square pavilion',source:'工程做法 · Vol. 22',url:'https://www.shidianguji.com/book/JZ001/chapter/1l6pccxcmrmdr',
  note:'The default span ratios follow Vol. 22. Four inclined supports carry the suspended apex post. Roof pitch, railings and joinery are illustrative.',
  groups:{bayWidth:['平面與柱架','Plan & frame'],upperSlope:['屋頂','Roof']},
  controls:{
   bayWidth:['面闊 · Span',10,9,14,.5],
   columnRatio:['柱高 / 面闊 · Height / span',80,65,105,5,'%'],
   railing:['欄杆 · Railings',0,0,2,1,'',['無|None','三面|3 sides','四面|Entry gap']],
   upperSlope:['上舉 · Upper rise / run',76,65,105,1,'%'],
   eaveRatio:['出檐 / 柱高 · Eaves / height',30,20,36,1,'%'],
   cornerLift:['起翹 · Corner lift',.94,.4,1.4,.02]}},
 hall:{name:'清式殿堂 · Qing hall',source:'工程做法 · Vol. 1',url:'https://www.shidianguji.com/book/JZ001/chapter/1l6pcc0ho8sv7',
  note:'The default nine-purlin hip roof uses Vol. 1 as its starting point. Other layouts, gables, storeys, bracket corners and concealed cuts are experimental.',
  groups:{frontBays:['平面','Footprint'],storeys:['樓層與圍護','Storeys & enclosure'],doukou:['柱架與斗科','Frame & brackets'],roofForm:['屋頂','Roof']},
  controls:{
   frontBays:['面闊 · Front bays',5,3,7,2,''],
   intervals:['明間 · Center intervals',7,6,8,1,''],
   bayTaper:['次間收分 · Side bays',1,0,2,1,'',['等寬|Equal','減一|−1','遞減|Taper']],
   purlins:['進深 · Purlin count',9,5,9,2,''],
   storeys:['層數 · Storeys',1,1,2,1,'',['單層|One','雙層|Two']],
   lowerWall:['下層 · Lower walls',1,0,2,1,'',['開敞|Open','明間開|Entry','隔扇|Screens']],
   gallery:['外廊 · Upper gallery',1,0,1,1,'',['無|None','周圍|Wraparound']],
   enclosure:['殿身 · Hall walls',2,0,2,1,'',['開敞|Open','明間開|Entry','隔扇|Screens']],
   doukou:['斗口 · Module',2.5,2,3,.5,'寸 cun'],
   postHeight:['檐高 · Eave height',70,60,90,2,'斗口'],
   infillSets:['平身科 · Bay brackets',1,0,1,1,'',['柱上|Posts only','滿排|Full']],
   roofForm:['屋頂 · Roof type',0,0,1,1,'',['廡殿|Hip','歇山|Hip & gable']],
   roofRise:['舉架 · Pitch scale',100,75,125,5,'%'],
   projectionUnits:['出檐 · Overhang',30,22,38,2,'斗口'],
   cornerUnits:['起翹 · Corner lift',10,2,16,1,'斗口']}},
 nagare:{name:'一間社流造 · Nagare shrine',source:'新編雛形 · Note 11',url:'https://www.jstage.jst.go.jp/article/aija/78/683/78_213/_pdf#page=9',
  note:'The principal post diameter is one tenth of the bay width. Porch depth changes the run of the front roof.',
  controls:{bayWidth:['柱間 · Bay width',6,5,8,.1],porchRatio:['向拝 · Porch / bay',55,45,80,1,'%']}},
 shoin:{name:'書院造 · Shoin residence',source:'JAANUS · Shoin-zukuri',url:'https://aisf.or.jp/~jaanus/deta/sOri2/shoinzukuri.htm',
  note:'Each room adds two bays and eight nominal mats. Slide the screens and use the rooms view to see the partitions.',
  controls:{rooms:['室數 · Rooms',3,2,4,1,''],bayWidth:['柱間 · Bay width',6.3,6,9,.1],screensOpen:['障子 · Screens open',84,0,100,1,'%']}},
 wayo:{name:'和様仏堂 · Wayō hall',source:'JAANUS · Demitsudo',url:'https://www.aisf.or.jp/~jaanus/deta/d/demitsudo.htm',
  note:'Add bays in pairs to preserve the central doorway. The crossed bracket arms share a central bearing block.',
  controls:{frontBays:['正面 · Front bays',5,5,7,2,''],bayWidth:['柱間 · Bay width',8,6,9,.1]}},
 minka:{name:'合掌造 · Gasshō farmhouse',source:'JAANUS · Gasshō-zukuri',url:'https://www.aisf.or.jp/~jaanus/deta/g/gasshouzukuri.htm',
  note:'The first two bays keep their earthen floor. Changing the roof pitch changes the paired timbers and the attic height.',
  controls:{frontBays:['正面 · Front bays',6,5,8,1,''],bayWidth:['柱間 · Bay width',6,6,9,.1],roofAngle:['屋根 · Roof pitch',53,45,60,1,'°']}}
}
// Keep deferred studies out of the picker, shared links and saved-design browser.
const visibleCollections=[['中國 · Song',['song']],['中國 · Qing',['hall','qing']]]
const modelEnabled=id=>visibleCollections.some(([,ids])=>ids.includes(id))
function modelPicker(select){
 for(const [label,ids] of visibleCollections){
  const group=document.createElement('optgroup')
  group.label=label
  for(const id of ids)group.append(new Option(traditions[id].name,id))
  select.append(group)
 }
}
function studySettings(model,params=new URLSearchParams()){
 const settings={model}
 for(const [key,[,value,min,max,step]] of Object.entries(traditions[model].controls||{})){
  const raw=params.has(key)?Number(params.get(key)):value
  const x=Number.isFinite(raw)?Math.max(min,Math.min(max,raw)):value
  settings[key]=+(min+Math.round((x-min)/step)*step).toFixed(3)
 }
 return settings
}
function studyUnit(model){
 return ['qing','hall'].includes(model)?'chi':'shaku'
}
function studyNotes(model){
 const m=traditions[model]
 return '<p>試作 · Experimental model</p><p>'+m.note+'</p><p>尺寸及榫卯部分為示意。<br>Profiles, joints and finishes include illustrative choices. Measurements describe model bounds. One '+studyUnit(model)+' is displayed as approximately 30 cm.</p><p><a target="_blank" rel="noopener" href="'+m.url+'">'+m.source+' ↗</a></p>'+
 (model==='hall'?'<p><a target="_blank" rel="noopener" href="https://www.shidianguji.com/book/JZ001/chapter/1l6pcd59bpn37">斗科安裝 · Vol. 29 ↗</a></p>':'')
}
const studyLayers={
 stone:'基座 · Foundation',lower:'下層 · Lower frame',upperDeck:'平座 · Upper deck',base:'基座 · Foundation',floor:'地板 · Floor',deck:'外廊 · Veranda',frame:'木架 · Frame',
 柱頭科:'柱頭科 · Column brackets',平身科:'平身科 · Bay brackets',角科:'角科 · Corner brackets',
 screens:'隔扇與牆 · Enclosure',attic:'閣樓 · Attic',rafters:'椽架 · Rafters',roof:'屋面 · Roof'
}
const memberNames={
 由戧:'Upper hip support',腦椽:'Upper rafter',交金墩:'Purlin support',老角梁:'Lower hip beam',仔角梁:'Upper hip beam',欄杆:'Railing',望柱:'Rail post',
 下檐柱:'Lower post',承重梁:'Floor beam',樓板:'Floorboard',樓梯:'Stair tread',梯梁:'Stair stringer',山花:'Gable panel',博風板:'Bargeboard',戧脊:'Corner ridge',
 台明:'Platform',踏步:'Steps',柱礎:'Column base',檐柱:'Eave column',柱箍:'Collar',檐枋:'Eave tie',墊板:'Packing board',彩畫:'Painted trim',花梁頭:'Beam head',檐桁:'Eave purlin',金桁:'Inner purlin',抹角梁:'Diagonal beam',金枋:'Inner tie',檐椽:'Eave rafter',飛檐椽:'Flying rafter',椽頭:'Rafter tip',角梁:'Hip beam',望板:'Roof board',連檐:'Fascia',筒瓦:'Tile roll',瓦當:'Tile end',瓦釘:'Tile pin',垂脊:'Hip ridge',雷公柱:'King post',承梁:'Support beam',寶頂:'Finial',
 大額枋:'Architrave',平板枋:'Bearing plate',正心枋:'Central tie',挑檐枋:'Projecting tie',大斗:'Main block',大斗底:'Block foot',單翹:'Projecting arm',十八斗:'Outer block',十八斗底:'Outer block foot',正心瓜拱:'Short central arm',槽升:'Slotted block',槽升底:'Slotted block foot',頭昂:'First descending arm',正心萬拱:'Long central arm',單才瓜拱:'Short cross arm',三才升:'Small block',三才升底:'Small block foot',二昂:'Second descending arm',單才萬拱:'Long cross arm',廂拱:'Outer arm',螞蚱頭:'Projecting head',撐頭木:'Head support',桃尖梁:'Projecting beam',金柱:'Inner post',山牆:'End wall',隔扇:'Panel',裙板:'Lower panel',窗紙:'Window paper',欞:'Lattice',桁:'Purlin',山面桁:'End purlin',七架梁:'Seven-purlin beam',五架梁:'Five-purlin beam',瓜柱:'Strut',三架梁:'Three-purlin beam',脊桁:'Ridge purlin',椽:'Rafter',瓦面:'Roof surface',脊飾:'Ridge ornament',正脊:'Main ridge',脊筒:'Ridge roll',正吻:'Ridge end',
 基壇:'Platform',木階:'Timber step',礎石:'Base stone',身舎柱:'Main post',金具:'Fitting',向拝柱:'Porch post',貫:'Through tie',長押:'Horizontal rail',妻板:'Gable board',向拝繋梁:'Porch tie',肘木:'Bracket arm',斗:'Bearing block',母屋:'Purlin',束:'Short post',梁:'Beam',叉首:'Raking strut',縁束:'Veranda post',階桁:'Stringer',棟木:'Ridge beam',向拝桁:'Porch beam',虹梁:'Rainbow beam',縁板:'Veranda board',板壁:'Board wall',方立:'Door jamb',扉:'Door',扉板:'Door board',八双金具:'Strap fitting',鋲:'Stud',飾金具:'Decorative fitting',小壁:'Transom',高欄:'Railing',登高欄:'Stair rail',垂木:'Rafter',木口:'End grain',茅負:'Eave fascia',屋根:'Roof surface',軒付:'Eave edge',葺足:'Roof course',破風:'Bargeboard',破風縁:'Bargeboard trim',覆輪:'Edge cap',大棟:'Ridge',棟端:'Ridge end',懸魚:'Gable pendant',六葉:'Rosette',
 土台下:'Foundation',角柱:'Square post',大引:'Floor girder',土台:'Sill',縁框:'Veranda edge',板戸:'Plank door',框:'Frame',桟:'Rail',羽目板:'Boarding',障子:'Shōji panel',腰板:'Lower board',組子:'Lattice',畳:'Tatami',畳縁:'Mat border',襖:'Fusuma panel',引手:'Pull',床の間:'Alcove',掛軸:'Scroll',墨絵:'Ink detail',違い棚:'Staggered shelf',沓脱石:'Stepping stone',小屋梁:'Roof beam',小屋束:'Roof post',妻壁:'Gable wall',妻梁:'Gable beam',隅木:'Hip rafter',野地板:'Roof decking',隅棟:'Hip ridge',
 丸柱:'Round post',根巻:'Foot binding',腰壁:'Dado',連子窓:'Lattice window',連子:'Window bar',桟唐戸:'Panel door',床板:'Floorboard',石階:'Stone step',擬宝珠:'Finial',柱上束:'Post extension',巻斗:'Small block',丸桁:'Eave purlin',登梁:'Sloping beam',丸瓦:'Round tile',軒丸瓦:'Eave tile',鬼瓦:'Ridge ornament',土間:'Earthen floor',上がり框:'Threshold',囲炉裏:'Hearth',灰:'Ash',扠首:'Paired roof timber',縄:'Lashing',合掌梁:'Attic beam',鴨居:'Lintel',窓奥:'Window recess',窓枠:'Window frame',茅葺:'Thatch',茅下地:'Thatch backing',ケラバ:'Gable edge',茅端:'Cut reed',棟押え:'Ridge batten',烏踊り:'Transverse ridge timber'
}
function buildStudy(c){
 const s=workshop()
 let w,d,projection
 if(c.model==='hall'){
  for(const [key,value] of Object.entries({ochre:0xb66b20,glaze:0xf5ab32})){
   palette[key]=value
   materials[key]??=materials.gold.clone()
  }
  const p=hallParts(c.doukou,c.intervals,c)
  hall(s,p)
  w=p.half;d=p.depth/2;projection=p.eave
 }else if(c.model==='qing'){
  const p=qingParts(c.bayWidth,c)
  qing(s,p,c.cornerLift)
  w=d=p.span/2;projection=p.eave
 }else if(c.model==='nagare'){
  const p=nagareParts(c.bayWidth,c.porchRatio/100)
  nagare(s,p)
  w=p.span/2;d=p.depth/2;projection=4*p.d
 }else{
  const args={span:c.bayWidth,rooms:c.rooms,open:c.screensOpen/100,pairs:(c.frontBays-1)/2,bays:c.frontBays,pitch:c.roofAngle}
  const p=japaneseParts(c.model,k=>args[k])
  japanese(s,p)
  w=p.a;d=p.b;projection=c.model==='shoin'?4.6:c.model==='wayo'?7.6:2.25
 }
 return {...s,w,d,projection}
}
// Keep repeated timber instances together. Each variant is measured in its
// unrotated local axes, as in the Studio bill, even for angled rafters.
function studyBuilding(c){
 const s=buildStudy(c),levels=[],parts=new Set(),root=new T.Group()
 const owned=new Set(),shared=new Set(Object.values(stock))
 for(const [id,title] of Object.entries(studyLayers)){
  const group=s.groups[id]
  if(!group)continue
  const layer=new T.Group(),batches=new Map()
  layer.name=title
  for(const m of group.children){
   const key=m.name+'|'+m.material.id+'|'+m.geometry.id
   if(!batches.has(key))batches.set(key,[])
   batches.get(key).push(m)
   if(!shared.has(m.geometry))owned.add(m.geometry)
  }
  for(const batch of batches.values()){
   const {name,geometry,material}=batch[0]
   const mesh=new T.InstancedMesh(geometry,material,batch.length)
   mesh.name=name
   mesh.castShadow=mesh.receiveShadow=true
   mesh.frustumCulled=false
   layer.add(mesh)
   parts.add(name)
   // Retain original lengths for the bill. Instance matrices round to float32.
   mesh.userData.sizes=batch.map(m=>m.userData.dimensions)
   batch.forEach((m,i)=>{
    m.updateMatrix()
    mesh.setMatrixAt(i,m.matrix)
   })
  }
  const color=Object.keys(materials).find(k=>materials[k]===layer.children[0].material)
  layer.userData={color,note:['示意構件 · '+title.split(' · ')[0],[...new Set(group.children.map(m=>memberNames[m.name]))].slice(0,5).join(' · ')],collection:id}
  levels.push(layer);root.add(layer)
 }
 return {root,levels,projection:s.projection,frames:[{w:s.w,d:s.d}],parts,thatch:s.thatch,owned}
}
function studyHash(settings,part='',size=''){
 const params=new URLSearchParams(settings)
 if(part)params.set('part',part)
 if(size)params.set('size',size)
 return '#'+params
}
