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
  select.add(new Option(v.code+' · '+v.size.map(n=>+n.toFixed(5)).join(' × ')+' 尺'+(v.mesh?.userData?.cut?cutLabel(v.mesh.userData.cut):'')+'   × '+v.count,key))
 }
 select.value=measuredSample.label
 select.onchange=()=>selectPart(row,false,select.value)
 pane.replaceChildren(select)
 if(row.note)detail.querySelector('a').href=atlas+studyHash(cfg,row.id,select.value)
 // Keep the values available to assistive technology and at edge-on views.
 for(const [i,n] of row.variants.get(select.value).size.entries()){
  const value=document.createElement('div')
  value.textContent='XYZ'[i]+'   '+dimensions(n).join(' · ')
  pane.append(value)
 }
}

function dimensionOverlay(){
 const svg=$('#measures')
 if(!inventoryOpen||!selectedPart||flight||!measuredSample){
  if(svg.firstChild)svg.replaceChildren()
  return
 }
 const {point,label,rotation,path}=measuredSample
 const {size,code}=selectedPart.variants.get(label)
 drawMeasurements({svg,camera,point,size,rotation,path,labels:(i,axis)=>{
  const [chi,metric,us]=dimensions(size[i])
  return [code+' · '+axis+'   '+chi,metric+' · '+us]
 }})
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
  download(blob,cfg.model==='qing'?'qing-manual.pdf':'pavilion-manual.pdf')
  $('#body').innerHTML='<p>手冊已建立 · PDF ready</p><button id="againPDF">再次下載 · Download again</button>'
  $('#againPDF').onclick=()=>download(blob,cfg.model==='qing'?'qing-manual.pdf':'pavilion-manual.pdf')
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
