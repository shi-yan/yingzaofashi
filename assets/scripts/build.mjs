import fs from 'node:fs'
import assert from 'node:assert/strict'
import {createOpenSCAD} from 'openscad-wasm'
const refs=JSON.parse(fs.readFileSync('assets/data/references.json'))
const groups=`材 Timber modules
栱 Bracket arms
飛昂 Cantilever arms
爵頭 Projecting heads
枓 Bearing blocks
總鋪作次序 Bracket assembly
平坐 Balcony framing
樑 Beams
闌額 Lintels & ties
柱 Columns
陽馬 Hip beams
侏儒柱 Short posts & braces
棟 Purlins
摶風版 Bargeboards
柎 Bearing timbers
椽 Rafters
檐 Eaves
舉折 Roof geometry`.split('\n').map(s=>[s.split(' ')[0],s.slice(s.indexOf(' ')+1)])
const items=[]
let g=0
function add(id,zh,en,note,body,ref='',status='Study'){
 const code=`// ${zh} • ${en}
// 營造法式 卷${g<7?'四':'五'} · ${groups[g][0]} | ${status}
// ${note}
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = grade_unit * cun;
module part() {
${body.split('\n').map(x=>'  '+x).join('\n')}
}
scale([fen,fen,fen]) part();
`.replace('grade_unit',id.startsWith('cai-')?units[items.length]:0.4)
 items.push({g,id,zh,en,note,code,ref,status})
}
const units=[.6,.55,.5,.48,.44,.4,.35,.3]
const box=(l,w,h)=>`length = ${l};
width = ${w};
height = ${h};
cube([length,width,height]);`
units.forEach((u,i)=>add('cai-'+(i+1),'材 · 第'+'一二三四五六七八'[i]+'等','Timber module · Grade '+(i+1),`The standard section is 15 × 10 modular fen. One fen here equals ${u} cun. The 60-fen sample length is illustrative.`,box(60,10,15),'01-1','Section'))
add('qi','契','Spacer module','A 6 × 4 fen spacer. The sample length is arbitrary.',box(60,4,6),'','Section')
add('zucai','足材','Full-depth module','One material depth plus a spacer gives 21 fen. Shown as solid stock with a sample length.',box(60,10,21),'','Section')
g=1
const profile=(w,points)=>`width = ${w};
rotate([90,0,0]) linear_extrude(height=width)
  polygon(${points});`
function arm(id,zh,en,L,H,n,p,ref,kind=0){
 const hua=kind===1, pad=kind===2
 add(id,zh,en,pad?'Three facets remove 4 fen at each end. The gable extension is excluded.':
 `${n} facets of ${p} fen at each end. ${hua?'A 20 × 5 underside seat and two 1-fen cheek cuts receive a crossing arm.':'The central top slot is 8 fen wide and 10 deep.'} Facet slopes, curved recess profiles and seat lengths are interpreted.${L===102?' Length assumes one extra 30-fen step.':''}`,
`length = ${L};
height = ${H};
width = 10;
facets = ${n};
run = ${p};
rise = ${pad?4:9};
a = length/2;
function end_point(i) = [a-(facets-i)*run, rise*pow(i/facets,2)];
difference() {
  rotate([90,0,0]) linear_extrude(height=width,center=true)
    polygon(concat([for(i=[facets:-1:0]) [-end_point(i)[0],end_point(i)[1]]],
      [for(i=[0:facets]) end_point(i)], [[a,height],[-a,height]]));${pad?'':`
  for(side=[0,1]) mirror([side,0,0])
    rotate([90,0,0]) linear_extrude(height=width+2,center=true)
      polygon(concat([[8,height+1]], [for(i=[0:16])
        [8+(a-20)*i/16,height-${H===21?6:0}-3*sin(180*i/16)]],
        [[a-12,height+1]]));${hua?`
  translate([-10,-6,-1]) cube([20,12,6]);
  for(y=[-6,4]) translate([-5,y,5]) cube([10,2,10]);`:`
  translate([-4,-6,height-10]) cube([8,12,11]);`}`}
}`,ref,pad?'Profile':'Study')
}
arm('hua','華栱（兩卷頭）','Double-ended projecting arm',72,21,4,4,'02-1-1',1)
arm('hua-single','華栱（補間）','Intercolumn projecting arm',72,15,4,4,'02-1-1',1)
arm('qicao','騎槽檐栱','Spanning eaves arm',102,21,4,4,'02-1-2',1)
add('ding','丁頭栱','Stub bracket arm','33 fen body with an additional 5-fen tenon. Tenon section and end bevels are provisional.',profile(10,'[[-5,4],[0,4],[0,0],[17,0],[21,0.6],[25,2],[29,5],[33,9],[33,15],[0,15],[0,11],[-5,11]]'),'02-1-3')
arm('nidao','泥道栱','Wall-line arm',62,15,4,3.5,'02-2')
arm('guazi','瓜子栱','Melon-seed arm',62,15,4,4,'02-3')
arm('ling','令栱','Crowning arm',72,15,5,4,'02-4')
arm('man','慢栱','Long upper arm',92,15,4,3,'02-5')
for(const [id,z,e,l,n,r] of [['ling-full','令栱','Crowning',72,5,4],['man-full','慢栱','Long upper',92,4,3]])arm(id,z+'（足材）',e+' arm · full depth',l,21,n,r,'')
add('small','小栱頭','Short arm tip','23 fen from center with three 3-fen facets. Only the projecting half is shown.',profile(10,'[[0,0],[14,0],[17,1],[20,4],[23,9],[23,15],[0,15]]'))
g=2
for(const [id,z,e,l,tip] of [['xia','下昂','Descending cantilever',90,2],['pizhu','批竹昂','Bamboo-cut cantilever',90,0],['shang','上昂','Rising cantilever',70,6],['cha','插昂','Inserted cantilever',46,2]])
add(id,z,e,'15 × 10 fen stock. Slope, tail length and tip profile are illustrative. Curved carving and joints are omitted.',`length = ${l};
tip = ${tip};
rotate([0,${id==='shang'?-25:25},0]) { 
`+profile(10,'[[0,0],[length,0],[length,tip],[length-23,15],[0,15]]')+'}',id==='pizhu'?'04-2':id==='xia'?'04-1':'')
add('pin','昂栓','Cantilever pin','4 × 2 fen section. Length depends on the stack.',box(4,2,35),'','Section')
add('huatou','華頭子','Cantilever support tip','9 fen projection with two facets. Rise and back length are assumed.',profile(10,'[[-12,0],[1,0],[5,2],[9,7],[9,10],[-12,15]]'),'04-1')
g=3
add('shua','耍頭（爵頭）','Projecting tie head','25 fen from center. Side chamfers, tooth grooves and concealed joint need study.',profile(10,'[[-20,0],[20,0],[25,2],[25,13],[20,15],[0,21],[-20,21]]'),'04-1')
g=4
for(const [id,z,e,x,y,k,ref] of [
 ['lu','櫨枓（柱頭）','Column-head block',32,32,2,'03-1-1'],['lu-two','櫨枓（兩耳）','Two-ear base block',32,32,1,'03-1-1'],['lu-corner','櫨枓（角柱）','Corner base block',36,36,2,'03-1-2'],['lu-round','圜枓','Round base block',36,36,2,''],
 ['jiao','交互枓（四耳）','Cross-slot block',18,16,2,'03-2-1'],['jiao-two','交互枓（兩耳）','Single-slot block',18,16,1,'03-2-2'],['jiaofu','交栿枓','Beam bearing block',24,18,3,'03-2-3'],['qi-center','齊心枓（兩耳）','Center block',16,16,1,'03-3-1'],['qi-four','齊心枓（四耳）','Cross-slot center block',16,16,2,'03-3-2'],['pan','平盤枓','Flat bearing block',16,16,0,'03-3-2'],['san','散枓','Arm-end block',16,14,3,'03-4']]){
 const a=x>=32?8:4
 add(id,z,e,'The splayed base uses a quadratic approximation. '+(k===2?'Small internal ear returns are omitted. ':'')+(id==='jiaofu'?'Slot and lower tiers are inferred.':id==='lu-corner'?'Diagonal corner cuts are pending.':k?'Slot width is 10 fen.':'This variant has no ears.'),
`length = ${x};
width = ${y};
height = ${id==='jiaofu'?12:k?a*2.5:6};
splay = ${a};
ear = ${k?a:0};
module slice(t) {
  inset = splay*(1-t*t)/2;
  translate([0,0,t*splay]) ${id==='lu-round'?'cylinder(d=length-2*inset,h=0.01,$fn=64);':'linear_extrude(0.01) square([length-2*inset,width-2*inset],center=true);'}
}
difference() {
  union() {
    for (i=[0:7]) hull(){ slice(i/8); slice((i+1)/8); }
    translate([0,0,splay]) ${id==='lu-round'?'cylinder(d=length,h=height-splay,$fn=64);':'linear_extrude(height-splay) square([length,width],center=true);'}
  }${k&&k!==3?'\n  translate([-length,-5,height-ear]) cube([2*length,10,ear+1]);':''}${k>=2?'\n  translate([-5,-width,height-ear]) cube([10,2*width,ear+1]);':''}
}`,ref)
}
function stock(section,rows){
 g=section
 for(const [id,z,e,l,w,h,ref=''] of rows)
 add(id,z,e,'Section in modular fen. Where a range is given, one example is shown. Span and end joints depend on the building. Uncut stock only.',box(l,w,h),ref,'Section')
}
stock(5,[['su','素方','Plain tie',180,10,15],['cheng','承椽方','Rafter bearer',180,10,15]])
stock(6,[['pu','普拍方','Continuous cap timber',180,36,15],['foot','柱腳方','Post-foot timber',180,45,30],['deck','鋪版方','Deck joist',180,10,15],['wing','雁翅版','Wing board',180,4,30]])
stock(7,[['yan4','四椽栿','Four-rafter beam',320,24,36,'19-0'],['yan5','五椽栿','Five-rafter beam',400,24,36],['yan6','六椽栿','Six-rafter beam',480,40,60,'19-0'],['yan7','七椽栿','Seven-rafter beam',560,40,60],['yan8','八椽栿','Eight-rafter beam',640,40,60],['ru','乳栿','Two-rafter beam',160,24,36,'19-0'],['three','三椽栿','Three-rafter beam',240,24,36],['zha','劄牽','Short tie beam',100,20,30,'19-0'],['ping','平樑','Upper beam',160,20,30,'19-0'],['hall','廳堂樑栿（四椽）','Hall beam',320,24,36],['cao','草栿（四椽）','Concealed beam',320,30,45],['ceiling','平棊方','Ceiling tie',180,10,15],['chen','襯方頭','Backing timber',80,10,15]])
add('moon','月樑','Moon beam','42 fen depth and 25 fen soffit width. Symmetric study of a shaped beam with a 6-fen rise. Shoulder carving and joints pending.',profile(25,'[[0,0],[38,0],[68,4],[98,5],[120,6],[142,5],[172,4],[202,0],[240,0],[240,21],[230,28],[220,33],[210,37],[200,40],[190,41.5],[180,42],[60,42],[50,41.5],[40,40],[30,37],[20,33],[10,28],[0,21]]'))
add('hump','駝峰','Camelback support','Length twice the assumed height. Shoulder shape is illustrative.',profile(15,'[[0,0],[40,0],[40,6],[34,9],[29,17],[26,20],[14,20],[11,17],[6,9],[0,6]]'))
stock(8,[['lan','闌額','Column lintel',180,20,30,'20-1-1'],['lan-thin','闌額（無補間）','Lintel without intermediate sets',180,15,30],['yan-e','檐額','Eaves lintel',220,30,45],['chuo','綽幕方','Lower fascia tie',90,20,30],['you','由額','Secondary lintel',180,18,27],['inner','屋內額','Interior lintel',180,6,18],['ground','地栿','Ground sill',210,12,18]])
function round(section,id,z,e,d,l,vertical=false){
 g=section
 add(id,z,e,'Diameter in modular fen. Length is illustrative. No end cuts or installation tilt.',`diameter = ${d};
length = ${l};
${vertical?'':'rotate([0,90,0]) '}cylinder(d=diameter,h=length,$fn=64);`,'','Section')
}
round(9,'palace','殿閣柱','Palace column',42,210,true)
round(9,'hall-post','廳堂柱','Hall column',36,180,true)
round(9,'post','餘屋柱','Minor building column',30,150,true)
add('spindle','梭柱','Tapered column','Illustrative 42-fen column with a 24-fen top bearing. Upper third tapers in stages.',`height=210;
rotate_extrude($fn=72) polygon([[0,0],[21,0],[21,height*2/3],[20.5,height*7/9],[19,height*8/9],[16,height-4],[12,height],[0,height]]);`,'20-3')
add('base','柱下櫍','Column foot pad','For a 36-fen column. Base projects 3 fen all round. Lower 3 fen are vertical.',`d=36;
$fn=64;
cylinder(h=3,d=d+6);
translate([0,0,3]) cylinder(h=7,d1=d+6,d2=d);`,'','Profile')
g=10
add('hip','大角樑','Main hip beam','30 × 20 fen stock. Assumed span and bevel run.',profile(20,'[[0,0],[160,0],[180,20],[180,30],[0,30]]'),'22-1')
add('hip-son','子角樑','Upper hip beam','20 × 17 fen stock. Tip fold and span are schematic.',profile(17,'[[0,0],[110,0],[120,4],[120,13],[110,20],[0,20]]'),'22-1')
stock(10,[['hip-inner','隱角樑','Concealed hip beam',150,18,16,'22-1']])
round(11,'shu','蜀柱','Ridge post',22.5,75,true)
stock(11,[['cha-shou','叉手','Ridge brace',110,7,21,'23'],['tuo','托腳','Purlin strut',96,5,15,'24-3'],['panjian','襻間','Longitudinal tie',180,10,15],['ridge-tie','順脊串','Ridge post tie',180,10,15],['beam-tie','順栿串','Transverse tie',140,10,21]])
for(const [id,z,e,d] of [['ridge','殿閣槫','Palace purlin',21],['hall-ridge','廳堂槫','Hall purlin',18],['minor','餘屋槫','Minor building purlin',16]])round(12,id,z,e,d,180)
stock(12,[['eave','橑檐方','Eaves purlin timber',180,10,30]])
add('rise','生頭木','Eaves raising wedge','One cai of stock. Rise and span depend on corner geometry.',profile(10,'[[0,0],[180,0],[180,15],[120,7],[60,2]]'))
stock(13,[['barge','摶風版','Gable bargeboard',200,4,30,'24-2']])
g=14
;[96,104,126].forEach((l,i)=>arm('ti-'+l,'替木（'+['單枓','令栱','重栱'][i]+'）','Bearing timber · '+['single block','crown arm','double arms'][i],l,12,3,4,'24-1',2))
for(const d of [6,7,8,9,10]) round(15,'rafter-'+d,'椽（徑'+d+'分）','Rafter · '+d+' fen',d,120)
stock(16,[['large','大連檐（飛魁）','Main eaves fascia',180,10,15,'25-1'],['little','小連檐','Small eaves fascia',180,4,8,'25-1']])
add('fly','飛子','Flying rafter','8 × 7 fen for a 10-fen rafter. Approximate three-facet nose. Side bevels and tail splice omitted.',profile(7,'[[0,0],[69.2,0],[75.6,0.5],[82,1.6],[90,3.2],[90,8],[0,8]]'),'25-1')
// Additional structural variants and a first course of bracket work.
g=0
add('anqi','闇契','Concealed spacer','6 × 4 fen in the gap between blocks. Length is illustrative.',box(16,4,6),'','Section')
g=1
arm('hua70','華栱（裏跳減二）','Inner arm · shortened by 2',70,21,4,4,'',1)
arm('hua68','華栱（第二跳減四）','Second arm · shortened by 4',68,21,4,4,'',1)
arm('qicao-max','騎槽檐栱（上限）','Spanning arm · maximum',150,21,4,4,'02-1-2',1)
g=3
add('shua-short','耍頭（單材）','Single-depth tie head','Concealed head terminating at the center. Sample length. Half joint is illustrative.',box(30,10,15),'','Section')
g=5
const layout=[
 ['lu',0,0,0,0,0],['nidao',0,0,12,90,1],['hua',0,0,12,0,2],
 ...[-1,1].flatMap(s=>[['san',0,25*s,27,0,3],['jiao',30*s,0,33,0,3],['ling',30*s,0,39,90,4]])
]
const modules=[...new Set(layout.map(a=>a[0]))].map(id=>{
 const src=items.find(i=>i.id===id).code
 return src.slice(src.indexOf('module part'),src.indexOf('scale([fen')).replace('module part','module '+id)
}).join('\n')
add('dougong','斗栱（首跳）','First projection · joint study',
 'Nine pieces at nominal fit. Both arms start 12 fen above the base. The 8-fen waist enters the wall arm. Bearing centers at ±25 and ±30 fen are interpreted. The outer blocks overhang their seats by 1 fen per end. Upper ties, projecting heads and ear returns are omitted.',
 modules+'\n// Increase gap to separate the layers in fen.\ngap = 0;\n'+layout.map(([id,x,y,z,r,k])=>'translate(['+x+','+y+','+z+'+'+k+'*gap]) rotate([0,0,'+r+']) '+id+'();').join('\n'),'','Assembly')
items.at(-1).layout=layout
stock(6,[['pu21','普拍方（足材厚）','Deep cap timber',180,36,21],['joist','地面方','Floor tie',180,10,15],['daitou','搭頭木','Platform head timber',80,10,15]])
round(6,'yong','永定柱','Grounded platform post',36,180,true)
stock(7,[['three-high','三椽栿（六鋪作）','Three-rafter beam · six ranks',240,28,42],['zha-in','劄牽（不出跳）','Short tie · flush',100,14,21],['ping-deep','平樑（六鋪作）','Upper beam · six ranks',160,24,36],['hall3','廳堂樑栿（三椽）','Hall beam · three rafters',240,20,30]])
g=8
add('lan-shoulder','闌額（卷殺）','Lintel · tapered shoulders','180 fen between centers. Four 8-fen facets reduce a 20-fen thickness to 10 at the ends. Flat tenon length and facet slopes assumed.',
`span=180;
tenon=10;
function edge(i)=[span/2-tenon-i*8,10-5*pow(1-i/4,2)];
quarter=concat([[span/2,5]],[for(i=[0:4])edge(i)]);
linear_extrude(height=30) polygon(concat(quarter,
 [for(i=[5:-1:0]) [-quarter[i].x,quarter[i].y]],
 [for(p=quarter) -p],
 [for(i=[5:-1:0]) [quarter[i].x,-quarter[i].y]]));`,'20-1-1')
g=9
for(const [i,bays] of [3,5,7,9,11,13].entries()){
 add('corner-'+bays,'角柱（'+bays+'間）','Corner post · '+bays+' bays','Based on a 180-fen center post. Rise is '+(2*i+2)+' cun. The head leans 1% across the front and 0.8% in depth. Straight cylindrical stock. Head joints excluded.',
 `center=180;
rise_cun=${i*2+2};
height=center+rise_cun*cun/fen;
multmatrix([[1,0,.01,0],[0,1,.008,0],[0,0,1,0],[0,0,0,1]])
  cylinder(d=36,h=height,$fn=64);`,'21')
}
stock(11,[['rough-tie','草襻間','Concealed tie',180,10,15]])
round(12,'ox','牛脊槫','Auxiliary rafter purlin',21,180)
g=14
add('extended','替木（出際）','Gable bearing timber','Sample length of 126 fen with the gable end left square.',profile(10,'[[0,4],[4,1.8],[8,.45],[12,0],[126,0],[126,12],[0,12]]'))
g=17
for(const bays of [2,3,4,5]){
 add('roof-'+bays,'舉折（'+bays*2+'椽）','Palace roof · '+bays*2+' rafter spans','Section diagram, not a timber. Equal bays with a total depth of 300 cun. Rise is one third of depth. Each successive purlin drops below the line to the eave by half the last correction. Ribbon thickness is illustrative.',
 `depth=300*cun/fen;
rise=depth/3;
steps=${bays};
function z(i)= i==0 ? rise : i==steps ? 0 :
  z(i-1)*(steps-i)/(steps-i+1)-rise/10/pow(2,i-1);
line=[for(i=[-steps:steps]) [i*depth/(2*steps),z(abs(i))]];
rotate([90,0,0]) linear_extrude(height=12)
  polygon(concat(line,[for(i=[2*steps:-1:0]) line[i]-[0,8]]));`,'26','Layout')
}
items.sort((a,b)=>a.g-b.g)

const gaps=[
'Spacer lengths and grade-specific usage variants',
'角栱、蝦須栱、鴛鴦交手栱、切幾頭、列栱 and jump reductions',
'琴面昂、角昂、由昂、挑斡、鞾楔 and angled seats',
'Corner and extended heads, concealed joints',
'騎昂交互枓、訛角枓、連珠枓 and ear returns',
'四至八鋪作、計心、偷心、影栱 and assembly sequences. Tie sections are assumed.',
'叉柱造、纏柱造、deck assembly. Post and beam sections and cap width assumed.',
'丁栿、抹角栿、隱襯角栿、壓槽方、敦㮇 and span, stack and carving variants',
'Joint details and alternate lintel sizes. Secondary widths inferred.',
'Intermediate post rises, post-head seats and diameter ranges',
'Compound hip cuts and roof intersections',
'合㭼、丁華抹頦栱、矮柱 and brace joints',
'牛脊槫 diameter, 夾際柱子、出際 and end connections',
'搭掌 joints and raking cuts',
'Site-specific gable and continuous lengths',
'短椽、雁腳釘 and corner distribution',
'鷰頷版, flying-rafter cuts and corner curvature',
'Unequal bays, tiled halls, galleries and pyramidal roof rules'
]
import {joinery} from './joinery.mjs'
const chapters=joinery({items,groups,gaps})
import {cite} from './sources.mjs'
cite(items,groups,refs)
const marker='\n// Reference links'
fs.mkdirSync('models',{recursive:true})
for(const item of items){
 const path='models/'+item.id
 let b
 if(process.argv.includes('--reuse') && fs.existsSync(path+'.stl') && fs.readFileSync(path+'.scad','utf8').split(marker)[0]===item.code){
   b=fs.readFileSync(path+'.stl')
 }else{
 fs.writeFileSync(path+'.scad',item.code)
 const scad=(await createOpenSCAD({printErr:msg=>{if(/WARNING|ERROR/.test(msg))console.warn(item.id,msg)}})).getInstance()
 scad.FS.writeFile('/part.scad',item.code)
 scad.callMain(['/part.scad','--export-format','binstl','-o','/part.stl'])
 b=Buffer.from(scad.FS.readFile('/part.stl'))
 }
 // rotate_extrude may emit degenerate triangles at the axis.
 const triangles=[]
 for(let off=84;off<b.length;off+=50){
   const vertices=[12,24,36].map(j=>[0,4,8].map(k=>b.readFloatLE(off+j+k)).join(','))
   if(new Set(vertices).size===3)triangles.push(b.subarray(off,off+50))
 }
 b=Buffer.concat([b.subarray(0,84),...triangles])
 b.writeUInt32LE(triangles.length,80)
 const n=b.readUInt32LE(80)
 assert(n>0 && b.length===84+n*50,item.id)
 const coords=[[],[],[]]
 for(let i=0;i<n;i++)for(let j=0;j<9;j++) coords[j%3].push(b.readFloatLE(96+i*50+j*4))
 item.dims=coords.map(c=>+(Math.max(...c)-Math.min(...c)).toFixed(3))
 assert(item.dims.every(x=>x>0))
 fs.writeFileSync(path+'.stl',b)
 item.code+=marker+' (source passages and comparisons)\n'+item.sources.map(s=>'// '+s.title+' — '+s.detail+'\n// '+s.url).join('\n')+'\n'
 fs.writeFileSync(path+'.scad',item.code)
 item.data=b.toString('base64')
 console.log(item.id,item.dims)
}
assert.equal(new Set(items.map(i=>i.id)).size,items.length)
fs.writeFileSync('assets/js/catalog.js','const catalog='+JSON.stringify({groups,items,gaps,refs,chapters}))
for(const [filename,label,start,end] of [['damuzuo','大木作',0,18],['xiaomuzuo','小木作',18,groups.length]])
fs.writeFileSync('inventory-'+filename+'.md','# '+label+' · Working inventory\n\nSelected reconstructions. Gaps are non-exhaustive.\n'+groups.slice(start,end).map(([zh,en],i)=>start&&chapters[i].record?('\n## 卷八 '+zh+' · '+en+'\n\nHistorical record · [Source and context](sources.md#juma)\n'):`\n## 卷${start?chapters[i].vol:i<7?'四':'五'} ${zh} · ${en}\n\nPending — ${gaps[i+start]}\n\n`+items.filter(a=>a.g===i+start).map(a=>`- ${a.zh} · ${a.en} [${a.status}] [SCAD](models/${a.id}.scad) [STL](models/${a.id}.stl) · [Sources](sources.md#part-${a.id})`).join('\n')+'\n').join(''))

fs.writeFileSync('sources.md','# 營造法式 · Part sources\n\nThe first two links locate parallel transcriptions. They can share a source tradition. Links to drawings indicate visual context only. Text highlights depend on browser support.\n\n'+items.map(a=>`<a id="part-${a.id}"></a>\n\n## ${a.zh} · ${a.en}\n\n${a.caution||''} ${a.note}\n\n`+a.sources.map(s=>'- ['+s.title+']('+s.url+') '+s.detail).join('\n')).join('\n\n'))

for(const {record, note} of chapters.filter(c=>c.record)){
 fs.appendFileSync('sources.md',`\n\n<a id="${record.slug}"></a>\n\n## 拒馬義子 · Juma yizi\n\n${record.chinese}\n\n${note}\n\n[${record.citation}](${record.url})\n`)
}
