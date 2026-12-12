// Each chapter keeps its own proportions. All dimensions below are in cun.
export function joinery({items,groups,gaps}){
const chapters=[]
let g,vol
function chapter(v,heading,en,note,gap='Remaining components, joint cuts and decorative profiles'){
 vol=v
 g=groups.push([heading,en])-1
 chapters.push({vol,note})
 gaps.push(gap)
}
function add(id,zh,en,body,note,status='Study'){
 const code=`// ${zh} · ${en}
// 營造法式 卷${vol} · ${groups[g][0]}
// ${note}
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  ${body.split('\n').join('\n  ')}
}
scale([cun,cun,cun]) part();
`
 items.push({g,id,zh,en,note,code,status,vol})
}
function stock(id,zh,en,parameter,n,x,y,z,extra=''){
 add(id,zh,en,parameter+'='+n+'; // cun\nk='+parameter+'/10; // count of chi\ncube(['+[x,y,z].join(', ')+']);',
 parameter.replaceAll('_',' ')+' = '+n+' cun. '+extra+' Plain stock without carved details or joints.','Section')
}
const height=(id,z,e,n,...dims)=>stock(id,z,e,'height',n,...dims)
chapter('六','版門','Plank doors','One chi of door height gives the pivot board one cun of width and three ordinary fen of thickness. Width is capped at 15 cun. The secondary board starts at 12 chi.')
for(const n of [70,80,100,120,150,240]){
 height('zhou-'+n,'肘版（'+n/10+'尺門）','Door pivot board · '+n/10+' chi',n,'min(15,k)','0.3*k','height','Pivot projections excluded.')
}
height('aux','副肘版','Secondary pivot board',120,'min(15,k)','0.25*k','height')
height('jamb','立頰','Door jamb',100,'.7*k','.3*k','height')
height('ban-post','門砧','Pivot bearing blank',100,'2.1*k','.9*k','.6*k')
add('pin-door','門簪','Door pin',`height=100;
k=height/10;
scale([k,k,k]) union(){
  cube([.45,.4,.4]);
  translate([.45,0,.4/3]) cube([1.35,.4,.4/3]);
}`,'The head occupies 0.45 cun per chi. The remaining shank keeps the middle third of its height.','Profile')
add('leaf','版門（單扇示意）','Plank door · one leaf',`height=100;
assert(height>=70 && height<=240);
k=height/10;
leaf=height/2;
pivot=min(15,k);
second=height>=120?pivot:0;
count=k<=7?5:k<14?7:k<20?9:k<23?11:13;
cube([pivot,.3*k,height]);
if(second>0) translate([pivot,0,0]) cube([second,.25*k,height]);
board=(leaf-pivot-second)/4;
for(i=[0:3]) translate([pivot+second+i*board,0,0]) cube([board-.06,.2*k,height]);
for(i=[0:count-1]) translate([.04*leaf,-.5*k,.06*height+i*(.88*height-.8*k)/(count-1)])
  cube([.92*leaf,.5*k,.8*k]);`,'One half of a paired door. Batten count follows height. Four infill planks, gaps, spacing and flush backs are illustrative. Pivots and hardware excluded.','Assembly')
chapter('六','烏頭門','Openwork gates','The gate has an open upper register and a boarded lower register. The number of bars is even.')
height('wu-pivot','烏頭門肘','Gate pivot stile',100,'.5*k','.33*k','height')
height('wu-stile','烏頭門桯','Square gate stile',100,'.33*k','.33*k','height')
chapter('六','軟門','Paneled doors','One third of the clear height falls below the waist rails and two thirds above.')
height('soft','軟門肘','Panel door pivot stile',100,'.5*k','.28*k','height')
height('soft2','軟門桯','Panel door stile',100,'.28*k','.28*k','height','End projections omitted.')
chapter('六','破子欞窗','Split-bar windows','One square piece is split diagonally to produce two triangular bars. Dimensions follow the rounded values in the text.')
add('triangle','破子欞','Triangular window bar',`height=60;
k=height/10;
linear_extrude(height=9.8*k) polygon([[0,0],[.56*k,0],[.28*k,.28*k]]);`,'Six-chi window. The bar has a 2 to 1 triangular section. End tenons omitted.','Profile')
chapter('六','睒電窗','Curved-bar windows','Bars retain a 2-cun face inside a 2.7-cun blank.')
for(const bends of [4,3])add(bends===4?'curve':'curve3','睒電窗欞子（'+(bends===4?'四':'三')+'曲）','Curved window bar · '+bends+' bends',`height=30;
length=height*.87;
bends=${bends};
function x(i)=.35*cos(i*180*bends/32);
rotate([90,0,0]) linear_extrude(.7)
polygon(concat([for(i=[0:32])[x(i),length*i/32]],[for(i=[32:-1:0])[2+x(i),length*i/32]]));`,'One bend is interpreted as half a cosine wave. The board is 2 cun across in a 2.7-cun envelope. The drawing suggests smooth curves without defining radii.')
chapter('六','版欞窗','Flat-bar windows','The face and thickness are fixed while length varies with window height.')
height('slat','版欞','Flat window bar',50,2,.7,'8.7*k')
height('slat-jamb','版欞窗立頰','Window jamb',50,'k','2+.15*(k-5)','height')
chapter('六','截間版帳','Board partitions','The bay width determines the square section of the intermediate post.')
stock('partition','槏柱','Partition post','bay',100,'.4*k','.4*k',80,'Height assumed at eight chi.')
chapter('六','照壁屏風骨','Screen frames','A screen may fill one bay or be divided into four leaves.')
height('screen','截間屏風桯','Screen stile',100,'.4*k','.16*k','height')
chapter('六','隔截橫鈐立旌','Partition rails','The width of a bay sets the sections of horizontal and vertical members.')
stock('rail','橫鈐','Horizontal partition rail','bay',100,'bay','.25*k','.35*k')
chapter('六','露籬','Open fences','Posts extend into the ground. Each bay divides into three sections.')
height('fence','露籬立旌','Fence post',80,'.4*k','.25*k','height','Buried length omitted.')
chapter('六','版引簷','Board awnings','The frame section depends on bay width.')
stock('awning','引簷桯','Awning frame member','bay',100,'bay','.2*k','.3*k')
chapter('六','水槽','Gutters','A gutter runs between bays beneath the eaves. The opening is 14 cun wide.')
height('gutter','廂壁版','Gutter side board',10,100,'1.2*k','10.6*k','Span assumed at ten chi.')
stock('gutter2','底版','Gutter bottom','mouth',14,100,'6*k',1.2,'Span assumed at ten chi.')
chapter('六','井屋子','Well houses','Four posts support the roof of an eight-chi well house.')
height('well','井屋柱','Well-house post',80,'.5*k','.5*k','7.5*k','Length includes head projections as uncut stock.')
chapter('六','地棚','Raised floors','Three lines of joists support floorboards in each bay.')
height('floor','地棚方子','Floor joist',12,100,'3.4*k','4*k','Assumed ten-chi bay depth.')
chapter('七','格子門','Lattice doors','The clear upper two thirds take the lattice. The lower third takes the kick panel. For a straight square grid the clear openings are 2 to 3 cun.')
height('square-stile','四直方格桯','Square-lattice stile',100,'.3*k','.25*k','height')
height('diag-stile','四斜球文桯','Diagonal-lattice stile',100,'.35*k','.27*k','height')
height('strip','條桱（方格）','Square-grid muntin',100,'0.1*k','.08*k',24,'Span assumed at 24 cun.')
add('lattice','四直方格眼門','Square-lattice leaf',`height=100;
k=height/10;
rail=.3*k;
depth=.25*k;
strip=.1*k;
opening=(height-3*rail)*2/3;
rows=18;
cols=7;
cell=(opening+strip)/rows-strip;
assert(cell>=2 && cell<=3);
clear=cols*(cell+strip)-strip;
width=clear+2*rail;
lower=opening/2;
for(x=[0,width-rail]) translate([x,0,0]) cube([rail,depth,height]);
for(z=[0,rail+lower,height-rail]) translate([rail,0,z]) cube([clear,depth,rail]);
translate([rail,(depth-.6)/2,rail]) cube([clear,.6,lower]);
translate([rail,(depth-.08*k)/2,2*rail+lower]){
 for(i=[1:cols-1]) translate([i*(cell+strip)-strip,0,0]) cube([strip,.08*k,opening]);
 for(i=[1:rows-1]) translate([0,0,i*(cell+strip)-strip]) cube([clear,.08*k,strip]);
}`,'Single waist rail, 7 × 18 openings. Grid count is illustrative. Secondary frames, molding and corner tenons omitted.','Assembly')
add('lattice-double','四直方格眼門（雙腰串）','Square lattice · double waist',
`height=100;
bay=110;
width=bay/4;
k=height/10;
rail=.3*k;
depth=.25*k;
waist_panel=6; // inferred
clear=width-2*rail;
lower=(height-4*rail-waist_panel)/3;
opening=2*lower;
strip=.1*k;
cols=6;
rows=15;
dx=(clear+strip)/cols;
dz=(opening+strip)/rows;
assert(dx-strip>=2 && dx-strip<=3 && dz-strip>=2 && dz-strip<=3);
for(x=[0,width-rail]) translate([x,0,0]) cube([rail,depth,height]);
for(z=[0,rail+lower,2*rail+lower+waist_panel,height-rail])
 translate([rail,0,z]) cube([clear,depth,rail]);
translate([rail,(depth-.6)/2,rail]) cube([clear,.6,lower]);
translate([rail,(depth-.6)/2,2*rail+lower]) cube([clear,.6,waist_panel]);
translate([rail,(depth+.08*k)/2,height-rail-opening])
 rotate([90,0,0]) linear_extrude(.08*k) union(){
   for(i=[1:cols-1]) translate([dx*i-strip,0]) square([strip,opening]);
   for(j=[1:rows-1]) translate([0,dz*j-strip]) square([clear,strip]);
 }`,'One of four leaves across 110 cun (volume 21). The paired waist rails follow the drawing. The 6 × 15 grid and inset height are chosen to keep openings within 2–3 cun. Uncarved and without tenons.','Assembly')
chapter('七','闌檻鉤窗','Hook windows','Three square-grid leaves divide the bay. The frame is sized from the window height.')
height('hook','鉤窗子桯','Window subframe stile',60,'.3*k','.14*k','height')
height('hookbar','鉤窗條桱','Window muntin',60,'.14*k','.12*k',40,'Illustrative length.')
chapter('七','殿內截間格子','Palace partitions','The grid splits into two panels above the waist and three below.')
height('pal-grid','殿內格子桯','Palace partition stile',150,'.35*k','.16*k',90,'Sample grid height.')
chapter('七','堂閣內截間格子','Hall partitions','The text gives a 10-chi height and 11-chi width.')
height('hall-grid','堂閣格子桯','Hall partition stile',100,'.5*k','.37*k','height')
chapter('七','殿閣照壁版','Palace screens','The screen height sets the lintel section.')
height('pal-screen','殿閣照壁額','Screen lintel',80,120,'.4*k','.7*k','Twelve-chi span.')
chapter('七','障日版','Sun screens','The 11-chi width sets the section of the upper member.')
stock('shade','障日版額','Sun-screen lintel','bay',110,'bay','.3*k','.6*k')
chapter('七','廊屋照壁版','Gallery screens','A bay contains three short screen sections.')
stock('gallery','廊屋心柱','Gallery screen post','bay',100,'.4*k','.3*k',20,'Two-chi post height.')
chapter('七','胡梯','Stairs','A 10-chi rise and equal run are divided into twelve steps. The side rails use a separate height rule.')
height('tread','踏版','Stair tread',100,'30-2*.21*k','0.74*k','.1*k','Length assumes a 30-cun outer width.')
height('riser','促版','Stair riser',100,'30-2*.21*k','.1*k','.74*k','Length assumes a 30-cun outer width.')
chapter('七','垂魚惹草','Gable pendants','The uncarved boards vary in width with length. Cloud and floral motifs require illustrated references.')
stock('pendant','垂魚版','Pendant blank','length',50,'6*k','.25*k','length')
stock('floral','惹草版','Floral blank','length',50,'7*k','.25*k','length')
chapter('七','栱眼壁版','Bracket infill','The Siku edition specifies 54 or 33 modular fen. The other transcription reads 5.4 or 3.4 cun. Both give 1.2 cun thickness. Volume 21 gives a separate Grade I example of 50 × 26 cun. Its height does not equal 54 × 0.6 cun, so it is kept separate.','Exact perimeter depends on the two facing bracket ends and their grooves. No carved infill assumed.')
for(const [id,z,en,f] of [['single','單栱','Single',33],['double','重栱','Double',54]]){
 add('infill-'+id,z+'眼壁版',en+' bracket infill',
 `span=50; // sample, after the labour schedule
module_fen=0.4; // grade VI
cube([span,1.2,${f}*module_fen]);`,
 'Siku reading of '+f+' modular fen at Grade VI. The span is an example. Rectangular blank before fitting to the arm curves.','Section')
}
add('infill-work','栱眼壁版（功限）','Infill · labour schedule',
 'span=50;\nheight=26;\ncube([span,1.2,height]);',
 'Grade I example from volume 21. Thickness from volume 7. The work schedule does not specify the fitted outline.','Section')
chapter('七','裹栿版','Beam cladding','Two cheeks rest on a wider soffit. Volume 21 gives the beam envelopes. The section preamble bases thickness on beam depth, while the cheek clause says length. Both readings are encoded in the SCAD file.','Thickness basis, corner seams, carving and interpretation of the listed beam envelopes')
for(const [key,z,e,l,h,w] of [['hall','殿槽','Hall',165,25,14],['aisle','副階','Aisle',120,20,10]]){
 const params=`span=${l};
depth=${h};
beam_width=${w};
use_span=false;
t=(use_span?span:depth)*0.025;
soffit_width=1.3*beam_width;
module cheek(){ cube([span,t,depth]); }
module soffit(){ cube([span,soffit_width,t]); }`
 for(const [id,zh,en,body] of [
  ['side','廂壁版','side board','cheek();'],
  ['bottom','底版','soffit board','soffit();'],
  ['case','裹栿版','beam jacket',`soffit();
for(offset=[-beam_width/2-t,beam_width/2])
 translate([0,soffit_width/2+offset,t]) cheek();`]
 ])add('wrap-'+key+'-'+id,z+zh,e+' '+en,params+'\n'+body,'Volume 21 envelope treated as the beam. Thickness uses 0.25 cun per chi of depth. Switch use_span to try the literal length reading. Soffit width assumes a 30% increase. No carving.',id==='case'?'Assembly':'Study')
}
chapter('七','擗簾竿','Curtain rods','Three profiles are listed. This example uses the straight square option.')
height('rod','擗簾竿（方直）','Square curtain rod',100,'.3*k','.3*k','height')
chapter('七','護殿閣簷竹網木貼','Net battens','Upper and lower battens secure the bamboo bird screen.')
stock('net','竹網木貼','Screen batten','bay',100,'bay',.6,2,'Fixed section.')
chapter('八','平棋','Ceiling panels','The section dimensions stay fixed when bay dimensions change. The text lists thirteen ornamental patterns.')
stock('ceiling-frame','平棋桯','Ceiling border','span',140,'span',4,2)
stock('ceiling-board','平棋背版','Ceiling backboard','span',140,'span',55,.6,'Full surface before division into boards.')
chapter('八','鬥八藻井','Octagonal caissons','A square base carries an octagonal stage and a lantern. Miniature brackets follow the structural rules with a smaller module.')
add('caisson','鬥八藻井（輪廓）','Caisson · three tiers',`wall=2;
module ring(d,h,sides){
 rotate([0,0,180/sides]) difference(){
   cylinder(d=(d+2*wall)/cos(180/sides),h=h,$fn=sides);
   translate([0,0,-1]) cylinder(d=d/cos(180/sides),h=h+2,$fn=sides);
 }
}
ring(80,16,4);
translate([0,0,16]) ring(64,22,8);
translate([0,0,38]) ring(42,15,8);`,'Three unconnected envelopes. Clear openings measured across flats, following volume 21. The walls are schematic. Bracket supports, ceilings and ornament omitted.','Layout')
stock('caisson-stock','方井材','Square-stage module','length',10,'length',1.2,1.8,'Illustrative length.')
chapter('八','小鬥八藻井','Small caissons','The lower octagon spans 48 cun. The upper stage occupies 8 of the total 22 cun.')
stock('small-stock','小藻井材','Small caisson module','length',10,'length',.4,.6,'Illustrative length.')
stock('small-panel','小藻井枓槽版','Caisson fascia','diameter',48,'9*k',.8,'6*1.4','Assumes a 14-cun lower stage.')
chapter('八','拒馬義子','Juma yizi','Volume 8 places 拒馬義子 immediately after 小鬥八藻井 and before 義子. The two consecutive headings share the characters 義子. The atlas follows the book’s order and treats each as a separate subject.','Historical record only')
chapters.at(-1).record={
 slug:'juma',
 chinese:'《營造法式》卷八「小木作制度三」將「拒馬義子」與「義子」分列。兩條相鄰，題名相近，查閱時應分別引用。',
 citation:'李誡《營造法式》目錄 · 卷八 · 小木作制度三',
 url:'https://zh.wikisource.org/wiki/營造法式/目錄'
}
chapter('八','義子','Interior railing','The text describes a screen placed between building posts or inside wall shrines. End posts may be omitted between existing columns. The reference height is five chi. Each chi above or below that changes each member by its own increment.','Ornamental profiles, mortises and the exact spacing at the ends of the bay')
for(const [key,z,e,dims] of [
 ['post','望柱','Railing post','4+.4*d,4+.4*d,56+11*d'],
 ['slat','欞子（方直）','Plain railing slat','2+.2*d,1.2+.1*d,44+9*d'],
 ['long','欞子（透下串）','Through-rail slat','2+.2*d,1.2+.1*d,45+9*d'],
 ['rail','上下串','Horizontal railing rail','bay,2+.2*d,3+.3*d'],
 ['end','馬銜木','End stile','3.5+.4*d,2+.2*d,height'],
 ['apron','地霞','Lower apron blank','15+3*d,1.2+.2*d,5+d'],
 ['sill','地栿','Railing sill','bay,4.5+.5*d,6+.6*d']
])add('enclosure-'+key,'義子 · '+z,e,`height=50;
bay=100;
assert(height>=20 && height<=70);
d=(height-50)/10;
cube([${dims}]);`,'Five-chi reference dimensions. Where needed, the example span is ten chi. Profile and joint details excluded.','Section')
add('enclosure','義子（柱間）','Interior railing bay',
`height=50;
bay=100;
d=(height-50)/10;
n=27+2*(bay-100)/10;
assert(height>=20 && height<=70 && n==floor(n));
w=2+.2*d;
end=3.5+.4*d;
spacing=(bay-2*end)/n;
rail=3+.3*d;
base=height-(44+9*d);
for(x=[0,bay-end]) translate([x,0,0]) cube([end,2+.2*d,height]);
for(i=[0:n-1]){
  through=i==0 || i==floor(n/2) || i==n-1;
  extra=through?1:0;
  translate([end+(i+.5)*spacing-w/2,.4+.05*d,base-extra])
    cube([w,1.2+.1*d,height-base+extra]);
}
for(z=[base-rail/2,height-.15*height-rail])
  translate([0,0,z]) cube([bay,2+.2*d,rail]);`,
'27 slats in a 10-chi opening. Three longer slats are placed at the center and edges by assumption. Plain heads replace the decorated ones in the plate. Rails and slats are fused for display.','Assembly')
chapter('八','鉤闌','Balustrades','Double-tier railings are 4 to 4.5 chi high. Single railings are 3 to 3.6 chi.')
height('railpost','重台鉤闌望柱','Double-tier newel',40,'1.8*k','1.8*k','12*k','Lotus finial not carved.')
height('cloud','雲栱','Cloud arm blank',40,'2.7*k','.8*k','1.35*k')
chapter('八','棵籠子','Tree enclosures','Four, six and eight-post enclosures use different post sections.')
height('tree','四柱棵籠柱','Four-post enclosure upright',50,'.44*k','.44*k','height')
height('tree6','六瓣棵籠柱','Six-sided enclosure upright',50,'.7*k','.5*k','height')
height('tree8','八瓣棵籠柱','Eight-sided enclosure upright',50,'.7*k','.5*k','height')
chapter('八','井亭子','Well pavilions','The four-post pavilion is 11 chi high. Its miniature bracket work follows the structural rules.')
height('pavilion','井亭柱','Pavilion post',110,'.4*k','.4*k','height')
chapter('八','牌','Signboards','A five-chi plaque is 40 cun wide at the top and 40.5 at the bottom.')
add('sign','牌麵','Tapered sign face',`length=50;
thickness=1;
k=length/10;
rotate([90,0,0]) linear_extrude(thickness)
polygon([[-4.05*k,0],[4.05*k,0],[4*k,length],[-4*k,length]]);`,'Face thickness assumed. Border and inscription excluded.','Profile')
chapter('九','佛道帳','Shrines','Base components scale with the 4.5-chi base, independently of the full 29-chi shrine.')
stock('shrine-foot','佛道帳黽腳','Shrine foot blank','base_height',45,'2*k','.7*k','.5*k')
stock('shrine-base','佛道帳車槽','Shrine base rail','base_height',45,100,'.8*k','k','Sample length.')
chapter('十','牙腳帳','Aproned shrines','The 2.5-chi base governs these parts. The complete shrine is 15 chi tall.')
stock('apron-foot','牙腳帳龜腳','Aproned shrine foot','base_height',25,'3*k','1.2*k','1.4*k')
stock('apron-post','牙腳帳角柱','Base corner post','base_height',25,'1.6*k','1.6*k','6.2*k')
stock('apron-panel','填心','Infill panel','base_height',25,'3.6*k','.4*k','2.8*k')
chapter('十','九脊小帳','Nine-ridge shrines','The base height matches the aproned shrine, with thinner feet and narrower posts.')
stock('nine-foot','九脊小帳龜腳','Small shrine foot','base_height',25,'3*k','1.2*k','.6*k')
stock('nine-post','九脊小帳角柱','Small shrine post','base_height',25,'1.2*k','1.2*k','6.2*k')
chapter('十','壁帳','Wall shrines','The post section depends on the width of its bay.')
stock('wall-post','壁帳柱','Wall shrine post','bay',100,'.38*k','.38*k',140,'Illustrative bay and height.')
chapter('十一','轉輪經藏','Rotating repositories','An octagonal outer frame surrounds the rotating scripture repository. Its outer posts use the 12-chi body height.')
stock('repository','外槽帳身柱','Outer repository post','body_height',120,'.46*k','.4*k','body_height')
stock('repository-band','帳帶','Repository band','body_height',120,'2.5*k','.26*k','.26*k')
chapter('十一','壁藏','Wall repositories','The lower frame uses a 3-chi base beneath a 19-chi repository.')
stock('repository-foot','壁藏龜腳','Wall repository foot','base_height',30,'2*k','.8*k','.5*k')
return chapters
}
