// A snapshot is one OPFS file. The user-visible name is never a file path.
async function designDirectory(){
 const root=await navigator.storage.getDirectory()
 return root.getDirectoryHandle('pavilion-designs',{create:true})
}
function storageHint(){
 return navigator.storage?.getDirectory?
  '僅存於此瀏覽器及網站 · Stored in this browser for this site only (OPFS).':
  '無法使用本機儲存，請使用 JSON。 · Local storage unavailable. Use JSON or open this site over HTTPS.'
}
function previewDesign(settings){
 // Use a separate assembled model. Inspection may have hidden meshes,
 // translated layers, or temporary fade materials in the live scene.
 const model=buildDesign(settings),stage=new T.Scene()
 const original=renderer.getSize(new T.Vector2()),shadows=renderer.shadowMap.enabled
 try{
  finishDesign(model,settings)
  stage.background=new T.Color(0xf7f3e9)
  stage.add(model.root,...scene.children.filter(o=>o.isLight).map(o=>o.clone()))
  const view=new T.OrthographicCamera(-1,1,1,-1,.1,800)
  view.position.set(.72,.42,1).setLength(400)
  view.lookAt(0,0,0);view.updateMatrixWorld()
  // Fit the projected instances so tall towers and wide roofs both fit.
  const bounds=new T.Box3(),matrix=new T.Matrix4()
  for(const layer of model.levels)for(const mesh of layer.children){
   if(!mesh.isInstancedMesh){
    // A rectangular box overestimates the tips of a polygonal roof.
    const position=mesh.geometry.attributes.position,p=V()
    for(let i=0;i<position.count;i++)bounds.expandByPoint(p.fromBufferAttribute(position,i).applyMatrix4(view.matrixWorldInverse))
    continue
   }
   if(!mesh.geometry.boundingBox)mesh.geometry.computeBoundingBox()
   for(let i=0;i<mesh.count;i++){
    mesh.getMatrixAt(i,matrix)
    matrix.premultiply(view.matrixWorldInverse)
    bounds.union(mesh.geometry.boundingBox.clone().applyMatrix4(matrix))
   }
  }
  const center=bounds.getCenter(V()),size=bounds.getSize(V())
  const half=Math.max(size.x,size.y)*.55
  view.left=center.x-half;view.right=center.x+half
  view.bottom=center.y-half;view.top=center.y+half
  view.updateProjectionMatrix()
  const side=512/renderer.getPixelRatio()
  renderer.shadowMap.enabled=false
  renderer.setSize(side,side,false)
  if(settings.finish==="technical"){
   model.drawing=sectionDrawing(model,true)
   model.drawing.renderStep(renderer,stage,view)
  }else renderer.render(stage,view)
  const thumb=document.createElement('canvas')
  thumb.width=thumb.height=256
  thumb.getContext('2d').drawImage(renderer.domElement,0,0,256,256)
  return thumb.toDataURL('image/png')
 }finally{
  renderer.shadowMap.enabled=shadows
  renderer.setSize(original.x,original.y,false)
  disposeModel(model)
  if(building.parts)finishDesign(building,cfg)
  dirty=true
 }
}

function prepareSave(){
 const form=$('#saveDesign'),name=$('#designName'),button=$('#saveLocal'),status=$('#saveStatus')
 const settings={...cfg}
 name.value=$('h1').textContent+' · '+settings.floors+'F'
 if(inventoryOpen||study)name.value='樓閣 · Pavilion '+settings.floors+'F'
 if(building.parts)name.value=traditions[cfg.model].name
 if(!navigator.storage?.getDirectory){form.hidden=true;return}
 try{
  const thumbnail=previewDesign(settings)
  $('#savePreview').src=thumbnail
  name.onfocus=()=>name.select()
  form.onsubmit=async e=>{
   e.preventDefault()
   if(button.disabled)return
   button.disabled=true
   status.textContent='儲存中 · Saving…'
   try{
    const dir=await designDirectory()
    const created=Date.now(),id=crypto.randomUUID()+'.json'
    const file=await dir.getFileHandle(id,{create:true})
    let stream
    try{
     stream=await file.createWritable()
     await stream.write(JSON.stringify({name:name.value.trim()||name.defaultValue,created,settings,thumbnail}))
     await stream.close()
    }catch(error){
     await stream?.abort().catch(()=>{})
     await dir.removeEntry(id).catch(()=>{})
     throw error
    }
    status.textContent='已儲存 · Saved in this browser.'
    name.disabled=true
   }catch{
    button.disabled=false
    status.textContent='無法儲存，請下載 JSON。 · Save failed. Download JSON to keep this design.'
   }
  }
 }catch(error){
  console.error(error)
  button.disabled=true
  status.textContent='預覽失敗 · Preview unavailable. Use JSON.'
 }
}

async function loadDesigns(){
 show('載入樓閣 · Load design',`
  <button id="importJSON">匯入參數 · Import JSON</button>
  <small>${storageHint()}</small>
  <p id="loadStatus" role="status"></p>
  <div id="savedDesigns"></div>`)
 $('#importJSON').onclick=()=>$('#designFile').click()
 const cards=$('#savedDesigns'),status=$('#loadStatus')
 if(!navigator.storage?.getDirectory)return
 status.textContent='讀取中 · Loading…'
 try{
  const dir=await designDirectory(),saved=[]
  let unreadable=0
  for await(const handle of dir.values()){
   if(!cards.isConnected)return
   if(handle.kind!=='file'||!handle.name.endsWith('.json'))continue
   try{
    const data=JSON.parse(await (await handle.getFile()).text())
    if(typeof data.name!=='string'||!Number.isFinite(data.created)||!data.thumbnail?.startsWith('data:image/png;base64,'))throw Error()
    if(data.settings?.model&&!modelEnabled(data.settings.model))continue
    saved.push({...data,settings:validateDesign(data.settings)})
   }catch{unreadable++}
  }
  status.textContent=unreadable?'部分存檔無法讀取 · Some saves could not be read.':
   saved.length?'已存設計 · Saved designs ('+saved.length+')':'尚無存檔 · Save a design to see it here.'
  for(const item of saved.sort((a,b)=>b.created-a.created)){
   const card=document.createElement('button')
   card.className='saved-card'
   const img=new Image(256,256)
   img.alt='';img.loading='lazy';img.src=item.thumbnail
   const title=document.createElement('b'),date=document.createElement('small')
   title.textContent=item.name
   date.textContent=new Date(item.created).toLocaleString(undefined,{dateStyle:'short',timeStyle:'short'})
   card.append(img,title,date)
   card.onclick=()=>applyDesign(item.settings)
   cards.append(card)
  }
 }catch{
  status.textContent='無法讀取本機存檔 · Browser storage unavailable. Import JSON instead.'
 }
}
