// Mesh batches span a single layer, shape and paint. Combine the same member
// across paints and floors, keeping its scaled local dimensions and location.
const stockNotes={
 lu:['櫨枓 · Base block','承接柱頭與補間鋪作，槽口安放相交的栱。','The large block under a bracket set seats crossing arms at a column or between columns.'],
 'lu-corner':['角柱櫨枓 · Corner block','角柱上的大枓承托兩面及斜向的栱。','A wider bearing at the corner takes arms from both façades and the diagonal.'],
 jiao:['交互枓 · Crossing block','出跳處的小枓承托交叉的栱。','A notched block seats crossing arms at a projection.'],
 san:['散枓 · Bearing block','置於栱端，承托上一層橫材。','Small blocks at the tips of bracket arms carry the next horizontal timber.'],
 hua:['華栱 · Projecting arm','垂直牆面向外出跳，延伸承托點。','Projects across the wall line to carry the next bearing outward.'],
 nidao:['泥道栱 · Wall-line arm','順牆置於櫨枓上，與華栱相交。','Crosses the projecting arm above the base block along the wall.'],
 ling:['令栱 · Crowning arm','在出跳末端橫向承托散枓。','Spans across the outer end of a projection to support bearing blocks.'],
 xia:['下昂 · Descending arm','向簷下斜出，承托外跳。','An inclined timber that projects down and out toward the eaves.'],
 pizhu:['批竹昂 · Pointed arm','昂頭斜削，形似剖竹。','A sloping arm whose bevelled nose resembles split bamboo.'],
 huatou:['華頭子 · Arm seat','位於昂下，承托斜材。','A short shaped timber supporting the underside of a descending arm.'],
 'hall-post':['廳堂柱 · Column','柱身將樑架的重量傳至柱腳。','The shaft carries the frame down to its foot. Painted collars are excluded from its size.'],
 base:['柱下櫍 · Post pad','位於底層柱身下，銜接柱與礎座。','A pad between the ground-floor column shaft and its base.'],
 leaf:['版門 · Door leaf','成對設於入口，繞門軸開合。','A single plank leaf swings about its hinge at the entry.'],
 triangle:['破子欞 · Split bar','尖稜向外，並列組成窗欞。','A ridged bar repeated across a window opening.'],
 slat:['版欞 · Flat bar','扁木條並列，分隔窗洞。','A flat timber slat dividing a window opening.'],
 curve:['睒電窗欞 · Curved bar','曲折木欞用於高窗。','A bent bar used in the high windows.'],
 'lattice-double':['格眼門 · Lattice panel','雙腰串分隔格眼，設於柱間。','Two waist rails divide the lattice panel between posts.'],
 'fork-foot':['叉柱腳 · Forked foot','上層柱腳開叉，跨在角栱上。','The fork at the upper post foot straddles the crossing timbers.','foot'],
 rafter:['椽 · Rafter','自檐口沿屋坡向上，長度按折線計。','Runs up the slope from the eaves. Length follows the modelled centreline.','rafter-8'],
 purlin:['槫 · Purlin','沿屋面橫向承托椽。','A horizontal roof timber supporting rafters along the slope.','hall-ridge'],
 beam:['梁栿 · Cross beam','橫跨柱列或向外連接檐方。','Spans the column grid or ties a bracket to the outer eaves beam.','hall'],
 plate:['柱頭方 · Wall plate','沿柱頭通長連接鋪作。','Ties adjacent bracket sets together over the columns.','su'],
 eave:['橑檐方 · Eaves beam','在外跳上承托椽尾。','Carries the lower ends of rafters on the outer brackets.','eave'],
 joist:['鋪版方 · Deck joist','承托樓板，沿平坐邊緣排列。','Supports the floorboards along the platform edge.','deck'],
 lan:['闌額 · Lintel','連接相鄰柱頭，承托上方鋪作。','Connects adjacent column heads beneath the bracket sets.'],
 tread:['踏版 · Stair tread','梯段中供人踩踏的水平木版。','A horizontal board forming one step of the interior stairs.'],
 riser:['促版 · Stair riser','立於兩級踏版之間。','The vertical board between successive treads.'],
 batten:['壁版壓條 · Panel batten','設於栱眼壁版接縫的木條。','A narrow strip covering the joint between infill panels.','infill-double'],
 seat:['昂座與承木 · Arm supports','鋪作內的短木件，承托昂或銜接栱端。','Short blocks and ties that support inclined arms or join the ends of bracket arms.','dougong']
}
// Remaining continuous or composite geometry counts as one assembly per
// layer. Link to related atlas studies without claiming a stock match.
const assemblyNotes={
 門扇:['門框、門楣及門上配件，門扇另計。','The surrounding frame, lintel and door fittings. Leaves are counted separately.'],
 欞窗:['窗框界定窗洞，欞條另計。','The frame around the opening. Window bars are counted separately.'],
 胡梯:['連接樓層的梯架、扶手與平臺。踏版與促版另計。','The stair frame, handrails and landing between floors. Treads and risers are counted individually.'],
 椽架:['角樑及支撐屋面的木件，椽與槫另計。','Hip timbers and roof supports. Rafters and purlins are counted separately.'],
 腰椽:['腰簷的角樑及支撐，椽與槫另計。','Hip timbers and supports of the roof skirt between floors. Rafters and purlins are counted separately.'],
 叉柱造:['柱根連接柱身與開叉柱腳。','The lower shafts join the upper columns to their forked feet.'],
 山花:['歇山屋頂兩端的三角面及飾條合計一組。','Both triangular end panels and their trim form one gable set.']
}
const assemblyRefs={
 內圈額上泥壁:'infill-double',內圈額上壁版:'infill-double',
 臺基:'base',鉤闌:'railpost',牆壁:'jamb',窗牖與壁:'lattice-double',欞窗:'slat-jamb',門扇:'jamb',
 闌額:'lan',梁栿:'hall',橑檐方:'eave',腰椽:'hip',椽架:'hip',屋面:'roof-4',纏腰:'roof-4',承座:'daitou',
 柱腳方:'foot',平坐鋪作:'dougong',鋪版方:'deck',平坐泥壁:'infill-double',平坐壁版:'infill-double',
 樓板:'deck',胡梯:'tread',叉柱造:'foot',纏柱造:'foot',腰簷:'eave',山花:'barge',栱眼壁:'infill-double',栱眼壁版:'infill-double'
}
const memberRefs={搭頭木:'daitou',普拍方:'pu',栱眼壁:'infill-double',栱眼壁版:'infill-double'}
function billOfMaterials(levels){
 const rows=new Map(),matrix=new T.Matrix4(),scale=V()
 function row(id,title,ref,assembly=false){
  if(!rows.has(id))rows.set(id,{id,title,ref,assembly,meshes:new Set(),samples:[],sizes:new Map(),variants:new Map()})
  return rows.get(id)
 }
 function add(entry,point,size,mesh,transform,path){
  const label=size.map(n=>+n.toFixed(5)).join(' × ')+(mesh?.userData?.cut?cutLabel(mesh.userData.cut):'')
  entry.samples.push({point,span:Math.max(...size),label,path,rotation:transform?new T.Quaternion().setFromRotationMatrix(new T.Matrix4().extractRotation(transform)):null})
  if(!entry.variants.has(label))entry.variants.set(label,{size,mesh,transform:transform?.clone()})
  entry.sizes.set(label,(entry.sizes.get(label)||0)+1)
 }
 for(const l of levels){
  const [key,label]=l.name.replace(/^\dF · /,'').split(' · ')
  const en=label.replace(/ \d+$/,'')
  const groupBox=new T.Box3()
  let assembly
  for(const mesh of l.children){
   const [type,paint]=mesh.name.split(' · ')
   let id=(mesh.userData.part||type).replace(/^(xia|pizhu)-\d+$/,'$1').replace(/^platform-hua$/,'hua')
   if(key==='梁栿'&&paint==='deep')id='plate'
   if(key==='橑檐方'&&paint==='deep')id='eave'
   if(key==='鋪版方'&&paint==='wood')id='joist'
   if((key==='斗栱'||key==='轉角鋪作')&&type==='cube')id='seat'
   const stock=stockNotes[id]
   const member=memberRefs[key]
   let entry
   if(l.userData.collection){
    entry=row(type,type+' · '+memberNames[type],type)
    entry.note=['模型外廓 · '+l.name,'Measured mesh bounds. Curved members, surfaces and fittings may consist of several pieces.']
   }else if(stock)entry=row(id,stock[0],stock[3]||id)
   else if(key==='柱'||key==='廊柱')entry=row('hall-post',stockNotes['hall-post'][0],'hall-post')
   else if(member)entry=row(key,key+' · '+en,memberRefs[key])
   else{
    const names={胡梯:'梯架與平臺 · Stair frame & landing',闌額:'額枋附材 · Lintel trim',叉柱造:'柱根 · Post roots',門扇:'門框與五金 · Door fittings',欞窗:'窗框 · Window frames',梁栿:'梁架附材 · Beam trim',橑檐方:'簷下橫材 · Eaves ties',腰椽:'腰簷骨架 · Apron framing',椽架:'屋架附材 · Roof supports',鋪版方:'樓板邊框 · Deck frame',平坐鋪作:'平坐承木 · Platform arms'}
    assembly=entry=row(key,names[key]||key+' · '+en,assemblyRefs[key],true)
   }
   entry.meshes.add(mesh)
   if(id==='rafter'||entry.id==='hall-post'&&type!=='hall-post')continue
   const g=mesh.geometry
   if(!g.boundingBox)g.computeBoundingBox()
   const box=g.boundingBox
   for(let i=0;i<(mesh.isInstancedMesh?mesh.count:1);i++){
    if(mesh.isInstancedMesh)mesh.getMatrixAt(i,matrix)
    else matrix.identity()
    if(entry.assembly)groupBox.union(box.clone().applyMatrix4(matrix))
    else{
     const size=mesh.userData.sizes?.[i]||box.getSize(V()).multiply(scale.setFromMatrixScale(matrix)).toArray()
     add(entry,box.getCenter(V()).applyMatrix4(matrix),size,mesh,matrix)
    }
   }
  }
  if(assembly)add(assembly,groupBox.getCenter(V()),groupBox.getSize(V()).toArray(),l.children.filter(m=>assembly.meshes.has(m)))
  for(const r of l.userData.rafters||[])add(rows.get('rafter'),r.point,[r.length,.3,.3],null,null,r.path)
 }
 const order=Object.keys(stockNotes)
 const rank=r=>r.assembly?100:order.includes(r.id)?order.indexOf(r.id):90
 return [...rows.values()].sort((a,b)=>rank(a)-rank(b))
}
