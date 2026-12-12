// One player for the lifetime of the studio. Tree shuffles and redraws
// should never restart a loop or create overlapping audio.
function createAmbience(){
 const tracks=[
  'soothing_ambient_bac_#1-1797089042908.mp3',
  'soothing_ambient_bac_#2-1797089106385.mp3',
  'soothing_ambient_bac_#3-1797089106388.mp3',
  'soothing_ambient_bac_#4-1797089106390.mp3'
 ]
 const player=new Audio(),volume=$('#soundVolume'),toggle=$('#soundToggle')
 player.loop=true
 let active=false,muted=false,retry=false,last='',request=0,offline
 try{
  last=sessionStorage.getItem('pavilion.track')
  muted=localStorage.getItem('pavilion.muted')==='true'
  volume.value=localStorage.getItem('pavilion.volume')||30
 }catch{} // Storage can be disabled, especially in local file previews.
 function updateVolume(){
  player.volume=volume.valueAsNumber/100
  $('#soundLevel').value=volume.value+'%'
  progress(volume)
  try{localStorage.setItem('pavilion.volume',volume.value)}catch{}
 }
 function updateButton(){
  retry=false
  toggle.textContent=muted?'開聲 · Unmute':'靜音 · Mute'
  $('#soundStatus').textContent=''
 }
 function play(change){
  const id=++request
  updateButton()
  if(!active||muted){player.pause();return}
  if(change||!player.src){
   const pool=tracks.filter(name=>name!==last)
   last=pool[Math.floor(Math.random()*pool.length)]
   try{sessionStorage.setItem('pavilion.track',last)}catch{}
   offline??=JSON.parse($('#ambient-data')?.textContent||'{}')
   player.src=offline[last]||'assets/sounds/'+encodeURIComponent(last)
  }
  player.play().catch(error=>{
   if(id!==request)return
   retry=true
   toggle.textContent='播放 · Play'
   $('#soundStatus').textContent=error.name==='NotAllowedError'?
    '點按播放環境音 · Tap Play for forest sounds':'無法播放，請重試 · Audio unavailable. Try again.'
  })
 }
 toggle.onclick=()=>{
  if(retry)return play(!!player.error)
  muted=!muted
  try{localStorage.setItem('pavilion.muted',muted)}catch{}
  play(!muted)
 }
 volume.oninput=updateVolume
 updateVolume()
 return visible=>{
  if(active===visible)return
  active=visible
  $('#ambience').hidden=!active
  play(false)
 }
}
