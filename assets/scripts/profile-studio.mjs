// Usage: node assets/scripts/profile-studio.mjs http://localhost:8736/
// Optional playwright-core + Chrome. Times are ms since navigation start.
// "ready" is a frame opportunity after render submission, not GPU timing.
import {chromium} from 'playwright-core'
const url=process.argv[2]
if(!url)throw Error('Provide the URL of the running Studio')
const browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--enable-unsafe-swiftshader']})
try{
 const page=await browser.newPage({viewport:{width:1280,height:800}})
 const session=await page.context().newCDPSession(page)
 await session.send('Network.enable')
 await session.send('Network.emulateNetworkConditions',{offline:false,latency:12,downloadThroughput:2500000,uploadThroughput:2500000})
 const results=[]
 for(const run of ['cold','reload']){
  if(run==='cold')await page.goto(url)
  else await page.reload()
  await page.waitForFunction(()=>performance.getEntriesByName('studio:ready').length||document.querySelector('#viewerLoading.failed'))
  results.push(await page.evaluate(run=>{
   if(document.getElementById('viewerLoading')||!document.querySelector('#canvas canvas'))throw Error('Viewer did not start')
   const nav=performance.getEntriesByType('navigation')[0]
   const marks=performance.getEntriesByType('mark').filter(e=>e.name.startsWith('studio:'))
   return {run,documentBytes:nav.transferSize,firstContent:Math.round(performance.getEntriesByName('first-contentful-paint')[0]?.startTime),
    received:Math.round(nav.responseEnd),...Object.fromEntries(marks.map(m=>[m.name.slice(7),Math.round(m.startTime)]))}
  },run))
 }
 console.log('Chrome, 20 Mbps, 12 ms latency, 1280 × 800')
 console.table(results)
}finally{await browser.close()}
