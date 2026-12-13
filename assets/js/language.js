// Explicit locale URLs always win. Only a manual selection changes the preference.
(()=>{
 const menu=document.querySelector('#language')
 if(!menu)return
 const page=location.pathname.split('/').pop()
 const storageKey='yingzao.view'
 const studio=!!document.querySelector('#camera'),atlas=!!document.querySelector('#scene')
 menu.onchange=()=>{
  const url=new URL('../'+menu.value+'/'+page,location.href)
  url.search=location.search
  url.hash=location.hash
  try{localStorage.setItem('yingzao.language',menu.value)}catch{}
  try{
   if(studio||atlas){
    const control=studio?orbit:controls
    sessionStorage.setItem(storageKey,JSON.stringify({
     url:url.href,position:camera.position.toArray(),target:control.target.toArray(),zoom:camera.zoom,
     preset:document.querySelector(studio?'#camera':'#view').selectedIndex,
     projection:document.querySelector('#projection').value,gap:document.querySelector('#gap').value,
     step:studio&&sequenceOpen?stepIndex:-1,tab:atlas?tab:0
    }))
   }
  }catch{}
  location.assign(url)
 }
 window.addEventListener('pageshow',()=>menu.value=document.documentElement.lang)
 let state
 try{
  state=JSON.parse(sessionStorage.getItem(storageKey))
  sessionStorage.removeItem(storageKey)
 }catch{}
 if(!state||state.url!==location.href||!(studio||atlas))return
 // Let the initial ResizeObserver frame the new canvas before restoring the orbit.
 requestAnimationFrame(()=>requestAnimationFrame(()=>{
  const preset=document.querySelector(studio?'#camera':'#view')
  preset.selectedIndex=state.preset
  if(studio)fit()
  else{
   const projection=document.querySelector('#projection')
   projection.value=state.projection
   projection.onchange()
   document.querySelectorAll('#tabs button')[state.tab]?.click()
  }
  document.querySelector('#gap').value=state.gap
  separate()
  if(state.step>=0){
   document.querySelector('#sequence').click()
   showStep(state.step)
   return
  }
  const control=studio?orbit:controls
  camera.position.fromArray(state.position)
  control.target.fromArray(state.target)
  camera.zoom=state.zoom
  camera.updateProjectionMatrix()
  control.update()
  dirty=true
 }))
})()
