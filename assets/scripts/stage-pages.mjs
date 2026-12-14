import {pages,scripts,html,javascript,read,descriptions,imageAlt} from './messages.mjs'
import {languages,locales,translator,menu,atlasLabels,manualData} from './i18n.mjs'
import {transformSync} from 'esbuild'
import {join} from 'node:path'
import {cpSync,mkdirSync,copyFileSync,writeFileSync} from 'node:fs'

const base='https://shi-yan.github.io/yingzaofashi/'
const image=base+'assets/img/pavilion-card.png'
const ogLocales={en:'en_US',ko:'ko_KR',ja:'ja_JP',es:'es_ES',fr:'fr_FR',de:'de_DE',vi:'vi_VN'}
const route=file=>file==='index.html'?'':file
function published(page,file,lang,t){
 const url=base+(lang?lang+'/':'')+route(file)
 const prefix=lang?'../':''
 const title=page.match(/<title>(.*?)<\/title>/)[1]
 const locale=lang||'en'
 const description=t(descriptions[file])
 const alt=t(imageAlt)
 const alternate=[...locales,'x-default'].map(l=>
  `<link rel="alternate" hreflang="${l}" href="${base}${l==='x-default'?'':l+'/'}${route(file)}">`).join('\n')
 return page.replace(/<link rel="icon" [^>]+>/,`<link rel="icon" type="image/png" href="${prefix}assets/img/favicon.png">
<link rel="apple-touch-icon" sizes="180x180" href="${prefix}assets/img/favicon.png">
<link rel="canonical" href="${url}">\n${alternate}
<meta name="theme-color" content="#a93822">
<meta name="description" content="${description}">
<meta property="og:locale" content="${ogLocales[locale]}">
${locales.filter(l=>l!==locale).map(l=>`<meta property="og:locale:alternate" content="${ogLocales[l]}">`).join('\n')}
<meta property="og:type" content="website">
<meta property="og:site_name" content="營造法式 · Yingzao Fashi">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${image}">
<meta property="og:image:type" content="image/png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${alt}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${description}">
<meta name="twitter:image" content="${image}">
<meta name="twitter:image:alt" content="${alt}">`)
}

// Only published viewers load GA4. Redirects and offline files stay untracked.
const measurementId='G-E7KR0GGDK4'
const analytics=`<script async src="https://www.googletagmanager.com/gtag/js?id=${measurementId}"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){window.dataLayer.push(arguments)}
  gtag('js', new Date());
  gtag('config', '${measurementId}');
  window.trackViewer = event => gtag('event', event);
</script>`
function write(path,data){
 mkdirSync('dist/'+path.slice(0,path.lastIndexOf('/')+1),{recursive:true})
 writeFileSync('dist/'+path,data)
}
// Keep Three and the timber data cacheable across languages. Combine the
// remaining classic scripts in document order, preserving their global names
// for the on-demand manual and the loading marks around model assembly.
function bundleStudio(page,lang){
 const sources=[]
 const shell=page.replace(/<script src="([^"]+)"><\/script>|<script>(viewerStartup\('assets',.*?)<\/script>/g,(tag,url,mark)=>{
  // Inline the small dialog controls ahead of the blocking 3D scripts.
  if(url?.endsWith('/symbols.js')||url?.endsWith('/welcome.js'))return '<script>'+read(join('dist',lang,url))+'</script>'
  if(url?.endsWith('/three.min.js')||url?.endsWith('/building-data.js'))return tag
  sources.push(mark||read(join('dist',lang,url)))
  return ''
 })
 const {code}=transformSync(sources.join('\n;\n'),{minify:true,charset:'utf8',supported:{'template-literal':false}})
 const path='assets/js/studio.bundle.js'
 write(lang+'/'+path,code)
 return shell.replace('</html>',`<script src="${path}"></script>\n</html>`)
}
// Keep the large libraries, geometry and sounds at one cacheable URL.
const shared=['assets/css','assets/fonts','assets/sounds','assets/js/vendor','assets/js/catalog.js',
 'assets/js/building-data.js','assets/js/symbols.js','assets/js/language.js',
 'assets/media','assets/img/favicon.png','assets/img/github.svg','assets/img/pavilion-card.png','experiments/render/trace.bundle.js']
for(const path of shared)cpSync(path,'dist/'+path,{recursive:true})
copyFileSync('LICENSE','dist/LICENSE.txt')
for(const lang of locales){
 const t=translator(lang)
 const paths=new Map()
 // Ship both small render helpers with the page so a failed request cannot
 // leave the preview or snapshot function missing when the controls run.
 const inline=new Map()
 for(const file of scripts){
  const original=read(file)
  const js=javascript(original,t).replaceAll('lang="en"',`lang="${lang}"`)
   .replace("'assets/sounds/","'../assets/sounds/")
   .replace("'assets/js/vendor/","'../assets/js/vendor/")
   .replace("script.src='assets/js/'+path","script.src=(path.startsWith('vendor/')?'../':'')+'assets/js/'+path")
   .replace("const site='"+base+"'","const site='"+base+lang+"/'")
  if(file==='experiments/render/preview.js'||file==='experiments/render/snapshot.js'){
   inline.set(file,'<script>'+js.replaceAll('</script','<\\/script')+'</script>')
   // Keep standalone copies available to older cached HTML.
  }
  const common=js===original&&file!=='assets/js/manual.js'
  paths.set(file,(common?'../':'')+file)
  write((common?'':lang+'/')+file,js)
 }
 write(lang+'/assets/js/manual-data.js',manualData(t))
 write(lang+'/assets/js/atlas-labels.js',atlasLabels(t))
 for(const file of pages){
  let page=html(read(file),t).replace('<html lang="zh-Hant">',`<html lang="${lang}">`)
   .replace('<a class="home"','<a lang="zh-Hant" class="home"')
   .replaceAll('lang="en"',`lang="${lang}"`)
   .replace('<!-- language menu -->',()=>menu(lang,t))
   .replaceAll('src="assets/media/','src="../assets/media/')
   .replace('src="assets/img/github.svg"','src="../assets/img/github.svg"')
   .replaceAll('href="assets/css/','href="../assets/css/')
   .replace(/<script src="([^"]+)"><\/script>/g,(_,src)=>inline.get(src)||`<script src="${paths.get(src)||'../'+src}"></script>`+
    (src==='assets/js/catalog.js'?'<script src="assets/js/atlas-labels.js"></script>':''))
   .replace("new Worker('experiments/","new Worker('../experiments/")
   .replace('</html>','<script src="../assets/js/language.js"></script>\n</html>')
  if(file==='index.html')page=bundleStudio(page,lang)
  page=published(page,file,lang,t)
  if(process.env.GITHUB_ACTIONS==='true')page=page.replace('</title>',()=>'</title>\n'+analytics)
  write(lang+'/'+file,page)
 }
}
// The language-neutral URLs are also the legacy bookmark entry points.
for(const file of [...pages,'building.html']){
 const target=route(file==='building.html'?'index.html':file)
 const destination=file==='building.html'?'index.html':file
 const title=read(destination).match(/<title>.*?<\/title>/)[0]
 const entry=`<!doctype html><html lang="zh-Hant"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="icon" href="assets/img/favicon.png">\n${title}
<script>
 const languages=${JSON.stringify(locales)}
 let lang
 try{lang=localStorage.getItem('yingzao.language')}catch{}
 if(!languages.includes(lang))lang=(navigator.languages||[navigator.language]).map(l=>l.toLowerCase().split('-')[0]).find(l=>languages.includes(l))||'en'
 location.replace(lang+'/${target}'+location.search+location.hash)
</script>
${locales.map(l=>`<a lang="${l}" href="${l}/${target}">${languages[l]}</a>`).join(' · ')}</html>`
 write(file,published(entry,destination,'',translator('en')))
}
const urls=locales.flatMap(l=>pages.map(p=>`<url><loc>${base}${l}/${route(p)}</loc></url>`))
write('sitemap.xml','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.join('')+'</urlset>')
