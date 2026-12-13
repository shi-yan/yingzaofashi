let pen
function draftingRenderer(w,h){
 if(!pen||pen.getContext().isContextLost()){
  pen=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
  pen.setClearColor(0xffffff)
 }
 if(pen.domElement.width!==w||pen.domElement.height!==h)pen.setSize(w,h,false)
 return pen
}
function printCamera(target,dir,height,aspect){
 const w=height*aspect/2,h=height/2
 const cam=new T.OrthographicCamera(-w,w,h,-h,.1,800)
 cam.position.copy(target).addScaledVector(dir.clone().normalize(),400)
 cam.lookAt(target);cam.updateMatrixWorld()
 return cam
}
// Show a representative in local axes. Composite entries retain their model
// placements. Rafter stock is shown straight at its developed centreline length.
function partPlate(variant,width=640,height=410){
 const {mesh,transform,size}=variant
 const scene=new T.Scene(),layer=new T.Group(),bounds=new T.Box3()
 scene.add(layer)
 if(Array.isArray(mesh)){
  for(const m of mesh){
   const clone=m.clone()
   clone.visible=true;clone.position.set(0,0,0)
   layer.add(clone)
  }
 }else{
  const item=new T.Mesh(mesh?.geometry||stock.round,materials.wood)
  item.name=mesh?.name||'round'
  if(transform)item.scale.setFromMatrixScale(transform)
  else{item.scale.set(size[1],size[0],size[2]);item.rotation.z=-Math.PI/2}
  layer.add(item)
 }
 scene.updateMatrixWorld()
 const mat=new T.Matrix4()
 for(const m of layer.children){
  if(!m.geometry.boundingBox)m.geometry.computeBoundingBox()
  for(let i=0;i<(m.isInstancedMesh?m.count:1);i++){
   if(m.isInstancedMesh)m.getMatrixAt(i,mat)
   else mat.copy(m.matrixWorld)
   bounds.union(m.geometry.boundingBox.clone().applyMatrix4(mat))
  }
 }
 const s=bounds.getSize(V()),aspect=width/height
 const cam=printCamera(bounds.getCenter(V()),V(.85,.8,1.2),Math.max((.82*s.x+.58*s.z)/aspect,.88*s.y+.28*s.x+.4*s.z)*1.55,aspect)
 const drawing=sectionDrawing({levels:[layer]},true,true)
 const r=draftingRenderer(width,height)
 const plate=document.createElement('canvas')
 plate.width=width;plate.height=height
 const c=plate.getContext('2d')
 try{
  drawing.renderStep(r,scene,cam,new Set())
  c.drawImage(r.domElement,0,0)
 }finally{
  drawing.dispose()
  for(const m of layer.children)if(m.isInstancedMesh)m.dispose()
 }
 const point=(x,y,z)=>{
  const p=bounds.min.clone().add(V(s.x*x,s.y*y,s.z*z)).project(cam)
  return [(p.x+1)*width/2,(1-p.y)*height/2]
 }
 const unit=height/410
 c.font='bold '+(27*unit)+'px Arial';c.textAlign='center';c.textBaseline='middle'
 c.lineWidth=1.8*unit
 function mark(a,b,dx,dy,label){
  const x=dx*unit,y=dy*unit
  c.beginPath()
  for(const [u,v] of [a,b]){
   c.moveTo(u,v);c.lineTo(u+x*1.18,v+y*1.18)
   c.moveTo(u+x-5*unit,v+y+5*unit);c.lineTo(u+x+5*unit,v+y-5*unit)
  }
  c.moveTo(a[0]+x,a[1]+y);c.lineTo(b[0]+x,b[1]+y);c.stroke()
  const u=(a[0]+b[0])/2+x,v=(a[1]+b[1])/2+y
  c.fillStyle='white';c.fillRect(u-15*unit,v-15*unit,30*unit,30*unit)
  c.fillStyle='black';c.fillText(label,u,v)
 }
 mark(point(0,0,1),point(1,0,1),-16,36,'X')
 mark(point(1,0,0),point(1,1,0),42,0,'Y')
 mark(point(1,0,0),point(1,0,1),22,35,'Z')
 return plate
}

// Draw one A4 sheet at a time. Browser text shaping preserves the same
// Traditional Chinese glyphs as the Atlas without a large embedded font.
async function buildManual(settings,report){
 const site='https://shi-yan.github.io/yingzaofashi/',repo='https://github.com/shi-yan/yingzaofashi'
 const pdf=new window.jspdf.jsPDF({unit:'mm',format:'a4',compress:true})
 pdf.setProperties({title:'Yingzao Fashi | Pavilion assembly manual',author:'Pavilion Studio'})
 const width=1240,height=1754,margin=74,right=width-margin,area=right-margin
 const sheet=document.createElement('canvas')
 sheet.width=width;sheet.height=height
 const c=sheet.getContext('2d'),links=[]
 let page=0,figure=0
 const font=(size,bold)=>{c.font=(bold?'bold ':'')+size+'px Arial, "Noto Sans CJK TC", sans-serif'}
 function text(str,x,y,size=24,bold=false,max=right-x){
  font(size,bold);c.fillStyle='#111';c.fillText(str,x,y,max)
 }
 function line(x,y,u,v,weight=1){
  c.strokeStyle='#111';c.lineWidth=weight;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()
 }
 function paragraph(str,y,size=23,limit=area,x=margin){
  font(size,false)
  let row=''
  for(const token of str.match(/[a-zA-Z0-9.'’-]+|./gu)||[]){
   if(row&&c.measureText(row+token).width>limit){
    text(row,x,y,size);y+=size*1.38;row=''
   }
   row+=(row?token:token.trimStart())
  }
  if(row)text(row,x,y,size)
  return y+size*1.38
 }
 function link(title,url,x,y,max=area){
  text(title,x,y,21,true,max)
  const w=Math.min(max,c.measureText(title).width)
  line(x,y+5,x+w,y+5)
  links.push([x,y-23,w,32,new URL(url).href])
 }
 function start(section,title){
  page++
  c.fillStyle='white';c.fillRect(0,0,width,height)
  text(settings.model==='qing'?'工 程 做 法    /    QING':'營 造 法 式    /    YINGZAO FASHI',margin,72,21,true)
  text(section,715,72,21,true)
  line(margin,94,right,94,3)
  text(title,margin,162,43,true)
 }
 async function finish(){
  line(margin,1652,right,1652,2)
  text('樓閣工坊   /   PAVILION STUDIO      •      CC BY-NC-SA 4.0      •      shi-yan',margin,1695,19)
  text(String(page).padStart(3,'0'),right-56,1695,22,true)
  const blob=await new Promise(resolve=>sheet.toBlob(resolve,'image/jpeg',.94))
  if(page>1)pdf.addPage()
  pdf.addImage(new Uint8Array(await blob.arrayBuffer()),'JPEG',0,0,210,297)
  const scale=210/width
  for(const [x,y,w,h,url] of links)pdf.link(x*scale,y*scale,w*scale,h*scale,{url})
  links.length=0
 }
 const model=buildDesign(settings,false,true)
 const steps=assemblySteps(model.levels),bill=labelBill(billOfMaterials(model.levels))
 const byId=new Map(bill.map(row=>[row.id,row]))
 const scope=new T.Box3(),scene=new T.Scene()
 scene.add(model.root)
 for(const step of steps){
  if(step.extent)scope.union(step.extent)
  else for(const l of step.layers){
   if(!l.extent){
    l.extent=new T.Box3()
    const m=new T.Matrix4()
    for(const mesh of l.children){
     if(!mesh.geometry.boundingBox)mesh.geometry.computeBoundingBox()
     for(let i=0;i<(mesh.isInstancedMesh?mesh.count:1);i++){
      if(mesh.isInstancedMesh)mesh.getMatrixAt(i,m)
      else m.identity()
      l.extent.union(mesh.geometry.boundingBox.clone().applyMatrix4(m))
     }
    }
   }
   scope.union(l.extent)
  }
  step.bounds=scope.clone()
 }
 const drawing=sectionDrawing(model,true,true)
 const refs=new Map()
 for(const row of bill)if(!refs.has(row.ref))refs.set(row.ref,refs.size+1)
 const count=bill.reduce((sum,row)=>sum+row.variants.size,0)
 let completed=0
 const total=count+steps.length
 const tick=label=>report(label,Math.round(3+92*completed++/total))
 function picture(step,y,h){
  const aspect=area/h,close=step&&(step.focus||step.corner||step.name==='平坐鋪作'||step.fitting||step.name==='胡梯')
  const pose=stepPose(step||{name:'',bounds:scope},model,aspect)
  const camera=printCamera(pose.target,pose.offset,pose.height*(close?1:.92),aspect)
  const r=draftingRenderer(area,h)
  drawing.renderStep(r,scene,camera,step?.meshes||new Set())
  c.drawImage(r.domElement,margin,y)
  if(close){
   for(const [x1,y1,x2,y2] of [[margin,y,margin+64,y],[right,y,right-64,y],[margin,y,margin,y+64],[margin,y+h,margin,y+h-64]]){
    const g=c.createLinearGradient(x1,y1,x2,y2)
    g.addColorStop(0,'white');g.addColorStop(1,'rgba(255,255,255,0)')
    c.fillStyle=g;c.fillRect(margin,y,area,h)
   }
  }
  if(!step)return
  const marks=[]
  for(const part of step.parts){
   const row=byId.get(part.id)
   const samples=markerSamples(part).map(s=>{
    const p=s.point.clone().project(camera)
    p.code=row.variants.get(s.label||part.sizes.keys().next().value).code
    return p
   })
    .filter(p=>Math.abs(p.x)<.89&&Math.abs(p.y)<.86)
    .sort((a,b)=>a.z-b.z+.02*(a.lengthSq()-b.lengthSq()))
   for(const p of samples){
    const x=margin+(p.x+1)*area/2,v=y+(1-p.y)*h/2
    const u=Math.min(right-35,Math.max(margin+35,x+(p.x<0?-84:84)))
    const z=Math.max(y+35,Math.min(y+h-35,v-68))
    if(marks.some(m=>Math.hypot(m.u-u,m.z-z)<62))continue
    marks.push({u,z})
    line(x,v,u,z,2)
    c.beginPath();c.arc(x,v,5,0,tau);c.fillStyle='black';c.fill()
    c.beginPath();c.arc(u,z,26,0,tau);c.fillStyle='white';c.fill();c.stroke()
    const size=Math.min(23,Math.floor(65/p.code.length))
    font(size,true);text(p.code,u-c.measureText(p.code).width/2,z+size*.34,size,true)
    break
   }
  }
 }
 async function qingManual(){
  const dimensionsText=v=>v.size.map(n=>+n.toFixed(5)).join(' × ')+cutLabel(v.mesh?.userData?.cut)
  pdf.setProperties({title:'Qing architecture | '+designName(settings)})
  start('01    /    清式建築     QING ARCHITECTURE',designName(settings))
  picture(null,210,800)
  text(bill.length+' 類 families    /    '+count+' 規格 sizes    /    '+steps.length+' 步 steps',margin,1088,25,true)
  let y=paragraph('《工程做法》模型研究。尺寸為模型外廓，非下料尺寸。榫卯、支承、裝飾及步驟含推定。',1160)
  y=paragraph('An interpretive study of Gongcheng Zuofa. Local X × Y × Z in chi, with Y up. The display scale is 30 cm per chi. Counts include surface panels and decorative pieces. Not a cutting list or a verified construction sequence.',y+18)
  if(qingBasis(settings))y=paragraph(qingBasis(settings),y+18,21)
  paragraph('Documented = a recorded measure. Derived = calculated from a rule. Reconstructed = interpreted geometry. Illustrative = a visual proxy. Evidence applies only to the relationship stated.',y+26)
  await finish()
  start('01    /    參數     PARAMETERS','本案設定   /   Design settings')
  y=240
  const params=visibleQingFields(settings)
  for(const [key,[label,minValue,min,max,step,unit,opts]] of params){
   const value=settings[key]
   text(label,margin,y,22)
   text(opts?opts[(value-min)/step].replace('|',' · '):value+' '+(unit??'尺 chi'),725,y,22,true)
   line(margin,y+15,right,y+15);y+=45
  }
  await finish()
  const list=bill.flatMap(row=>[...row.variants.values()].map(v=>({row,v})))
  for(let i=0;i<list.length;i+=33){
   await report('用料 · Inventory',5+Math.floor(22*i/list.length))
   start('02    /    用料清單     INVENTORY','構件尺寸   /   Local bounds in chi')
   y=226
   for(const [x,label] of [[margin,'ID'],[205,'構件 · Part'],[630,'X × Y × Z'],[1070,'數量']])text(label,x,y,21,true)
   for(const {row,v} of list.slice(i,i+33)){
    y+=41;line(margin,y-29,right,y-29)
    text(v.code,margin,y,20,true,122)
    text(row.title,205,y,20,false,406)
    text(dimensionsText(v),630,y,20,false,418)
    text('× '+v.count,1070,y,21)
   }
   await finish()
  }
  for(let i=0;i<bill.length;i+=5){
   await report('構件 · Parts',28+Math.floor(32*i/bill.length))
   start('03    /    構件圖錄     PARTS','代表構件   /   Representative sizes')
   y=210
   for(const row of bill.slice(i,i+5)){
    const v=row.variants.values().next().value
    const e=qingEvidence(settings,row.id,v.mesh.parent.userData.collection)
    c.drawImage(partPlate(v),margin,y,346,222)
    text(v.code+'    '+row.title,446,y+42,24,true)
    text(dimensionsText(v)+' 尺',446,y+82,21)
    link(e.level+'   /   '+e.name,e.url,446,y+121,690)
    paragraph(e.rule,y+161,19,690,446)
    y+=280;line(margin,y-10,right,y-10)
   }
   await finish()
  }
  for(const [i,step] of steps.entries()){
   await report('搭建 · Assembly',60+Math.floor(38*i/steps.length))
   start('04    /    搭建步驟     ASSEMBLY',(i+1)+'    /    '+step.title)
   setStepVisibility(model,steps,step,i)
   picture(step,208,887)
   y=paragraph('深色線為本步構件 · Dark lines identify this stage.',1144,22)
   for(const line of stepNote(step))y=paragraph(line,y+12,22)
   y=paragraph(step.parts.map(p=>byId.get(p.id).code+' '+p.id+' × '+p.samples.length).join('     /     '),y+24,21)
   await finish()
  }
  await report('完成 · Ready',100)
  return pdf.output('blob')
 }
 try{
  if(settings.model==='qing')return await qingManual()
  await report('封面 · Cover',2)
  start('01    /    使用說明     INTRODUCTION','樓閣搭建手冊   /   Pavilion assembly manual')
  picture(null,190,790)
  text('圖 '+(++figure)+'   /   FIG. '+figure+'     完成圖 · Assembled pavilion',margin,1010,21,true)
  line(margin,1040,right,1040)
  let y=paragraph('北宋李誡《營造法式》以材分規範木構件。本工具把構件組成可調整的樓閣，供觀察與比較。',1090,26)
  y=paragraph('Li Jie’s Song dynasty treatise Yingzao Fashi describes a modular system of timber construction. Pavilion Studio lets you vary the plan, columns, bracket sets and roof, then explore how the parts fit together.',y+8,25)
  y=paragraph('在工坊匯入參數檔，拖曳旋轉，滾動縮放。用左右鍵逐步搭建，點選構件卡查看圖錄。',y+18)
  y=paragraph('Import a saved JSON file or edit the parameters. Drag to orbit and scroll to zoom. Open Building sequence and use the arrow keys. Select a part card for its Atlas entry.',y+7)
  text(bill.length+' 類 families    /    '+count+' 規格 sizes    /    '+steps.length+' 步 steps',margin,1485,26,true)
  link(site,site,margin,1545)
  link(repo,repo,margin,1595)
  await finish()
  start('01    /    參數     PARAMETERS','本案設定   /   Design settings')
  const labels={sectionView:'剖面',finish:'裝飾',tone:'木色',postJoint:'柱腳',landscape:'景觀',treeSeed:'樹種種子',shape:'平面',roof:'屋頂',walls:'牆面',windowSeed:'窗戶種子',opening:'門扇開度',floors:'層數',viewMode:'投影',porch:'外廊',galleryDepth:'廊深',stairs:'胡梯',balcony:'平臺',setback:'退進',profile:'屋面曲線',width:'面闊',depth:'進深',nx:'面闊間數',nz:'進深間數',splits:'每邊間數',layout:'柱網',height:'柱高',grade:'材等',tiers:'簷數',pitch:'坡度',jumps:'出跳',arm:'栱昂',infill:'栱眼壁',eaves:'出簷',lift:'起翹',rails:'鉤闌'}
  const parameters=Object.entries(settings)
  parameters.forEach(([key,value],i)=>{
   const n=Math.ceil(parameters.length/2),x=margin+Math.floor(i/n)*560,v=245+(i%n)*56
   text(labels[key]+'   '+key,x,v,22,false,318)
   const unit=['width','depth','height','galleryDepth','eaves'].includes(key)?' 尺':['setback','pitch','lift'].includes(key)?'%':key==='opening'?'°':''
   text(String(value)+unit,x+328,v,22,true,194)
   line(x,v+14,x+516,v+14)
  })
  text('字母表示構件類別，數字區分尺寸。 · Letters identify families. Suffixes identify sizes.',margin,1212,22)
  link('在工坊開啟此模型   /   Open this design in Pavilion Studio',site+'#'+new URLSearchParams(settings),margin,1275)
  y=paragraph('圖示換算比例 · Illustrative scale     1 尺 chi = 10 寸 cun ≈ 30 cm ≈ 11.811″     /     ′ feet   ″ inches',1345,23)
  y=paragraph('尺寸為模型外廓，椽長沿中心線展直量取。圖示順序及部分構造為推定，僅供學習。',y+12)
  y=paragraph('Dimensions show model bounds in local X, Y and Z or the envelope of an assembly. Rafter X is the developed length, Y and Z are diameters. Each drawing is independently scaled. The sequence is interpretive and does not specify fabrication or historical site practice.',y+6)
  await finish()
  for(const row of bill){
   const data=atlasReadings[row.ref],variants=[...row.variants.values()]
   const [zh,en]=stockNotes[row.id]?.slice(1)||assemblyNotes[row.id]||notes[row.id]
   let pos=0
   while(pos<variants.length){
    const first=pos===0
    start('02    /    用料清單     BILL OF MATERIALS',row.code+'   /   '+row.title+'     × '+row.samples.length)
    link((row.id===row.ref?'構件圖錄 · Atlas':'圖錄參照 · Related study')+'   /   '+data.zh+'   '+data.en+'   ['+refs.get(row.ref)+']',site+'atlas.html#'+row.ref,margin,212)
    y=270
    if(first){
     for(const str of [zh,en])y=paragraph(str,y,24)
     y+=15
     for(const str of data.intro)y=paragraph(str,y,22)
     y+=18
     text('圖錄尺寸 · Atlas sample    '+data.dims.map(d=>+d.toFixed(3)).join(' × ')+' 寸 cun',margin,y,22,true)
     y+=36
     for(const str of data.size)y=paragraph(str,y,22)
     y+=14
     link(data.sources[0].title+'   「'+data.quote+'…」',data.sources[0].url,margin,y)
     y+=52
    }
    text(row.id==='rafter'?'展直長度及直徑 · Developed length and diameter':row.assembly?'整組外廓 · Assembly envelope':'模型尺寸 · Model dimensions',margin,y,22,true)
    text('1 尺 ≈ 30 cm      /      ′ ft   ″ in',800,y,21)
    y+=17
    const space=1620-y
    if(space<200)throw Error('Atlas note exceeds page for '+row.id)
    const number=Math.min(variants.length-pos,Math.floor(space/225)||1)
    const slot=Math.min(space/number,first?630:420)
    for(let i=0;i<number;i++){
     const v=variants[pos++]
     await tick('構件圖 · Drawing '+v.code)
     line(margin,y,right,y,2)
     const w=Math.min(535,(slot-15)*1.55),h=w*410/640
     c.drawImage(partPlate(v),margin+(540-w)/2,y+(slot-h)/2,w,h)
     const top=y+slot/2-72
     text('圖 '+(++figure)+'   /   FIG. '+figure+'     '+v.code+'     × '+v.count,630,top,25,true)
     v.size.forEach((n,j)=>{
      const vals=dimensions(n)
      const baseline=top+50+42*j
      text('XYZ'[j],630,baseline,22,true)
      vals.forEach((str,k)=>text(str,[682,843,986][k],baseline,21,false,[152,135,179][k]))
     })
     y+=slot
    }
    await finish()
   }
  }
  for(const [index,step] of steps.entries()){
   await tick('搭建 · Step '+(index+1)+' / '+steps.length)
   start('03    /    搭建步驟     ASSEMBLY',String(index+1).padStart(2,'0')+'   /   '+step.title)
   const storey=step.storey+'F'+(step.jump?'     第 '+step.jump+' 跳 · Projection '+step.jump:'')
   text(storey+'     /     深色線為本步構件 · Dark lines show new work',margin,215,22)
   setStepVisibility(model,steps,step,index)
   picture(step,240,815)
   text('圖 '+(++figure)+'   /   FIG. '+figure+'     '+(index+1)+' / '+steps.length,margin,1094,22,true)
   line(margin,1116,right,1116,2)
   const [zh,en]=placement(step)
   y=paragraph(zh,1162,26)
   y=paragraph(en,y+4,24)+22
   for(const part of step.parts){
    const row=byId.get(part.id)
    const counts=[...part.sizes].map(([key,n])=>row.variants.get(key).code+' × '+n)
    const cols=6
    for(let i=0;i<counts.length;i+=cols){
     if(y>1540){
      await finish()
      start('03    /    搭建步驟     ASSEMBLY',(index+1)+'   /   '+step.title+'   ·   續 Continued')
      y=240
     }
     if(i===0||y===240){
      line(margin,y-24,right,y-24)
      text(row.code+'      '+part.title+'    × '+part.samples.length,margin,y+8,23,true)
      y+=44
     }
     if(row.variants.size>1){
      counts.slice(i,i+cols).forEach((v,j)=>text(v,margin+182*j,y,21,false,175))
      y+=33
     }
    }
    y+=9
   }
   await finish()
  }
  await report('來源 · References',97)
  y=1800
  for(const [id,no] of refs){
   const a=atlasReadings[id]
   if(y+94+39*Math.ceil(a.sources.length/2)>1660){
    if(y!==1800)await finish()
    start('04    /    文獻     REFERENCES','圖錄與文獻   /   Sources')
    text('點選條目查閱原文及圖版 · Select an entry to open the text or illustration.',margin,213,22)
    y=275
   }
   line(margin,y-34,right,y-34)
   link('['+no+']     '+a.zh+'   /   '+a.en,site+'atlas.html#'+id,margin,y)
   a.sources.forEach((s,j)=>link(s.title,s.url,margin+(j%2)*545,y+45+39*Math.floor(j/2),525))
   y+=94+39*Math.ceil(a.sources.length/2)
  }
  await finish()
  await report('製作檔案 · Assembling PDF',99)
  const blob=pdf.output('blob')
  await report('完成 · Ready',100)
  return blob
 }finally{
  drawing.dispose()
  disposeModel(model)
 }
}

// Placement prompts describe the model sequence. Source notes stay with
// the Atlas drawings, so inferred details are not presented as quotations.
function placement(step){
 const instructions={
  廊柱:['在外圈柱下櫍上立廊柱，留出廊道。','Raise the outer posts on the perimeter pads, leaving the gallery clear.'],
  柱:['依柱網立柱，對齊柱頭。','Set the posts on the column grid and align their heads.'],
  闌額:['將闌額架在相鄰柱頭之間，額上暫留空。','Span adjacent column heads with lintels. Keep the spaces above them open.'],
  梁栿:['沿柱列安柱頭方，再將梁栿橫架於鋪作上。','Run the wall plates along the post rows and span the bracket sets with cross beams.'],
  橑檐方:['在最外跳的承托點上安橑檐方，轉角相接。','Join the eaves beams at the corners on the outermost bracket bearings.'],
  腰椽:['從下層簷方向上層柱列鋪設腰椽。','Lay the apron rafters from the lower eaves beams toward the upper post line.'],
  承座:['立短柱，架橫木，承接上層平坐。','Position the short posts and ties beneath the next platform.'],
  搭頭木:['在承座上安搭頭木，連成平坐底架。','Set the ties on the supports to form the base of the upper platform.'],
  柱腳方:['安放柱腳方，卯口朝上對準柱位。','Align the upward-facing mortises of the sills with the upper posts.'],
  普拍方:['沿平坐周邊鋪設普拍方。','Run the continuous cap around the platform perimeter.'],
  平坐鋪作:['先安櫨枓，再架平坐栱，留意角部。','Seat the base blocks and fit the platform arms, checking the corner arrangement.'],
  鋪版方:['在平坐鋪作上排放鋪版方。','Space the deck joists across the platform brackets.'],
  樓板:['將樓板鋪在鋪版方上。','Lay the deck over the joists.'],
  叉柱造:['將開叉的柱腳跨在相交的木件上。','Lower each forked foot over the intersecting timbers.'],
  纏柱造:['把上層柱腳榫對準柱腳方的卯口。','Align the post tenons with the mortises in the sills.'],
  椽架:['先排槫，再沿坡面安椽，椽尾伸出簷口。','Space the purlins and lay the rafters down the slopes, extending them to the eaves.'],
  腰簷:['在下一重簷下立短柱。','Raise the short supports for the next eaves tier.'],
  栱眼壁:['在闌額上方的栱眼處施粗泥與細泥。','Close the openings above the lintels with coarse and fine plaster coats.'],
  栱眼壁版:['將壁版嵌入相對栱頭間的槽內。','Fit the boards into grooves between opposing bracket arms.'],
  牆壁:['填築柱間牆面，留出門窗洞口。','Fill the bays between posts, leaving openings for doors and windows.'],
  欞窗:['沿窗洞安框，再裝窗欞。','Fit the frames into the openings and insert the window bars.'],
  窗牖與壁:['在檻牆上方安裝格扇。','Set the lattice screens above the low walls.'],
  門扇:['對準門軸，安裝兩扇版門。','Align the pivots and hang the paired door leaves.'],
  鉤闌:['沿平臺外緣立望柱，連接欄杆。','Set the railing posts along the platform edge and connect the rails.'],
  纏腰:['沿腰椽鋪瓦，繞合上下層之間的簷面。','Cover the apron rafters with tiles around the lower storey.'],
  屋面:['順屋坡鋪瓦，沿屋脊收口。','Align the tile courses with the roof slopes and finish the ridges.'],
  山花:['以三角山花封閉兩端，沿邊安裝飾條。','Close both gable ends with triangular panels and fit the trim.']
 }
 return instructions[step.name]||stepNote(step)
}
