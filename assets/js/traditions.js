// Shared by Studio and Atlas. Dimensions are in the generator's native units.
const traditions={
 song:{name:'宋式樓閣 · Song pavilion'},
 qing:{name:'清式建築 · Qing architecture',source:'工程做法 · Vol. 1',url:'https://www.shidianguji.com/book/JZ001/chapter/1l6pcc0ho8sv7',
  note:'Based on Volumes 1, 8 and 21–29. Alternative grids, bracket combinations, roof tiers and enclosures are experimental reconstructions.',
  groups:{frameRule:['構架','Framing'],minorPurlins:['小式','Minor works'],returnWing:['接廊','Galleries'],roofForm:['形制','Form'],frontBays:['柱網','Column grid'],storeys:['樓層與圍護','Storeys & walls'],brackets:['屋架','Roof support'],roofRise:['屋面','Roof profile'],upperSlope:['屋面','Roof profile']},
  controls:{
   frameRule:['構架 · Framing',0,0,3,1,'',['大式與亭|Hall / pavilion','小式|Minor works','垂花門|Gate','八檁|8-purlin']],
   minorPurlins:['檁數 · Purlins',5,4,7,1,'',['四|4 · Curved','五|5','六|6 · Front','七|7 · Both']],
   bodyDepth:['進深 · Body depth',20,18,24,.5],
   porchRun:['廊深 · Porch depth',4.5,3,6,.25],
   minorGable:['山面 · Gable',0,0,1,1,'',['硬山|Flush','懸山|Overhang']],
   minorRun:['步架 · Run',3,2.5,4,.25],
   slopeScale:['舉架 · Rise scale',100,80,120,5,'%'],
   gateDoors:['門扇 · Leaves',1,0,1,1,'',['無|None','雙扇|Pair']],
   gateOpen:['門扇 · Opening',45,0,90,5,'°'],
   roofForm:['屋頂 · Roof type',0,0,4,1,'',['廡殿|Hip','歇山|Hip & gable','攢尖|Pyramidal','硬山|Flush gable','懸山|Overhanging']],
   circlePosts:['圓亭柱數 · Round posts',6,4,8,2,'',['四|4','六|6','八|8']],
   planShape:['平面 · Footprint',0,0,3,1,'',['方|Square','六角|Hexagon','八角|Octagon','圓|Round']],
   eaveTiers:['檐數 · Roof tiers',1,1,3,1,'',['單檐|Single','重檐|Double','三檐|Triple']],
   frontBays:['面闊 · Front bays',5,1,7,2,''],
   bayWidth:['面闊 · Span',10,9,14,.5],
   columnRatio:['柱高 / 面闊 · Height / span',80,65,105,5,'%'],
   intervals:['明間 · Center intervals',7,6,8,1,''],
   bayTaper:['次間收分 · Side bays',1,0,2,1,'',['等寬|Equal','減一|−1','遞減|Taper']],
   purlins:['進深 · Purlin count',9,5,11,2,''],
   doukou:['斗口 · Module',2.5,1,6,.5,'寸 cun'],
   postHeight:['檐高 · Eave height',70,60,90,2,'斗口'],
   storeys:['層數 · Storeys',1,1,2,1,'',['單層|One','雙層|Two']],
   substructure:['底層 · Base',0,0,2,1,'',['柱架|Frame','門洞|Arch','窗洞|Pierced']],
   portalWidth:['門洞寬 · Passage',36,24,44,2,'斗口'],
   lowerWall:['下層 · Lower walls',1,1,3,1,'',['明間開|Entry','隔扇|Screens','磚牆|Brick']],
   gallery:['外廊 · Upper gallery',1,0,1,1,'',['無|None','周圍|Wraparound']],
   enclosure:['圍護 · Enclosure',2,0,3,1,'',['開敞|Open','明間開|Entry','隔扇|Screens','磚牆|Brick']],
   veranda:['廊 · Veranda',2,0,2,1,'',['無|None','前廊|Front','周圍|Wraparound']],
   railing:['欄杆 · Railings',0,0,2,1,'',['無|None','三面|3 sides','四面|Entry gap']],
   brackets:['斗栱 · Brackets',1,0,1,1,'',['無|Direct bearing','斗科|Dougong']],
   bracketJumps:['出跳 · Projection',3,1,4,1,'',['三踩|3-step','五踩|5-step','七踩|7-step','九踩|9-step']],
   infillSets:['平身科 · Bay brackets',1,0,1,1,'',['柱上|Posts only','滿排|Full']],
   roofRise:['舉架 · Pitch scale',100,75,125,5,'%'],
   projectionUnits:['出檐 · Overhang',30,22,38,2,'斗口'],
   cornerUnits:['起翹 · Corner lift',10,2,16,1,'斗口'],
   tileFinish:['瓦色 · Tiles',0,0,2,1,'',['黃|Yellow','綠|Green','灰|Grey']],
   upperSlope:['上舉 · Upper rise / run',76,65,105,1,'%'],
   eaveRatio:['出檐 / 柱高 · Eaves / height',30,20,36,1,'%'],
   cornerLift:['起翹 · Corner lift',.94,.4,1.4,.02],
   returnWing:['廊道 · Link',0,0,2,1,'',['無|None','直廊|Straight','曲廊|L-shaped']],
   galleryBays:['廊間 · Gallery bays',3,2,5,1,''],
   galleryPost:['廊柱 · Post section',0,0,1,1,'',['圓|Round','方|Square']],
   gallerySeat:['坐凳欄杆 · Bench rails',0,0,2,1,'',['無|None','外側|Outer','兩側|Both']],
   galleryLattice:['倒掛楣子 · Hanging lattice',0,0,1,1,'',['無|None','有|Lattice']],
   galleryPaint:['廊柱色 · Post colour',0,0,1,1,'',['紅|Red','綠|Green']]}},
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
const qingPresets={
 enclosedHexagon:['重檐六角亭 · Enclosed hexagon',{roofForm:2,planShape:1,frontBays:1,enclosure:3,eaveTiers:2,tileFinish:1}],
 imperial:['殿堂 · Imperial hall',{}],
 hexagon:['六角亭 · Hexagon · Double eaves',{roofForm:2,planShape:1,frontBays:1,enclosure:0,eaveTiers:2,tileFinish:1}],
 octagon:['八角亭 · Octagon',{roofForm:2,planShape:2,frontBays:1,enclosure:0,tileFinish:1}],
 mainTower:['正樓 · Triple eaves',{roofForm:1,purlins:7,storeys:2,eaveTiers:3,enclosure:3,lowerWall:3}],
 pavilion:['方亭 · Garden pavilion',{roofForm:2,frontBays:1,brackets:0,enclosure:0,tileFinish:1}],
 square:['方殿 · Square hall',{roofForm:2,frontBays:3,bayTaper:0,enclosure:3}],
 residence:['廳房 · Residential hall',{roofForm:3,purlins:7,veranda:1,enclosure:3,brackets:0,postHeight:62,tileFinish:2}],
 minor:['小式 · Five-purlin house',{frameRule:1,frontBays:3,enclosure:3,tileFinish:2}],
 curved:['卷棚 · Rounded ridge',{frameRule:1,minorPurlins:4,frontBays:3,tileFinish:2}],
 front:['前廊 · Six purlins',{frameRule:1,minorPurlins:6,frontBays:3,enclosure:3,tileFinish:2}],
 doublePorch:['前後廊 · Seven purlins',{frameRule:1,minorPurlins:7,bayWidth:10.5,enclosure:3,tileFinish:2}],
 eight:['八檁卷棚 · Eight purlins',{frameRule:3,bayWidth:12,enclosure:3,tileFinish:2}],
 gate:['垂花門 · Flower gate',{frameRule:2,tileFinish:2}],
 passage:['川堂 · Passage hall',{frameRule:1,frontBays:3,enclosure:1,returnWing:1,tileFinish:2}],
 wing:['曲廊 · Return gallery',{frameRule:1,minorPurlins:6,returnWing:2,tileFinish:2}],
 gardenWalk:['遊廊 · Garden gallery',{frameRule:1,minorPurlins:6,returnWing:2,tileFinish:2,galleryPost:1,gallerySeat:2,galleryLattice:1,galleryPaint:1}],
 storehouse:['倉房 · Storehouse',{roofForm:4,purlins:11,brackets:0,veranda:0,enclosure:3,tileFinish:2}],
 round:['圓亭 · Round pavilion',{roofForm:2,planShape:3,frontBays:1,brackets:0,enclosure:0,tileFinish:1}],
 gateTower:['閘樓 · Gate tower',{roofForm:3,purlins:5,storeys:2,substructure:1,gallery:0,frontBays:3,enclosure:3,tileFinish:2}],
 lookout:['箭樓 · Watchtower',{roofForm:1,purlins:7,storeys:2,substructure:2,gallery:0,enclosure:3,tileFinish:2}],
 vault:['庫房 · Storage hall',{roofForm:3,purlins:7,enclosure:3,veranda:0,brackets:0,tileFinish:2}],
 tower:['樓閣 · Double eaves',{roofForm:1,frontBays:3,storeys:2,eaveTiers:2,lowerWall:3}]
}
const compactQing=c=>c.model==='qing'&&!c.frameRule&&c.roofForm===2&&(c.frontBays===1||c.planShape>0)
function qingBasis(c){
 if(compactQing(c)&&c.brackets&&c.eaveTiers===1){
  const {eave,h}=qingParts(c.bayWidth,c)
  if(eave>h*c.eaveRatio/100+1e-6)return '推定 · Reconstructed roof. Eaves extended to '+(+eave.toFixed(3))+' chi for bracket clearance.'
 }
 if(compactQing(c)&&[1,2].includes(c.planShape))return '推定 · Polygon adapted from the square pavilion. Bracket seating and eave tiers are reconstructed.'
 if(c.eaveTiers>1&&!c.frameRule&&c.roofForm<3)return '推定 · Roof tier spacing and support are reconstructed.'
 if(c.storeys===2&&!c.frameRule&&!compactQing(c))return '推定 · Upper floor and access are reconstructed.'
 return ''
}
function designName(c){
 if(c.model!=='qing')return traditions[c.model].name
 if(c.frameRule===3)return '八檁卷棚 · Eight-purlin curved roof'
 if(c.frameRule===2)return '垂花門 · Flower gate'
 if(c.frameRule===1)return c.minorPurlins===4?'卷棚 · Rounded ridge':'小式 · '+c.minorPurlins+'-purlin house'
 const form=traditions.qing.controls.roofForm[6][c.roofForm].split('|')
 if(compactQing(c))return ['四角攢尖 · Square pyramid','六角攢尖 · Hexagonal roof','八角攢尖 · Octagonal roof','圓攢尖 · Round roof'][c.planShape]
 return form[0]+(c.storeys===2?'樓':'殿')+' · '+form[1]+(c.storeys===2?' tower':' hall')
}
function qingPreset(id){
 return studySettings('qing',new URLSearchParams(qingPresets[id][1]))
}
function presetMenu(el){
 el.replaceChildren(new Option('自訂 · Custom',''))
 el.options[0].disabled=true
 for(const [id,[name]] of Object.entries(qingPresets))el.add(new Option(name,id))
}
function showPreset(el,c){
 el.value=Object.keys(qingPresets).find(id=>Object.entries(qingPreset(id)).every(([k,v])=>c[k]===v))||''
}
const modelEnabled=id=>['song','qing','hall'].includes(id)
function modelPicker(select){
 for(const id of ['song','qing'])select.append(new Option(traditions[id].name,id))
}
// Preserve older pavilion dimensions while opening bare Qing links at the Studio default.
function migrateQing(params){
 if(params.get('model')==='hall'){
  params.set('model','qing')
  if(params.get('lowerWall')==='0')params.set('lowerWall','1')
 }else if(params.get('model')==='qing'&&!params.has('roofForm')){
  const legacy=[...params.keys()].some(key=>Object.hasOwn(traditions.qing.controls,key))
  const preset=legacy?qingPresets.pavilion:qingPresets.enclosedHexagon
  for(const [k,v] of Object.entries(preset[1]))if(!params.has(k))params.set(k,v)
 }
 return params
}
function studySettings(model,params){
 params??=new URLSearchParams(model==='qing'?qingPresets.enclosedHexagon[1]:undefined)
 if(model==='hall')model='qing'
 const settings={model}
 for(const [key,[,value,min,max,step]] of Object.entries(traditions[model].controls||{})){
  const raw=params.has(key)?Number(params.get(key)):value
  const x=Number.isFinite(raw)?Math.max(min,Math.min(max,raw)):value
  settings[key]=+(min+Math.round((x-min)/step)*step).toFixed(3)
 }
 if(model==='qing'&&settings.roofForm!==2)settings.frontBays=Math.max(3,settings.frontBays)
 return settings
}
function studyUnit(model){
 return ['qing','hall'].includes(model)?'chi':'shaku'
}
function studyNotes(model){
 const m=traditions[model]
 return '<p>試作 · Experimental model</p><p>'+m.note+'</p><p>Profiles, joints and finishes include illustrative choices. Measurements describe model bounds. One '+studyUnit(model)+' is displayed as approximately 30 cm.<br>尺寸及榫卯部分為示意。</p><p><a target="_blank" rel="noopener" href="'+m.url+'">'+m.source+' <span class="symbol" aria-hidden="true">open_in_new</span></a></p>'+
 (model==='qing'?'<p>Bracket and beam colours interpret the gilded and ink schedules. Volume 59 provides bracket materials by size. The court manual informs the beam ornament. Motif placement, exact colours and application to other building types are inferred.<br>彩畫紋樣及色值為推定。</p><p>'+Object.keys(qingSources).filter(k=>k!=='hall').map(k=>{
  const {name,url}=qingSource(k)
  return '<a target="_blank" rel="noopener" href="'+url+'">'+name+' <span class="symbol" aria-hidden="true">open_in_new</span></a>'
 }).join(' · ')+'</p>':'')
}
const studyLayers={
 stone:'基座 · Foundation',lower:'下層 · Lower frame',upperDeck:'平座 · Upper deck',base:'基座 · Foundation',floor:'地板 · Floor',deck:'外廊 · Veranda',frame:'木架 · Frame',
 柱頭科:'柱頭科 · Column brackets',平身科:'平身科 · Bay brackets',角科:'角科 · Corner brackets',
 screens:'隔扇與牆 · Enclosure',attic:'閣樓 · Attic',rafters:'椽架 · Rafters',roof:'屋面 · Roof'
}
const memberNames={
 天花枋:'Ceiling tie',天花墊板:'Ceiling packing board',老檐枋:'Inner eave tie',老檐墊板:'Inner eave packing board',閘檔板:'Rafter blocking',拱券:'Arch vault',墩台:'Masonry pier',窗間牆:'Window pier',壓頂:'Coping',六架梁:'Six-purlin beam',邊梃:'Stile',抹頭:'Panel rail',檐廊短柱:'Drum post',腰檐桁:'Lower eave purlin',腰檐角梁:'Lower hip timber',坐凳板:'Bench seat',坐凳欄杆:'Bench railing',倒掛楣子:'Hanging lattice',溝瓦:'Valley tile',雀替:'Spandrel bracket',廊枋:'Gallery tie',廊椽:'Gallery rafter',廊梁:'Gallery beam',廊柱:'Gallery post',九架梁:'Nine-purlin beam',四架梁:'Four-purlin beam',月梁:'Crown beam',抱頭梁:'Porch beam',脊瓜柱:'Ridge strut',中柱:'Centre post',穿插枋:'Through beam',垂蓮柱:'Hanging lotus post',蓮瓣:'Lotus carving',脊額枋:'Ridge lintel',門軸:'Door pivot',門扇:'Door leaf',扒梁:'Support beam',井口扒梁:'Well frame',桁碗:'Purlin saddle',重翹:'Second projecting arm',墊拱板:'Bracket infill',挑檐桁:'Projecting purlin',檻牆:'Brick sill wall',腰檐:'Lower eave',檐廊:'Eave drum',圓桁:'Ring purlin',圓枋:'Curved tie',太平梁:'Apex support beam',山尖:'Gable masonry',
 枕頭木:'Corner rafter wedge',瓦口:'Tile bedding strip',由戧:'Upper hip support',腦椽:'Upper rafter',交金墩:'Purlin support',老角梁:'Lower hip beam',仔角梁:'Upper hip beam',欄杆:'Railing',望柱:'Rail post',
 下檐柱:'Lower post',承重梁:'Floor beam',樓板:'Floorboard',樓梯:'Stair tread',梯梁:'Stair stringer',山花:'Gable panel',博風板:'Bargeboard',戧脊:'Corner ridge',
 台明:'Platform',踏步:'Steps',柱礎:'Column base',檐柱:'Eave column',柱箍:'Collar',檐枋:'Eave tie',墊板:'Packing board',彩畫:'Painted trim',花梁頭:'Beam head',檐桁:'Eave purlin',金桁:'Inner purlin',抹角梁:'Diagonal beam',金枋:'Inner tie',檐椽:'Eave rafter',飛檐椽:'Flying rafter',椽頭:'Rafter tip',角梁:'Hip beam',望板:'Roof board',連檐:'Fascia',筒瓦:'Tile roll',瓦當:'Tile end',瓦釘:'Tile pin',垂脊:'Hip ridge',雷公柱:'King post',承梁:'Support beam',寶頂:'Finial',
 小額枋:'Lower architrave',由額墊板:'Architrave packing board',大額枋:'Upper architrave',平板枋:'Bearing plate',正心枋:'Central tie',挑檐枋:'Projecting tie',大斗:'Main block',大斗底:'Block foot',單翹:'Projecting arm',十八斗:'Outer block',十八斗底:'Outer block foot',正心瓜拱:'Short central arm',槽升:'Slotted block',槽升底:'Slotted block foot',頭昂:'First descending arm',正心萬拱:'Long central arm',單才瓜拱:'Short cross arm',三才升:'Small block',三才升底:'Small block foot',二昂:'Second descending arm',單才萬拱:'Long cross arm',廂拱:'Outer arm',螞蚱頭:'Projecting head',撐頭木:'Head support',桃尖梁:'Projecting beam',金柱:'Inner post',山牆:'End wall',隔扇:'Panel',裙板:'Lower panel',窗紙:'Window paper',欞:'Lattice',桁:'Purlin',山面桁:'End purlin',七架梁:'Seven-purlin beam',五架梁:'Five-purlin beam',瓜柱:'Strut',三架梁:'Three-purlin beam',脊桁:'Ridge purlin',椽:'Rafter',瓦面:'Roof surface',脊飾:'Ridge ornament',正脊:'Main ridge',脊筒:'Ridge roll',正吻:'Ridge end',
 基壇:'Platform',木階:'Timber step',礎石:'Base stone',身舎柱:'Main post',金具:'Fitting',向拝柱:'Porch post',貫:'Through tie',長押:'Horizontal rail',妻板:'Gable board',向拝繋梁:'Porch tie',肘木:'Bracket arm',斗:'Bearing block',母屋:'Purlin',束:'Short post',梁:'Beam',叉首:'Raking strut',縁束:'Veranda post',階桁:'Stringer',棟木:'Ridge beam',向拝桁:'Porch beam',虹梁:'Rainbow beam',縁板:'Veranda board',板壁:'Board wall',方立:'Door jamb',扉:'Door',扉板:'Door board',八双金具:'Strap fitting',鋲:'Stud',飾金具:'Decorative fitting',小壁:'Transom',高欄:'Railing',登高欄:'Stair rail',垂木:'Rafter',木口:'End grain',茅負:'Eave fascia',屋根:'Roof surface',軒付:'Eave edge',葺足:'Roof course',破風:'Bargeboard',破風縁:'Bargeboard trim',覆輪:'Edge cap',大棟:'Ridge',棟端:'Ridge end',懸魚:'Gable pendant',六葉:'Rosette',
 土台下:'Foundation',角柱:'Square post',大引:'Floor girder',土台:'Sill',縁框:'Veranda edge',板戸:'Plank door',框:'Frame',桟:'Rail',羽目板:'Boarding',障子:'Shōji panel',腰板:'Lower board',組子:'Lattice',畳:'Tatami',畳縁:'Mat border',襖:'Fusuma panel',引手:'Pull',床の間:'Alcove',掛軸:'Scroll',墨絵:'Ink detail',違い棚:'Staggered shelf',沓脱石:'Stepping stone',小屋梁:'Roof beam',小屋束:'Roof post',妻壁:'Gable wall',妻梁:'Gable beam',隅木:'Hip rafter',野地板:'Roof decking',隅棟:'Hip ridge',
 丸柱:'Round post',根巻:'Foot binding',腰壁:'Dado',連子窓:'Lattice window',連子:'Window bar',桟唐戸:'Panel door',床板:'Floorboard',石階:'Stone step',擬宝珠:'Finial',柱上束:'Post extension',巻斗:'Small block',丸桁:'Eave purlin',登梁:'Sloping beam',丸瓦:'Round tile',軒丸瓦:'Eave tile',鬼瓦:'Ridge ornament',土間:'Earthen floor',上がり框:'Threshold',囲炉裏:'Hearth',灰:'Ash',扠首:'Paired roof timber',縄:'Lashing',合掌梁:'Attic beam',鴨居:'Lintel',窓奥:'Window recess',窓枠:'Window frame',茅葺:'Thatch',茅下地:'Thatch backing',ケラバ:'Gable edge',茅端:'Cut reed',棟押え:'Ridge batten',烏踊り:'Transverse ridge timber'
}
// The same outer size can conceal different lap cuts. Compare local
// geometry before batching. Ignore placement, material and mesh origin.
function classifyCuts(inventory){
 const groups=new Map()
 function matches(a,b){
  if(a.geometry===b.geometry&&a.scale.equals(b.scale))return true
  const g=a.geometry,h=b.geometry,p=g.attributes.position,q=h.attributes.position
  if(p.count!==q.count||g.index?.count!==h.index?.count)return false
  if(g.index&&!g.index.array.every((v,i)=>v===h.index.array[i]))return false
  const v=V(),w=V()
  for(let i=0;i<p.count;i++){
   v.fromBufferAttribute(p,i).sub(g.boundingBox.min).multiply(a.scale)
   w.fromBufferAttribute(q,i).sub(h.boundingBox.min).multiply(b.scale)
   if(v.distanceToSquared(w)>1e-9)return false
  }
  return true
 }
 for(const m of inventory){
  const key=m.name+'|'+m.userData.dimensions.map(n=>n.toFixed(5)).join(',')
  if(!groups.has(key))groups.set(key,[])
  const cuts=groups.get(key)
  const found=cuts.findIndex(other=>matches(other,m))
  if(found===-1)cuts.push(m)
  m.userData.cut=found===-1?cuts.length:found+1
 }
}
function cutLabel(cut){return cut>1?' · Cut '+cut:''}
function buildStudy(c){
 const s=workshop()
 let w,d,projection
 if(c.model==='qing'){
  for(const [key,value] of Object.entries({ochre:0xb66b20,glaze:0xf5ab32})){
   palette[key]=value
   materials[key]??=materials.gold.clone()
  }
 }
 if(c.model==='qing'&&c.frameRule){
  const bounds=c.frameRule===2?flowerGate(s,c):minorBuilding(s,c)
  w=bounds.w;d=bounds.d;projection=bounds.projection
  if(c.returnWing&&c.frameRule!==2)qingGallery(s,c,bounds)
 }else if(c.model==='qing'&&!compactQing(c)){
  const p=hallParts(c.doukou,c.intervals,c)
  hall(s,p)
  w=p.half;d=p.depth/2;projection=p.eave
 }else if(c.model==='qing'){
  const p=qingParts(c.bayWidth,c)
  qing(s,p,c.cornerLift,c)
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
 if(c.model==='qing'){
  if(c.returnWing&&!c.frameRule&&!compactQing(c))qingGallery(s,c,{w,d,projection})
  const [body,roll]=[['ochre','glaze'],['deep','jade'],['roof','cap']][c.tileFinish]
  for(const m of s.groups.roof.children){
   if(['瓦面','望板','腰檐','正脊'].includes(m.name))m.material=materials[body]||materials.wood
   if(['筒瓦','瓦當','脊筒','正吻','脊飾','垂脊','戧脊'].includes(m.name))m.material=materials[roll]||materials.wood
  }
 }
 if(c.model==='qing')classifyCuts(s.inventory)
 return {...s,w,d,projection}
}
// Keep repeated timber instances together. Each variant is measured in its
// unrotated local axes, as in the Studio bill, even for angled rafters.
function studyBuilding(c,instructions=false){
 const s=buildStudy(c),levels=[],parts=new Set(),root=new T.Group()
 const owned=new Set(),shared=new Set(Object.values(stock))
 for(const [id,title] of Object.entries(studyLayers)){
  const group=s.groups[id]
  if(!group)continue
  const layer=new T.Group(),batches=new Map()
  layer.name=title
  for(const m of group.children){
   // Instruction batches must never span two stages of assembly.
   const {course,tier,run,lowerWall,gallery}=m.userData
   const stage=instructions?[course,tier,run,lowerWall,gallery].join('/'):''
   const key=stage+'|'+m.userData.cut+'|'+m.name+'|'+m.material.id+'|'+m.geometry.id+(m.geometry===stock.cube?'|'+m.scale.toArray().join(','):'')
   if(!batches.has(key))batches.set(key,[])
   batches.get(key).push(m)
   if(!shared.has(m.geometry))owned.add(m.geometry)
  }
  for(const batch of batches.values()){
   const {name,geometry,material}=batch[0]
   const mesh=new T.InstancedMesh(geometry,material,batch.length)
   mesh.name=name
   mesh.userData.cut=batch[0].userData.cut
   if(instructions)Object.assign(mesh.userData,batch[0].userData)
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
  layer.userData={color,key:id,label:title.split(' · ')[1],note:['示意構件 · '+title.split(' · ')[0],[...new Set(group.children.map(m=>memberNames[m.name]))].slice(0,5).join(' · ')],collection:id}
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
