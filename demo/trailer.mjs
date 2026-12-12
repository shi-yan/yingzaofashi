// Capture the offline apps one animation frame at a time. No recorder code ships to visitors.
import {captions,overlay,projectURL,subtitles} from './titles.mjs'
import {chromium} from 'playwright-core'
import {copyFileSync, existsSync, mkdirSync, mkdtempSync, writeFileSync, readFileSync, rmSync, linkSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {tmpdir} from 'node:os'
import {resolve, join} from 'node:path'
import {fileURLToPath, pathToFileURL} from 'node:url'
import {parseArgs} from 'node:util'

const root=fileURLToPath(new URL('../',import.meta.url))
const {values:opt}=parseArgs({options:{
 'output-fps':{type:'string'},out:{type:'string',default:join(root,'demo/generated')},fps:{type:'string',default:'24'},
 width:{type:'string',default:'1920'},only:{type:'string',default:'all'},
 resume:{type:'boolean'},software:{type:'boolean'},chrome:{type:'string'}
}})
const width=Number(opt.width),height=width*9/16,fps=Number(opt.fps)
if(!Number.isInteger(fps)||fps<1||fps>60||width<960||width%32||!Number.isInteger(width))throw Error('Use 1–60 fps and a width divisible by 32, at least 960.')
const outputFps=Number(opt['output-fps']??fps)
if(!Number.isInteger(outputFps)||outputFps<1||outputFps>120)throw Error('Use 1–120 output fps.')
const speed={model:3,sequence:3,atlas:2,export:9,pages:2}
const assemblyPage=84,fadeSeconds=1
const groups=['model','studio','sequence','atlas','export','pages']
if(!['all','join',...groups].includes(opt.only))throw Error('Unknown group '+opt.only)
const ending={model:'11-reset',studio:'20-close-materials',sequence:'21-sequence',
 atlas:'22-atlas',export:'23-export',pages:'24-manual'}
const wants=g=>opt.only==='all'||opt.only===g
const out=resolve(opt.out),pdf=join(out,'manual.pdf')
mkdirSync(out,{recursive:true})
const temp=mkdtempSync(join(tmpdir(),'pavilion-'))
const file=name=>pathToFileURL(resolve(root,name)).href
const encode=(...args)=>execFileSync('ffmpeg',['-loglevel','error','-y',...args],{stdio:'inherit',cwd:temp})
const seconds=frame=>+(frame/outputFps).toFixed(6)
const smooth=t=>t*t*(3-2*t)
let saved=[],replay=false
let page,cdp,browser,frames,marks,folder,last,group,clips
const errors=[]
async function open(url){
 page=await browser.newPage({viewport:{width,height},acceptDownloads:true})
 page.on('pageerror',e=>errors.push(e))
 cdp=await page.context().newCDPSession(page)
 await page.addInitScript(()=>{
  const native=requestAnimationFrame.bind(window)
  window.requestAnimationFrame=fn=>fn.name==='animate'?0:native(fn)
 })
 await page.goto(url,{timeout:90000})
 await page.addStyleTag({content:`
 *{transition:none!important;scroll-behavior:auto!important;scrollbar-width:none!important}
 body[data-demo=clean] section>:not(#canvas){display:none!important}
 .demo-click{outline:3px solid #ba4826!important;outline-offset:-3px}
 `})
 await page.evaluate(()=>document.fonts.ready.then(()=>true))
}
async function capture(){
 if(errors.length)throw errors[0]
 if(replay)return
 let data
 for(let attempt=0;attempt<4;attempt++){
  try{
   data=(await cdp.send('Page.captureScreenshot',{format:'jpeg',quality:95,optimizeForSpeed:true})).data
   break
  }catch(e){
   if(attempt===3||!e.message.includes('Unable to capture screenshot'))throw e
   await page.waitForTimeout(250)
  }
 }
 last=join(folder,(frames++)+'.jpg')
 writeFileSync(last,Buffer.from(data,'base64'))
}
function hold(duration){
 if(replay)return
 for(let i=0;i<Math.round(duration*fps);i++)linkSync(last,join(folder,(frames++)+'.jpg'))
}
function cue(name){marks.push({name,frame:frames})}
async function motion(duration,draw){
 const n=Math.max(1,Math.round(fps*duration))
 if(replay)return draw(1)
 for(let i=1;i<=n;i++){await draw(i/n);await capture()}
}
// Find one safe crop for the entire rotation of this design. The warm paper
// and grid are lighter than the roof, foliage, posts and platform. Measure
// before adding the seal so the logo stays fixed across all changes of scale.
function modelFilter(input){
 const luma=execFileSync('ffmpeg',['-loglevel','error',...input,'-vf','scale=320:180,format=gray',
  '-f','rawvideo','pipe:1'],{maxBuffer:32*1024*1024})
 let left=320,right=0,top=180,bottom=0
 for(let i=0;i<luma.length;i++){
  if(luma[i]>=200)continue
  const x=i%320,y=Math.floor(i/320)%180
  left=Math.min(left,x);right=Math.max(right,x+1)
  top=Math.min(top,y);bottom=Math.max(bottom,y+1)
 }
 if(bottom<=top)throw Error('Empty turntable shot')
 const scale=Math.min(1,Math.max((bottom-top)/180/.915,(right-left)/320/.88))
 const h=2*Math.ceil(height*scale/2),w=2*Math.ceil(width*scale/2)
 const y=Math.max(0,Math.min(height-h,2*Math.round(((top+bottom)*height/360-h/2)/2)))
 const size=2*Math.round(height/22),margin=2*Math.round(height/48)
 return ['-i',join(root,'assets/img/favicon.png'),'-filter_complex',
  `[0:v]crop=${w}:${h}:(iw-ow)/2:${y},scale=${width}:${height}:flags=lanczos[shot];`+
  `[1:v]scale=${size}:${size}:flags=lanczos[seal];[shot][seal]overlay=${margin}:${margin}`]
}
async function clip(name,record){
 console.log(new Date().toISOString(),name)
 frames=0;marks=[]
 // Replay just the final pose of completed studio clips to reconstruct UI state.
 const previous=saved[clips.length]
 if(previous?.file===name+'.webm'){
  replay=true
  await record()
  replay=false
  clips.push(previous)
  return
 }
 const cutaway=name.endsWith('-section')
 folder=cutaway?join(out,'.frames',name+'-'+width+'-'+fps):join(temp,name)
 mkdirSync(folder,{recursive:true})
 await record()
 const input=['-framerate',String(fps),'-i',join(folder,'%d.jpg')]
 const filter=group==='model'?modelFilter(input):[]
 encode(...input,...filter,'-an','-c:v','libvpx-vp9','-deadline','realtime','-cpu-used','5','-threads','4','-row-mt','1','-crf','21','-b:v','0','-pix_fmt','yuv420p',join(out,name+'.webm'))
 rmSync(folder,{recursive:true})
 clips.push({file:name+'.webm',frames,marks})
 writeFileSync(join(out,group+'.json'),JSON.stringify({width,height,fps,clips},null,2))
}
async function studio(mode){
 await open(file('Pavilion.html'))
 if(opt.software)await page.evaluate(()=>{sun.shadow.mapSize.set(1024,1024);sun.shadow.map?.dispose();sun.shadow.map=null;renderer.shadowMap.needsUpdate=true})
 await layout(mode)
}
async function layout(mode){
 await page.evaluate(mode=>{
  document.body.dataset.demo=mode
  $('section').classList.toggle('full',mode!=='full')
  resize();fit()
 },mode)
 await page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done(true)))))
}
async function draw({angle=0,gap,t=1,scroll}={}){
 await page.evaluate(({angle,gap,t,scroll})=>{
  if(scroll!=null){const s=$('#settings');s.scrollTop=(s.scrollHeight-s.clientHeight)*scroll}
  if(gap!=null){$('#gap').value=gap;$('#gap').dispatchEvent(new Event('input'))}
  if(angle)camera.position.sub(orbit.target).applyAxisAngle(V(0,1,0),angle).add(orbit.target)
  if(flight)flight.start=0
  if(scroll==null||angle||gap!=null||flight)dirty=true
  animate(t*1500)
  // On software WebGL the multi-pass cutaway can exceed the screenshot
  // compositor's timeout. Wait for the final draw to finish first.
  if(cfg.sectionView){
   const gl=renderer.getContext()
   gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4))
   if(gl.isContextLost())throw Error('WebGL context lost during cutaway')
  }
 },{angle,gap,t,scroll})
}
async function configure(patch){
 await page.evaluate(patch=>{
  Object.assign(cfg,patch);fields();rebuild();fit()
 },patch)
}
async function model(){
 await studio('clean')
 await configure({landscape:true})
 await page.waitForFunction(()=>garden?.visible,null,{polling:100})
 await page.evaluate(()=>fit())
 let azimuth=0
 for(const [name,patch,duration=1.6] of [
  ['01-landscape',{},3.5],['02-pavilion',{landscape:false},2.4],
  ['03a-light',{finish:'plain'},2],['03b-dark',{tone:'dark'},2],
  ['04a-octagon',{shape:'8'}],['04b-hexagon',{shape:'6'}],
  ['05a-one-floor',{floors:1}],['05b-three-floors',{floors:3}],
  ['06-wrapped',{postJoint:'wrapped'}],['07-balcony',{balcony:true}],
  ['08-colonnade',{porch:'all'}],['09a-one-jump',{jumps:1}],['09b-three-jumps',{jumps:3}],
  ['10a-two-tiers',{tiers:2}],['10b-three-tiers',{tiers:3},2.5]
 ]){
  await clip(name,async()=>{
   if(replay)await page.evaluate(patch=>Object.assign(cfg,patch),patch)
   else await configure(patch)
   await motion(duration,async()=>{
    azimuth+=.24/fps*(replay?Math.round(duration*fps):1)
    if(!replay)await draw({angle:frames ? .24/fps : azimuth})
   })
  })
 }
 // Keep the previous azimuth through the cut, then make a full revolution.
 for(const reset of [false,true]){
  await clip(reset?'10d-default-section':'10c-tower-section',async()=>{
   if(reset){
    await page.evaluate(()=>$('#restore').click())
    azimuth=0
   }
   await configure({finish:'plain',tone:'dark',sectionView:true})
   let previous=0
   if(replay)return
   for(let i=1;i<=10*fps;i++){
    if(opt.resume&&existsSync(join(folder,(i-1)+'.jpg'))){frames++;continue}
    const angle=azimuth+i/(10*fps)*2*Math.PI
    await draw({angle:angle-previous})
    await capture()
    previous=angle
   }
  })
 }
 await clip('11-reset',async()=>{
  await configure({sectionView:false})
  await draw();await capture();hold(1)
 })
}
async function click(selector,text){
 await page.evaluate(({selector,text})=>{
  const el=[...document.querySelectorAll(selector)].find(b=>!text||b.textContent.includes(text))
  if(!el||el.disabled)throw Error('Unavailable control '+selector+' '+(text||''))
  el.scrollIntoView({block:'nearest'})
  el.classList.add('demo-click')
 },{selector,text})
 await capture();hold(.16)
 await page.evaluate(()=>{
  const el=document.querySelector('.demo-click')
  el.classList.remove('demo-click');el.click()
 })
}
async function still(duration){
 await draw();await capture();hold(duration)
}
async function flightTo(selector,duration=1.5,pause=.6){
 await click(selector)
 await motion(duration,t=>draw({t}))
 hold(pause)
}
async function slide(open){
 await motion(1.8,t=>draw({gap:Math.round(100*smooth(open?t:1-t))}))
 hold(.6)
}
async function tour(){
 await studio('view')
 await configure({finish:'plain',tone:'dark'})
 await clip('12-explode',async()=>{
  await still(.8)
  await slide(true)
  for(const label of ['Roof 1','Corner sets','Bracket sets']){
   cue(label)
   await click('#cards button',label)
   await still(1.4)
  }
 })
 await clip('13-reassemble',async()=>{
  await click('#allLayers');await still(.5);await slide(false)
 })
 await clip('14-dougong',()=>flightTo('#study'))
 await clip('15-rotate',async()=>{
  let prev=0
  await motion(2.4,async t=>{
   const angle=-1.4*smooth(t)
   await draw({angle:angle-prev});prev=angle
  })
  hold(.5)
 })
 await clip('16-dougong-layers',async()=>{
  await slide(true);cue('Reassemble');await slide(false)
 })
 await clip('17-return',()=>flightTo('#study'))
 await clip('18-controls',async()=>{
  await layout('full');await still(1.5)
  await motion(3,t=>draw({scroll:smooth(t)}));hold(.5)
 })
 await clip('19-materials',async()=>{
  await click('#bill');await still(1)
  for(const [id,label] of [['lu','Base block'],['hua','Projecting arm'],['xia','Descending arm']]){
   cue(label)
   await flightTo('#billRows button[data-id="'+id+'"]',1.5,1.4)
  }
 })
 await clip('20-close-materials',()=>flightTo('#closeBill'))
}
async function fullStudio(){
 await studio('full')
 await configure({finish:'plain',tone:'dark'})
 await draw({scroll:1})
}
async function sequence(){
 await fullStudio()
 await clip('21-sequence',async()=>{
  await click('#sequence')
  const count=await page.evaluate(()=>steps.length)
  for(let i=0;i<count;i++){
   if(i)await page.evaluate(()=>$('#stepNext').click())
   const step=await page.evaluate(()=>({index:stepIndex,title:steps[stepIndex].title}))
   if(step.index!==i)throw Error('Skipped assembly step '+i)
   cue((i+1)+' · '+step.title)
   await motion(i===0?1.3:.5,t=>draw({t}))
   hold(i===0||i===count-1?1.25:.2)
  }
 })
}
async function atlas(){
 await open(file('Timber-Atlas.html')+'#hua')
 await clip('22-atlas',async()=>{
  for(const id of ['hua','nidao','ling']){
   const name=await page.evaluate(id=>items.find(item=>item.id===id).en,id)
   cue(name)
   await click('.part',name)
   let prev=0
   await motion(2.6,async t=>{
    const angle=smooth(t)*1.75
    await page.evaluate(delta=>{
     controls.autoRotate=false
     camera.position.sub(controls.target).applyAxisAngle(new T.Vector3(0,1,0),delta).add(controls.target)
     dirty=true;animate()
    },angle-prev)
    prev=angle
   })
   hold(.55)
  }
 })
}
async function manual(){
 await fullStudio()
 await clip('23-export',async()=>{
  await click('#save')
  await page.waitForSelector('#pdfExport:enabled')
  await page.waitForTimeout(500)
  await capture();hold(.8)
  let download
  page.once('download',d=>{download=d})
  await click('#pdfExport')
  const start=Date.now()
  let next=0
  while(!download){
   if(Date.now()-start>300000)throw Error('PDF download timed out')
   const progress=await page.evaluate(()=>{
    if($('#body').textContent.includes('Export failed'))throw Error($('#body').innerText)
    return $('#printBar')?.value??100
   })
   if(progress>=next){
    await capture();hold(.12)
    next=progress+3
   }
   await page.waitForTimeout(120)
  }
  await download.saveAs(pdf)
  await page.waitForSelector('#againPDF')
  await capture();hold(1)
 })
}
async function pages(){
 // Rasterize the actual download. Keep transit pages small for a short fast scroll.
 const html=join(temp,'pages.html')
 const pageHeight=Math.round(height*1.42),stride=pageHeight+18
 let images=''
 for(const [first,last,scale] of [[1,3,pageHeight],[4,assemblyPage-1,450],[assemblyPage,assemblyPage+3,pageHeight]]){
  execFileSync('pdftoppm',['-f',String(first),'-l',String(last),'-scale-to',String(scale),
   '-jpeg','-jpegopt','quality=95',pdf,join(temp,'sheet')])
  for(let i=first;i<=last;i++)images+='<img src="sheet-'+String(i).padStart(3,'0')+'.jpg">'
 }
 writeFileSync(html,`<!doctype html><style>
 body{margin:0;background:#eae7df;padding:9px}
 img{display:block;height:${pageHeight}px;width:${Math.round(pageHeight/Math.SQRT2)}px;margin:0 auto 18px;box-shadow:0 2px 10px #34281728}
 </style>${images}`)
 await open(file(html))
 await page.evaluate(()=>Promise.all([...document.images].map(i=>i.decode())))
 await clip('24-manual',async()=>{
  let y=0
  async function scroll(dest,duration){
   await motion(duration,t=>page.evaluate(top=>window.scrollTo(0,top),y+(dest-y)*smooth(t)))
   y=dest
  }
  await capture();hold(1)
  for(const i of [1,2,3,assemblyPage,assemblyPage+1,assemblyPage+2,assemblyPage+3]){
   if(i===assemblyPage)cue('Fast scroll')
   if(i>1)await scroll((i-1)*stride,i===assemblyPage?2.8:1.4)
   cue('Page '+i);hold(.45)
   await scroll(i*stride-height,2.3);hold(.45)
  }
  hold(1.3)
 })
}
function readGroup(g){
 const data=JSON.parse(readFileSync(join(out,g+'.json')))
 if(data.width!==width||data.fps!==fps)throw Error('Mismatched capture settings for '+g)
 for(const {file} of data.clips){
  if(!/^\d\d[a-z0-9-]+\.webm$/.test(file)||!existsSync(join(out,file)))throw Error('Invalid or missing clip '+file)
 }
 return data.clips
}
function complete(g,items){
 if(g==='model'&&!items.some(c=>c.file==='10d-default-section.webm'))return false
 if(g==='pages'&&!items[0]?.marks.some(m=>m.name==='Page '+assemblyPage))return false
 return items.at(-1)?.file===ending[g]+'.webm'
}
// Keep the raw footage intact. Each edit starts from the original WebMs.
function playbackRate(g,file){
 // Keep the establishing shot long enough to read the first line.
 if(file==='01-landscape.webm')return 1
 if(file==='18-controls.webm')return 3
 if(file==='19-materials.webm'||file==='20-close-materials.webm')return 2
 return speed[g]??1
}
function editClip(shot,cues){
 const {file,startFrame,endFrame,rate}=shot
 const frames=endFrame-startFrame
 const input=join(out,file.slice('clips/'.length)),dest=join(out,file)
 const text=overlay(cues,shot)
 const title=file==='clips/25-url.webm'
 if(!title&&!text&&rate===1&&outputFps===fps)return copyFileSync(input,dest)
 const args=title?['-f','lavfi','-i',`color=black:s=${width}x${height}:r=${outputFps}`]:['-i',input]
 // Assign timestamps by frame index to avoid WebM millisecond rounding.
 const filters=title?[]:[`settb=1/${fps*rate}`,'setpts=N','tpad=stop_mode=clone:stop_duration=2',
  `fps=${outputFps}:round=up`]
 filters.push(`trim=end_frame=${frames}`,'setsar=1')
 // Match Chrome's full-range JPEG captures across the cut to the end card.
 // A colour range change can restart the MP4 frame-rate filter mid-stream.
 if(title)filters.push('scale=in_range=tv:out_range=pc','setparams=colorspace=bt470bg')
 if(text){
  writeFileSync(join(temp,'titles.ass'),text)
  filters.push('ass=titles.ass')
 }
 if(file==='clips/24-manual.webm'){
  const fade=Math.round(fadeSeconds*outputFps)
  filters.push(`fade=t=out:s=${frames-1-fade}:n=${fade}:color=black`)
 }
 encode(...args,'-vf',filters.join(','),'-an','-c:v','libvpx-vp9','-deadline','realtime',
  '-cpu-used','5','-threads','4','-row-mt','1','-crf','17','-b:v','0','-pix_fmt','yuv420p',dest)
}
function stitch(){
 mkdirSync(join(out,'clips'),{recursive:true})
 let total=0
 const timeline=[],list=[]
 function add(file,rate,duration,marks=[]){
  // Round cumulative boundaries so short shots cannot accumulate drift.
  const startFrame=Math.round(total*outputFps)
  const frameAt=n=>Math.round((total+n/(fps*rate))*outputFps)
  const endFrame=Math.round((total+duration)*outputFps)
  if(endFrame<=startFrame)throw Error('Increase output fps to retain '+file)
  const cues=marks.map(({name,frame},i)=>({name,start:seconds(frameAt(frame)),
   end:seconds(i+1<marks.length?frameAt(marks[i+1].frame):endFrame)}))
  timeline.push({file:'clips/'+file,rate,startFrame,endFrame,start:seconds(startFrame),end:seconds(endFrame),cues})
  list.push('file clips/'+file,'duration '+seconds(endFrame-startFrame))
  total+=duration
 }
 for(const g of groups){
  const recorded=readGroup(g)
  if(!complete(g,recorded))throw Error('Incomplete group '+g)
  for(const {file,frames,marks} of recorded){
   const rate=playbackRate(g,file)
   add(file,rate,file==='11-reset.webm' ? .55 : frames/(fps*rate),marks)
  }
 }
 add('25-url.webm',1,2.5)
 const titles=captions(timeline)
 const card=timeline.at(-1)
 const cues=[...titles,{start:card.start,end:card.end,text:projectURL}]
 for(const shot of timeline)editClip(shot,cues)
 writeFileSync(join(out,'captions.srt'),subtitles(titles))
 writeFileSync(join(out,'clips.txt'),list.join('\n')+'\n')
 encode('-f','concat','-i',join(out,'clips.txt'),'-c','copy',join(out,'trailer.webm'))
 writeFileSync(join(out,'timeline.json'),JSON.stringify({width,height,fps:outputFps,seconds:card.end,timeline,captions:titles,projectURL},null,2))
 console.log('Trailer duration',card.end,'seconds')
}
try{
 if(opt.only!=='join')browser=await chromium.launch({
  ...(opt.chrome?{executablePath:opt.chrome}:{channel:'chrome'}),
  args:opt.software?['--enable-unsafe-swiftshader','--use-angle=swiftshader']:[]
 })
 for(const g of groups)if(wants(g)){
  group=g;clips=[]
  saved=opt.resume&&existsSync(join(out,g+'.json'))?readGroup(g):[]
  if(complete(g,saved))continue
  if(g==='pages')saved=[]
  await ({model,studio:tour,sequence,atlas,export:manual,pages})[g]()
  await page.close()
 }
 if(['all','join'].includes(opt.only))stitch()
}finally{
 await browser?.close()
 rmSync(temp,{recursive:true,force:true})
}
