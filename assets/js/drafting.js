// The studio and its GLB export use the same illustrative scale.
function dimensions(chi){
 const n=x=>+x.toFixed(4)
 const cm=chi*30,inches=cm/2.54,ft=Math.floor(n(inches)/12)
 return [+chi.toFixed(5)+' 尺',cm>=100?n(cm/100)+' m':n(cm)+' cm',(ft?ft+'′ ':'')+n(inches-ft*12)+'″']
}
function labelBill(rows){
 rows.forEach((row,i)=>{
  row.code=partLetter(i)
  let n=0
  for(const [key,v] of row.variants){
   v.code=row.code+(row.variants.size>1?++n:'')
   v.count=row.sizes.get(key)
  }
 })
 return rows
}
function sizeSelector(detail,row){
 if(!detail)return
 const pane=detail.querySelector('.plate')
 const select=document.createElement('select')
 select.setAttribute('aria-label','尺寸 · Size')
 for(const [key,v] of row.variants){
  select.add(new Option(v.code+' · '+v.size.map(n=>+n.toFixed(5)).join(' × ')+' 尺   × '+v.count,key))
 }
 select.value=measuredSample.label
 select.onchange=()=>selectPart(row,false,select.value)
 pane.replaceChildren(select)
 // Keep the values available to assistive technology and at edge-on views.
 for(const [i,n] of row.variants.get(select.value).size.entries()){
  const value=document.createElement('div')
  value.textContent='XYZ'[i]+'   '+dimensions(n).join(' · ')
  pane.append(value)
 }
}

// Project dimension lines from the actual local axes of the selected
// instance. Choose the outermost parallel edge as the camera orbits.
function dimensionOverlay(){
 const svg=$('#measures')
 if(!inventoryOpen||!selectedPart||flight||!measuredSample){
  if(svg.firstChild)svg.replaceChildren()
  return
 }
 const w=canvas.clientWidth,h=canvas.clientHeight
 const {point,label,rotation,path}=measuredSample
 const {size,code}=selectedPart.variants.get(label)
 const project=p=>{
  const q=p.clone().project(camera)
  return new T.Vector2((q.x+1)*w/2,(1-q.y)*h/2)
 }
 const center=project(point)
 const axes=[V(1),V(0,1),V(0,0,1)]
 if(rotation)axes.forEach(v=>v.applyQuaternion(rotation))
 const used=[],lines=[],tags=[]
 const small=w<600,boxH=small?42:48
 const at=(base,i,amount)=>base.clone().addScaledVector(axes[i],amount*size[i]/2)
 function draw(i,points,axis){
  const a=points[0],b=points.at(-1)
  const vec=b.clone().sub(a).normalize(),normal=new T.Vector2(-vec.y,vec.x)
  const mid=a.clone().lerp(b,.5)
  if(normal.dot(mid.clone().sub(center))<0)normal.negate()
  if(!normal.length())normal.set(0,1)
  const shifted=points.map(p=>p.clone().addScaledVector(normal,small?19:30))
  const l=shifted[0],r=shifted.at(-1)
  const xy=p=>p.x+','+p.y
  const tick=p=>'M'+xy(p.clone().addScaledVector(normal,-6).addScaledVector(vec,-4))+' L'+xy(p.clone().addScaledVector(normal,6).addScaledVector(vec,4))
  lines.push('<path d="M'+xy(a)+' L'+xy(l)+' L'+shifted.slice(1).map(xy).join(' ')+' L'+xy(b)+tick(l)+tick(r)+'"/>')
  const anchor=l.clone().lerp(r,.5)
  const [chi,metric,us]=dimensions(size[i])
  const boxW=Math.min(w-8,Math.max(small?122:142,(metric.length+us.length+3)*(small?6.2:7.2)))
  let x,y
  for(const shift of [0,-1,1,-2,2,-3,3]){
   x=Math.max(boxW/2+4,Math.min(w-boxW/2-4,anchor.x+normal.x*(boxW/2+8)))
   y=Math.max(small?64:103,Math.min(h-(small?82:100),anchor.y+normal.y*40+shift*(boxH+5)))
   if(!used.some(p=>Math.abs(p.x-x)<(p.width+boxW)/2+3&&Math.abs(p.y-y)<boxH+3))break
  }
  used.push({x,y,width:boxW})
  lines.push('<path d="M'+xy(anchor)+' L'+x+','+y+'"/>')
  tags.push('<g transform="translate('+x+' '+y+')"><rect x="'+(-boxW/2)+'" y="'+(-boxH/2)+'" rx="5" width="'+boxW+'" height="'+boxH+'"/><text y="-4">'+code+' · '+axis+'   '+chi+'</text><text y="13">'+metric+' · '+us+'</text></g>')
 }
 if(path){
  draw(0,path.map(project),'L')
  const tangent=path.at(-1).clone().sub(path[0]).normalize()
  const radius=tangent.cross(V(0,1,0)).normalize().multiplyScalar(size[1]/2)
  draw(1,[project(path[0].clone().sub(radius)),project(path[0].clone().add(radius))],'Ø')
 }else for(let i=0;i<3;i++){
  const candidates=[]
  for(const u of [-1,1])for(const v of [-1,1]){
   const p=at(at(point,(i+1)%3,u),(i+2)%3,v)
   const a=project(at(p,i,-1)),b=project(at(p,i,1))
   const dir=b.clone().sub(a).normalize()
   const delta=a.clone().lerp(b,.5).sub(center)
   const preference=i===1?delta.x:i===0?-delta.y:delta.y
   candidates.push({a,b,score:Math.abs(dir.cross(delta))+.18*preference})
  }
  const edge=candidates.sort((a,b)=>b.score-a.score)[0]
  draw(i,[edge.a,edge.b],'XYZ'[i])
 }
 svg.innerHTML='<g class="extensions">'+lines.join('')+'</g>'+tags.join('')
}

const manualScripts=new Map()
function manualScript(path){
 if(!manualScripts.has(path))manualScripts.set(path,new Promise((resolve,reject)=>{
  const script=document.createElement('script')
  const embedded=document.querySelector('script[data-manual="'+path+'"]')
  if(embedded)script.textContent=embedded.textContent
  else script.src='assets/js/'+path
  script.onload=resolve
  script.onerror=()=>{manualScripts.delete(path);reject(Error(path))}
  document.head.append(script)
  if(embedded)resolve()
 }))
 return manualScripts.get(path)
}
let printing=false
async function exportManual(){
 if(printing)return
 printing=true
 endFlight()
 const dialog=$('dialog'),abort=new AbortController()
 const stop=()=>abort.abort()
 dialog.addEventListener('close',stop)
 show('搭建手冊 · Building manual','<p id="printStatus" role="status">載入中 · Loading…</p><progress id="printBar" max="100" value="0"></progress><button id="cancelPDF">取消 · Cancel</button>')
 $('#cancelPDF').onclick=()=>{stop();dialog.close()}
 async function report(label,percent){
  abort.signal.throwIfAborted()
  $('#printStatus').textContent=label+' · '+percent+'%'
  $('#printBar').value=percent
  await new Promise(resolve=>setTimeout(resolve,12))
  abort.signal.throwIfAborted()
 }
 try{
  await report('載入中 · Loading',0)
  await Promise.all(['vendor/jspdf.umd.min.js','manual-data.js','manual.js'].map(manualScript))
  await report('準備圖稿 · Preparing drawings',1)
  const blob=await buildManual({...cfg},report)
  abort.signal.throwIfAborted()
  download(blob,'pavilion-manual.pdf')
  $('#body').innerHTML='<p>手冊已建立 · PDF ready</p><button id="againPDF">再次下載 · Download again</button>'
  $('#againPDF').onclick=()=>download(blob,'pavilion-manual.pdf')
 }catch(e){
  if(!abort.signal.aborted){
   console.error(e)
   $('#body').textContent='匯出失敗 · Export failed. '+e.message
  }
 }finally{
  dialog.removeEventListener('close',stop)
  printing=false
 }
}
