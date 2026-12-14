// About must work while the 3D engine and model data are still downloading.
(()=>{
const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s)
const local=location.protocol==='file:'
$$('[data-icon]').forEach(el=>{el.insertAdjacentHTML('afterbegin',icon(el.dataset.icon));if(el.title)el.setAttribute('aria-label',el.title)})
// Link the titles after translation so each language can keep its word order.
for(const paragraph of $$('.manual-intro')){
 paragraph.innerHTML=paragraph.innerHTML.replace(/Yingzao Fashi \(營造法式\)|Yingzao Fashi|營造法式|영조법식|営造法式|Doanh tạo pháp thức/,
  '<a href="https://en.wikipedia.org/wiki/Yingzao_Fashi" target="_blank" rel="noopener">$&</a>')
}
for(const paragraph of $$('.inspiration')){
 paragraph.innerHTML=paragraph.innerHTML
  .replace(/Townscaper/,'<a href="https://www.youtube.com/watch?v=KVbfohutukw" target="_blank" rel="noopener">$&</a>')
  .replace(/Tiny Glade/,'<a href="https://www.youtube.com/watch?v=9HxPwQ4tjFc" target="_blank" rel="noopener">$&</a>')
}
const welcome=$('#welcome')
// Preserve native scrolling without forwarding wheel gestures to the page.
welcome.addEventListener('wheel',event=>event.stopPropagation(),{passive:true})
if(local)$('#welcomeAtlas').href='Timber-Atlas.html'
$('#dismiss').onclick=()=>welcome.close()
const trailer=$('#trailer'),playback=$('#playback')
function updatePlayback(){
 playback.innerHTML=icon(trailer.paused?'play':'pause')
 playback.setAttribute('aria-label',trailer.paused?'播放 · Play':'暫停 · Pause')
}
let trailerStart
function playTrailer(){
 clearTimeout(trailerStart)
 if(!trailer.src)trailer.src=trailer.dataset.src
 trailer.muted=true
 trailer.play().catch(updatePlayback)
}
trailer.onplaying=()=>{
 trailer.classList.add('playing')
 updatePlayback()
}
trailer.onpause=updatePlayback
trailer.onerror=()=>{
 clearTimeout(trailerStart)
 trailer.classList.remove('playing')
 playback.hidden=true
 $('#watchTrailer').hidden=false
}
playback.onclick=()=>trailer.paused?playTrailer():trailer.pause()
welcome.onclose=()=>{
 clearTimeout(trailerStart)
 trailer.pause()
 trailer.classList.remove('playing')
 if(trailer.src){
  trailer.removeAttribute('src')
  trailer.load()
 }
}
function openWelcome(){
 performance.mark('studio:welcome')
 welcome.querySelector('.model-notes').open=false
 welcome.showModal()
 welcome.querySelector('.story').scrollTop=0
 playback.hidden=local
 $('#watchTrailer').hidden=!local
 if(!local&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&!navigator.connection?.saveData){
  // Buffer while the visitor sees the dougong detail, even on a warm cache.
  trailer.preload='auto'
  trailer.src=trailer.dataset.src
  trailerStart=setTimeout(playTrailer,1400)
 }
}
$('#info').onclick=openWelcome
function firstVisit(){
 for(const name of ['localStorage','sessionStorage']){
  try{
   const storage=window[name],key='yingzao.welcome'
   if(storage.getItem(key))return false
   storage.setItem(key,'1')
   return true
  }catch{}
 }
 return true
}
if(!/^#[a-z0-9_-]+$/i.test(location.hash)&&firstVisit())openWelcome()
})()
