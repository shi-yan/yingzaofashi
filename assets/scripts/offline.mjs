import {readFileSync,mkdirSync,writeFileSync,readdirSync} from 'node:fs'
import {join} from 'node:path'
import {locales} from './i18n.mjs'
import {read} from './messages.mjs'

// Generate after staging, without online metadata, tracking or external scripts.
const data=(path,type)=>'data:'+type+';base64,'+readFileSync(path).toString('base64')
const sounds=Object.fromEntries(readdirSync('assets/sounds').filter(n=>n.endsWith('.mp3')).map(n=>[n,data('assets/sounds/'+n,'audio/mpeg')]))
const safe=js=>js.replaceAll('</script','<\\/script')
for(const lang of locales){
 const dir='dist/'+lang
 mkdirSync('offline/'+lang,{recursive:true})
 for(const [file,name] of [['index.html','Pavilion.html'],['atlas.html','Timber-Atlas.html']]){
  let page=read(dir+'/'+file)
   .replace('../assets/media/song.webp',()=>data('assets/media/song.webp','image/webp'))
   .replace('../assets/img/github.svg',()=>data('assets/img/github.svg','image/svg+xml'))
   .replace(/<link rel="icon"[\s\S]*?<title>/,()=>'<link rel="icon" href="'+data('assets/img/favicon.png','image/png')+'">\n<title>')
   .replace(/<\/title>[\s\S]*?<link rel="stylesheet"/,'</title>\n<link rel="stylesheet"')
   .replace(/<link rel="stylesheet" href="([^"]+)">/g,(_,url)=>'<style>'+read(join(dir,url)).replace('../fonts/material-symbols.ttf',data('assets/fonts/material-symbols.ttf','font/ttf'))+'</style>')
   .replace(/<script src="([^"]+)"><\/script>/g,(_,url)=>'<script>'+safe(read(join(dir,url)))+'</script>')
   .replace('<!-- Ambient audio offline bundle -->',()=>'<script type="application/json" id="ambient-data">'+JSON.stringify(sounds)+'</script>')
   .replace('<!-- EZ Tree offline bundle -->',()=>'<script type="text/plain" id="ez-source">'+safe(read('assets/js/vendor/ez-tree.umd.js'))+'</script>')
   .replace('<!-- Manual offline bundle -->',()=>['vendor/jspdf.umd.min.js','manual-data.js','manual.js'].map(path=>{
    const root=path.startsWith('vendor/')?'assets/js/':dir+'/assets/js/'
    return '<script type="text/plain" data-manual="'+path+'">'+safe(read(root+path))+'</script>'
   }).join('\n'))
  const licenses=['assets/fonts/LICENSE','assets/js/vendor/LICENSE','assets/js/vendor/ez-tree.LICENSE','assets/js/vendor/jspdf.LICENSE']
  page=page.replace('<!doctype html>',()=>'<!doctype html><!--\n'+licenses.map(read).join('\n')+'-->')
  if(/<script [^>]*src=|googletagmanager\.com|<link rel="stylesheet"/.test(page))throw Error('Offline dependency in '+name)
  writeFileSync('offline/'+lang+'/'+name,page)
 }
}
