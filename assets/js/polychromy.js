// Each material uses three panels, one per pair of opposite local faces.
// Project before instancing so GLB export and the browser use identical UVs.
// Pack distinct face designs once per building. Identical faces share pixels
// even when the underlying meshes and instance transforms differ.
function paintAtlas(model,c){
 const faces=new Map(),song=c.model==='song'
 for(const pattern of model.patterns.values()){
  const {geo,scale,kind}=pattern
  if(!geo.boundingBox)geo.computeBoundingBox()
  const dims=geo.boundingBox.getSize(V()).multiply(scale).toArray()
  const style=paintScheme(c,kind)
  pattern.axes=[[2,1],[0,2],[0,1]]
  pattern.panels=pattern.axes.map(pair=>{
   if(dims[pair[1]]>dims[pair[0]])pair.reverse()
   const [width,height]=pair.map(k=>dims[k])
   const key=[style.ground,(width/height).toFixed(5),((style.border??0)/height).toFixed(5)].join('/')
   if(!faces.has(key))faces.set(key,{width,height,style})
   return faces.get(key)
  })
 }
 if(!faces.size)return
 const canvas=document.createElement('canvas'),pad=8
 const limit=Math.min(matchMedia("(max-width: 760px)").matches?2048:4096,renderer.capabilities.maxTextureSize)
 const panels=[...faces.values()].sort((a,b)=>b.width/b.height-a.width/a.height)
 // Choose the highest density that fits one atlas. Reserve gutters for mipmaps.
 for(let density=256;;density=Math.floor(density*.85)){
  let x=0,y=0
  for(const panel of panels){
   const w=Math.min(limit-2*pad,Math.ceil(density*panel.width/panel.height))
   if(x+w+2*pad>limit){x=0;y+=density+2*pad}
   Object.assign(panel,{x:x+pad,y:y+pad,w,h:density})
   x+=w+2*pad
  }
  if(y+density+2*pad<=limit){
   canvas.width=limit;canvas.height=T.MathUtils.ceilPowerOfTwo(y+density+2*pad)
   break
  }
  if(density<8)return
 }
 const ctx=canvas.getContext('2d')
 for(const panel of panels)drawPaintPanel(ctx,song,panel,pad)
 const map=new T.CanvasTexture(canvas)
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=Math.min(16,renderer.capabilities.getMaxAnisotropy())
 model.paintMaterial=new T.MeshStandardMaterial({map,side:T.DoubleSide,roughness:.72})
 for(const pattern of model.patterns.values()){
  pattern.geometry=paintedSurface(pattern,canvas)
 }
}
function drawPaintPanel(ctx,song,{width,height,style,x,y,w,h},pad){
 const ink='#112734',ivory='#ffe6a7'

 ctx.fillStyle=style.edge[0];ctx.fillRect(x-pad,y-pad,w+2*pad,h+2*pad)
 ctx.save()
 ctx.translate(x,y)
 ctx.beginPath();ctx.rect(0,0,w,h);ctx.clip()
 ctx.scale(w/width,h/height)
 const band=(color,d)=>{
  ctx.fillStyle=color
  ctx.fillRect(d,d,width-2*d,height-2*d)
 }
 const edge=style.border??height*.085
 const shades=style.edge
 shades.forEach((color,i)=>band(color,i*edge/3))
 const margin=edge+(style.clear??height*.032)
 if(margin*2>=height){ctx.restore();return}
 band(song?'#f6dcab':ink,edge)
 band(style.ground,margin)
 const inner=height-2*margin,span=width-2*margin
 const repeats=Math.max(1,Math.round(span/inner/(song?1.65:3.4)))
 ctx.translate(margin,height/2)
 ctx.scale(inner,inner)
 const step=span/inner/repeats
 for(let i=0;i<repeats;i++){
  ctx.save()
  ctx.translate((i+.5)*step,0)
  ctx.scale(Math.min(1,step/(song?1.45:3)),1)
  ctx.lineCap='round'
  // Mirrored leaf sprays. The texts do not specify these vector paths.
  for(const sign of [-1,1]){
   ctx.save();ctx.scale(sign,1)
   ctx.strokeStyle=song?ivory:style.heart;ctx.lineWidth=.034
   ctx.beginPath();ctx.moveTo(.25,0)
   if(song)ctx.bezierCurveTo(.48,-.32,.72,-.24,.7,.08)
   else{
    ctx.bezierCurveTo(.62,-.45,1.12,-.38,1.37,0)
    ctx.bezierCurveTo(1.12,.38,.62,.45,.25,0)
   }
   ctx.stroke()
   ctx.fillStyle=style.petals[1]
   ctx.beginPath();ctx.ellipse(song?.55:.84,.12,song?.15:.33,.085,-.44,0,Math.PI*2);ctx.fill()
   if(!song){
    ctx.strokeStyle=style.petals[0];ctx.lineWidth=.05
    ctx.beginPath();ctx.arc(.94,-.04,.15,-.7,4.7);ctx.stroke()
   }
   ctx.restore()
  }
  if(song){
   for(let j=0;j<8;j++){
    ctx.rotate(Math.PI/4)
    ctx.beginPath();ctx.ellipse(0,.225,.082,.184,0,0,Math.PI*2)
    ctx.fillStyle=style.petals[(i+j)%style.petals.length];ctx.fill()
    ctx.strokeStyle=ivory;ctx.lineWidth=.014;ctx.stroke()
   }
  }
  for(const [x,y] of song?[[0,0]]:[[-.15,.09],[.15,.09],[0,-.16]]){
   ctx.fillStyle=style.heart;ctx.strokeStyle=song?ivory:style.petals[0];ctx.lineWidth=.034
   ctx.beginPath();ctx.arc(x,y,.125,0,2*Math.PI);ctx.fill();ctx.stroke()
  }
  ctx.restore()
 }
 ctx.restore()
}
function paintedSurface({geo,axes,panels},canvas){
 const g=geo.index?geo.toNonIndexed():geo.clone()
 g.computeBoundingBox()
 const size=g.boundingBox.getSize(V())
 const pos=g.attributes.position,uv=new Float32Array(pos.count*2)
 const p=V(),q=V(),r=V(),normal=V()
 for(let i=0;i<pos.count;i+=3){
  T.Triangle.getNormal(p.fromBufferAttribute(pos,i),q.fromBufferAttribute(pos,i+1),r.fromBufferAttribute(pos,i+2),normal)
  const a=normal.toArray().map(Math.abs),lane=a.indexOf(Math.max(...a))
  const [x,y]=axes[lane]
  const panel=panels[lane]
  for(let j=i;j<i+3;j++){
   p.fromBufferAttribute(pos,j).sub(g.boundingBox.min).divide(size)
   uv[j*2]=(panel.x+panel.w*p.getComponent(x))/canvas.width
   uv[j*2+1]=1-(panel.y+panel.h*(1-p.getComponent(y)))/canvas.height
  }
 }
 g.setAttribute('uv',new T.BufferAttribute(uv,2))
 return g
}
function clearPaint(model){
 for(const [node,original] of model.surfaces||[])Object.assign(node,original)
 for(const {geometry} of model.patterns?.values()||[])geometry?.dispose()
 if(model.paintMaterial){
  model.paintMaterial.map.dispose();model.paintMaterial.dispose();model.paintMaterial=null
 }
 model.surfaces=new Map();model.patterns=new Map()
}
function paintBuilding(model,c){
 if(c.finish!=='painted'||c.paintRule===3)return
 const matrix=new T.Matrix4(),scale=V()
 for(const layer of model.levels)for(const mesh of layer.children){
  const kind=paintKind(mesh,c)
  if(c.model==='qing'&&c.paintRule===1&&mesh.name==='彩畫'&&mesh.material===materials.gold){
   model.surfaces.set(mesh,{material:mesh.material})
   mesh.material=materials.deep
  }
  if(!kind||!mesh.isInstancedMesh)continue
  mesh.getMatrixAt(0,matrix)
  scale.setFromMatrixScale(matrix)
  const key=[mesh.geometry.id,kind,...scale.toArray().map(v=>v.toFixed(5))].join('/')
  if(!model.patterns.has(key))model.patterns.set(key,{geo:mesh.geometry,scale:scale.clone(),kind,meshes:[]})
  model.patterns.get(key).meshes.push(mesh)
  model.surfaces.set(mesh,{geometry:mesh.geometry,material:mesh.material})
 }
 paintAtlas(model,c)
 if(model.paintMaterial)for(const {meshes,geometry} of model.patterns.values())for(const mesh of meshes){
  mesh.geometry=geometry;mesh.material=model.paintMaterial
 }
}

const evidenceColours={['Documented']:'#147765',['Derived']:'#276ba2',['Reconstructed']:'#ce7d26',['Illustrative']:'#974c8b',['Unreviewed']:'#898987'}
const evidenceMaterials=new Map()
function evidenceLevel(mesh,c){
 if(c.model==='qing')return qingEvidence(c,mesh.name,mesh.parent.userData.collection).level
 const id=mesh.userData.part
 if(songBlocks.includes(id)||['hua','nidao','ling'].includes(id))return 'Derived'
 if(['beam','lan','platform-hua','hall-post','rafter','purlin','seat'].includes(id)||/^(xia|pizhu)-/.test(id))return 'Reconstructed'
 if(/屋面|山花|臺基/.test(mesh.parent.name))return 'Illustrative'
 return 'Unreviewed'
}
function showEvidence(model,c){
 for(const [mesh,original] of model.evidence||[])mesh.material=original
 model.evidence=null
 const legend=$('#evidenceLegend'),toggle=$('#evidenceView')
 toggle.disabled=c.finish==='technical'
 legend.hidden=!toggle.checked||toggle.disabled
 model.evidence=new Map()
 if(legend.hidden)return
 const counts={}
 for(const layer of model.levels)for(const mesh of layer.children){
  const level=evidenceLevel(mesh,c)
  counts[level]=(counts[level]||0)+(mesh.isInstancedMesh?mesh.count:1)
  model.evidence.set(mesh,mesh.material)
  if(!evidenceMaterials.has(level))evidenceMaterials.set(level,new T.MeshBasicMaterial({color:new T.Color(evidenceColours[level]),side:T.DoubleSide}))
  mesh.material=evidenceMaterials.get(level)
 }
 legend.innerHTML=Object.entries(evidenceColours).filter(([k])=>counts[k]).map(([k,v])=>'<span><i style="background:'+v+'"></i>'+k+' · '+counts[k]+'</span>').join('')+
 '<small>All layers · Mesh instances by evidence for dimensions or form. Joints and paint are assessed separately.</small>'
}
// Crop one centred motif from the same drawing used for beam faces.
const paintSamples=new Map()
function paintSample(song,style){
 if(!paintSamples.has(style)){
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=104
  const width=song?1.5:2.2
  drawPaintPanel(canvas.getContext('2d'),song,{width,height:1,style,x:52*(1-width),y:0,w:104*width,h:104},0)
  paintSamples.set(style,'url('+canvas.toDataURL()+') center / cover')
 }
 return paintSamples.get(style)
}
function paintChoices(menu,song){
 const tradition=song?'song':'qing'
 if(menu.dataset.model===tradition)return
 menu.dataset.model=tradition
 menu.replaceChildren()
 const choices=song?songGrounds:qingGrounds
 for(const [i,style] of choices.entries())add(i,style.name,paintSample(song,style))
 add(3,'原配色 · Original')
 function add(value,name,sample){
  const button=document.createElement('button'),en=document.createElement('span')
  const [label,english]=name.split(' · ')
  button.type='button'
  button.dataset.choice=value
  if(sample)button.style.setProperty('--sample',sample)
  en.textContent=english
  button.append(label+' ',en)
  menu.append(button)
 }
}
function paintControls(model,c){
 const song=c.model==='song',menu=$('#paintRule'),detail=$('#paintDetail')
 $('#paintPanel').hidden=c.finish!=='painted'
 paintChoices(menu,song)
 const oil=qingOil(c)
 const n=+songBorder(c.grade,'arm').border.toFixed(4)
 const description=c.paintRule===3?'Original illustrative colours.':song?
  '五彩遍裝 · Borders in chi<br>Beams '+(2*n)+' · Brackets '+n+' · Clear band ⅔ of each border.':
  (c.paintRule===0?'Blue and green with gold accents.':'Blue and green with ink outlines.')+
  (oil!==null?' 單昂 · '+oil+' qian of gilding oil per set at '+c.doukou+' cun.':'')
 detail.innerHTML=description+(c.paintRule===3?'':'<br>Motifs and screen colours are interpretations.')
 const source=$('#paintSource')
 source.hidden=c.paintRule===3
 source.href=song?'https://zh.wikisource.org/zh-hant/營造法式/第十四卷':qingSource(c.brackets&&!c.frameRule?'paint':'courtPaint').url
 showEvidence(model,c)
}
