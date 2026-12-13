// Usage: node assets/scripts/profile-studio.mjs http://localhost:8736/ [--details] [--gpu] [--unthrottled]
// Optional playwright-core + Chrome. Stages are ms from the final document.
// totalReady includes language routing. Resource Timing covers completed
// requests on the final page only, with sizes hidden for some third parties.
// "ready" is a frame opportunity after render submission, not GPU timing.
import {chromium} from 'playwright-core'
const url=process.argv[2]
if(!url)throw Error('Provide the URL of the running Studio')
const gpu=process.argv.includes('--gpu')
const throttle=!process.argv.includes('--unthrottled')
const browser=await chromium.launch({
 executablePath:process.env.CHROME||'/usr/bin/google-chrome',
 headless:!gpu,chromiumSandbox:gpu,args:gpu?[]:['--enable-unsafe-swiftshader']
})
try{
 const page=await browser.newPage({viewport:{width:1280,height:800}})
 const session=await page.context().newCDPSession(page)
 await session.send('Network.enable')
 if(throttle)await session.send('Network.emulateNetworkConditions',{offline:false,latency:12,downloadThroughput:2500000,uploadThroughput:2500000})
 const results=[]
 const documents=[]
 session.on('Network.requestWillBeSent',({type,request,wallTime})=>{
  if(type==='Document')documents.push({url:request.url,start:wallTime*1000})
 })
 page.on('requestfailed',request=>console.warn(request.url(),request.failure()))
 page.setDefaultTimeout(60000)
 for(const run of ['cold','reload']){
  documents.length=0
  if(run==='cold')await page.goto(url,{waitUntil:'commit'})
  else await page.reload({waitUntil:'commit'})
  await page.waitForFunction(()=>performance.getEntriesByName('studio:ready').length||document.querySelector('#viewerLoading.failed'))
  const {summary,resources,origin}=await page.evaluate(run=>{
   if(document.getElementById('viewerLoading')||!document.querySelector('#canvas canvas'))throw Error('Viewer did not start')
   const nav=performance.getEntriesByType('navigation')[0]
   const marks=performance.getEntriesByType('mark').filter(e=>e.name.startsWith('studio:'))
   const stages=Object.fromEntries(marks.map(m=>[m.name.slice(7),Math.round(m.startTime)]))
   const ready=marks.find(m=>m.name==='studio:ready').startTime
   const resources=[nav,...performance.getEntriesByType('resource')].filter(e=>e.responseEnd<=ready).map(e=>({
    path:e.name.replace(location.origin,'').split('?')[0],start:Math.round(e.startTime),firstByte:Math.round(e.responseStart),
    end:Math.round(e.responseEnd),encoded:e.encodedBodySize,transfer:e.transferSize
   }))
   const transfer=resources.reduce((n,e)=>n+e.transfer,0)
   const firstContent=Math.round(performance.getEntriesByName('first-contentful-paint')[0]?.startTime)
   return {resources,origin:performance.timeOrigin,summary:{
    run,requests:resources.length,transfer,documentBytes:nav.transferSize,
    firstContent,received:Math.round(nav.responseEnd),...stages
   }}
  },run)
  const renderer=await page.evaluate(()=>{
   const gl=document.querySelector('#canvas canvas').getContext('webgl2')
   const info=gl?.getExtension('WEBGL_debug_renderer_info')
   return info&&gl.getParameter(info.UNMASKED_RENDERER_WEBGL)
  })
  console.log(run,renderer)
  if(gpu&&(!renderer||/swiftshader|llvmpipe|softpipe|software|lavapipe/i.test(renderer)))throw Error('Hardware WebGL unavailable')
  console.log(run,documents.map(d=>d.url).join(' → '))
  summary.totalReady=summary.ready+Math.max(0,Math.round(origin-documents[0].start))
  if(process.argv.includes('--details'))console.table(resources.sort((a,b)=>a.end-b.end))
  results.push(summary)
 }
 console.log(browser.version(),throttle?'20 Mbps, 12 ms latency':'unthrottled','1280 × 800')
 console.table(results)
}finally{await browser.close()}
