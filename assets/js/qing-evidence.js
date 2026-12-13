// Each record describes evidence for one dimension or relationship, not an
// assertion that the entire object is an exact historical reconstruction.
const qingSources={
 court:['內庭工程做法','https://www.shidianguji.com/zh/book/JZ002/chapter/1l6pcahuy0tmo'],
 museum:['故宮博物院 · 聳秀亭','https://www.dpm.org.cn/explore/building/236457.html'],
 paint:['59 上 · 斗科彩畫','https://www.shidianguji.com/zh/book/JZ001/chapter/1l6pcecnq6jvs'],
 courtPaint:['內庭工程做法 · 七 · 彩畫','https://www.shidianguji.com/zh/book/JZ002/chapter/1l6pcau43a2w8'],
 corner:['3 · 歇山轉角','https://www.shidianguji.com/book/SDZJ0559/chapter/1kf9m79y8uq6i'],
 index:['目錄 · Contents','cbymea5gj'],
 hall:['1 · 九檁廡殿','cc0ho8sv7'],
 eight:['8 · 八檁卷棚','https://www.shidianguji.com/book/7483498839458971659/chapter/1kvwjd6a4rodl'],
 gate:['21 · 垂花門','ccwr9tk4j'],
 square:['22 · 方亭','ccxcmrmdr'],
 round:['23 · 圓亭','ccxcnf5e7'],
 seven:['24 · 七檁小式','ccy850un6'],
 six:['25 · 六檁小式','cczq3olys'],
 five:['26 · 五檁小式','cd0eb1kbn'],
 four:['27 · 四檁卷棚','cd1ivj6sj'],
 bay:['28 · 平身科','cd335gumn'],
 post:['28 · 柱頭科','cd335hjwv'],
 joint:['29 · 斗科安裝','cd59bpn37'],
 wall:['牆體 · Masonry','cdtna9pnn']
}
function qingSource(id){
 const [name,slug]=qingSources[id]
 const language=['round','four','five','six','seven','wall'].includes(id)?'zh/':''
 return {name:['court','courtPaint','museum'].includes(id)?name:'工程做法 · '+name,url:slug.startsWith('https')?slug:'https://www.shidianguji.com/'+language+'book/JZ001/chapter/1l6p'+slug}
}
function qingEvidence(c,id,group){
 const D=c.doukou/10,L=c.bayWidth,round=n=>+n.toFixed(5)
 const info=(level,key,rule)=>({level,rule,...qingSource(key)})
 const derived=(key,rule)=>info('Derived',key,rule)
 const inferred=(key,rule)=>info('Reconstructed',key,rule)
 const direct=(key,rule)=>info('Documented',key,rule)
 const pavilion=compactQing(c),minor=c.frameRule===1
 const ref=c.frameRule===3?'eight':minor?['four','five','six','seven'][c.minorPurlins-4]:c.frameRule===2?'gate':
  pavilion?c.planShape===3?'round':c.planShape?'index':'square':'hall'
 if(group in qingBlocks||['大斗','桁碗','單翹','重翹','頭昂','二昂','十八斗','槽升','三才升','正心瓜拱','正心萬拱','單才瓜拱','單才萬拱','廂拱','螞蚱頭','撐頭木','桃尖梁'].includes(id)){
  const block=qingBlocks[id==='大斗'?group:id]
  if(block){
   const [w,d,h,,,,depth]=block
   return info(group==='角科'||pavilion?'Reconstructed':'Documented',group==='柱頭科'?'post':'bay',
    w+' × '+d+' × '+h+' doukou (length × depth × height). Seat depth '+depth+' doukou. The shoulder cuts and fit are modeled.')
  }
  const lengths={單翹:7.1,重翹:13.1,正心瓜拱:6.2,正心萬拱:9.2,單才瓜拱:6.2,單才萬拱:9.2,廂拱:7.2}
  if(group==='角科')return inferred('joint','Projection is increased along the corner bisector to reach both eave lines. Interlocking and end profiles are approximate.')
  if(lengths[id])return derived('bay','Reference length '+lengths[id]+' doukou. The shaped ends and half-laps are inferred.')
  return inferred('joint','Course and position follow the projection setting. Arm profiles, corner orientation and bearing cuts are approximate.')
 }
 if(ref==='hall'){
  if(id==='大額枋'||id==='小額枋'||id==='由額墊板'){
   const h={'大額枋':6,'小額枋':4,'由額墊板':2}[id]
   return derived('hall','Clear length between posts. Height '+h+' doukou, thickness '+(id==='由額墊板'?'one doukou':'height less two cun')+'. Tenons omitted. Other frames adapted.')
  }
  if(id==='天花墊板')return derived('hall','Rise less inner eave tie and projecting beam heights. Vol. 1 example: 3.87 − 1 − 2.12 = 0.75 chi. Clear spans, tiers and nonstandard frames are adapted.')
  if(id==='老檐墊板')return derived('hall','Height four doukou, thickness one doukou. Modeled spans omit tenons and approximate beam-end clearances.')
  if(id==='老檐枋')return derived('hall','Height four doukou, thickness reduced by two cun. Clear lengths omit tenons.')
  if(id==='天花枋')return derived('hall','Height four doukou plus two cun. Thickness four doukou. Placement is reconstructed.')
  if(id==='閘檔板')return derived('hall','Height one rafter diameter, thickness one fifth of the diameter. Position and width between raised rafters are adapted. Grooves omitted.')
  if(id==='望板')return inferred('hall','Continuous surface represents sheathing. Vol. 1 distinguishes boards along rafters from transverse boarding. Board thicknesses and seams are omitted.')
 }
 if(['拱券','墩台','窗間牆','壓頂'].includes(id))return info('Illustrative','index','Tower family from the contents. This masonry base and its openings are a design study. Access and inner construction are unspecified.')
 if(['山牆','檻牆','山尖'].includes(id))return inferred('wall','Width follows the opening. The model uses wall envelopes, without individual bricks or mortar joints.')
 if(pavilion&&id==='枕頭木')return derived('square','Run minus half the hip width, 0.3 purlin diameters wide and 2.5 rafter diameters high. The wedge lifts the corner rafters. The roof transition is inferred.')
 if(pavilion&&id==='瓦口')return derived('square','Follows the fascia. Section height is half a rafter diameter, rounded down to whole fen, thickness half that height. Bounds include the upturn. Tile seats are schematic.')
 if(pavilion&&id==='雷公柱'){
  const text='Reference stock 7 × 1.5 × 0.07 × span = '+round(.735*L)+' chi. Model dimensions cover only the visible shaft. The hidden length and joints are unresolved.'
  return inferred(c.planShape===3?'round':'square',text)
 }
 if(pavilion&&c.planShape===3&&id==='井口扒梁')return derived('round','The six-post example uses one face width, half the diameter. The model retains that proportion at other post counts. Seating is reconstructed.')
 if(pavilion&&c.planShape===3&&id==='交金墩')return derived('round','Height = rise + one third of purlin diameter less beam height. Pad placement and saddle contact are inferred.')
 if(pavilion&&c.planShape===3&&id==='扒梁')return derived('round','Length = 0.85 × span + 0.3 × purlin diameter. Placement is inferred.')
 if(pavilion&&id==='花梁頭')return inferred(c.planShape===3?'round':'square','Corner beam head along the angle bisector. Stock adapted to the plan. The shaped ends are illustrative.')
 if(pavilion&&id==='平板枋')return inferred('hall','A continuous bearing plate is adapted from bracketed hall framing. Its use on this pavilion is inferred.')
 if(pavilion&&c.planShape===0&&id==='交金墩')return derived('square','Length three purlin diameters, width one diameter. Height is the rise plus saddle allowance less diagonal beam depth. Seats are reconstructed.')
 if(pavilion&&c.planShape===0&&id==='抹角梁')return derived('square','Half-span plus three tenths of the purlin diameter, multiplied by 1.4. Bevels are inferred.')
 if(ref==='eight'&&id==='月梁')return derived(ref,'Three purlin diameters between centres, plus one diameter at each end. Crown curve inferred.')
 if((minor||ref==='eight')&&id==='檐柱'){
  const {h,d}=minorSection(c)
  return derived(ref,'Height '+round(h/L)+' × bay = '+round(h)+' chi. Diameter '+round(d/L)+' × bay = '+round(d)+' chi. Excludes tenons.')
 }
 if(minor&&['五架梁','四架梁'].includes(id))return derived(ref,'Body depth plus one purlin diameter at each end. End cuts are omitted.')
 if(c.frameRule===2&&id==='中柱')return derived('gate','Height 1.4 × span. Square section 0.1 × span.')
 if(c.frameRule===2&&id==='垂蓮柱')return derived('gate','One third of the central post height. Diameter 0.6 times its width. Carving is illustrative.')
 if(pavilion&&![1,2].includes(c.planShape)&&id==='檐柱')return derived(ref,'Diameter 0.07 × span. The height ratio is adjustable. The square example uses 80%.')
 if(ref==='hall'&&id==='檐柱')return derived('hall','Diameter 6 × '+D+' = '+round(6*D)+' chi. Clear height follows the selected seat, base and bracket courses.')
 if(id==='廊椽'||id==='溝瓦')return inferred('corner','Volume 3 describes corner framing. The attached gallery uses a computed roof intersection. No matching historical cut, bearing detail or drainage layout has been verified.')
 if(id==='彩畫')return info('Illustrative','courtPaint','The gilded and ink finishes interpret court paint schedules. Ornament scale, placement and screen colours are reconstructed.')
 if(id==='廊柱')return inferred('court','The court manual lists round and square post work. Section, spacing, four-post turn and paint are design choices.')
 if(id==='坐凳板')return derived('museum','Palace Museum range: seat height 1.5–1.6 chi, width 0.6–0.7 chi, thickness about 0.2 chi. The model uses 1.55 × 0.65 × 0.2 chi for height, width and thickness.')
 if(id==='坐凳欄杆')return inferred('court','The court manual lists gallery bench railings by panel for labour and materials. The geometric pattern is reconstructed.')
 if(id==='倒掛楣子')return inferred('museum','The museum describes hanging lattice paired with bench railings. The motif and spacing here are an interpretation.')
 if(['瓦釘','脊飾','正吻','蓮瓣','寶頂','金具','腰檐','檐廊','腰檐桁','腰檐角梁','檐廊短柱','廊梁','廊枋','雀替'].includes(id))return info('Illustrative','index','Shape and placement are visual approximations. There is no verified cutting rule for this mesh.')
 if(pavilion&&[1,2].includes(c.planShape))return inferred('index','The polygon uses a radial adaptation of pavilion framing. The circular pavilion chapter does not specify this polygon.')
 return inferred(ref,'Model geometry from the selected frame and adjacent members. This reference identifies the related construction family. Exact cuts are unverified.')
}
