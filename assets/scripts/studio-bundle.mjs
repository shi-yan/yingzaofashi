import fs from 'node:fs'
import {runInNewContext} from 'node:vm'
const read=p=>fs.readFileSync(p,'utf8')
const catalog=JSON.parse(read('assets/js/catalog.js').split('const catalog=')[1])
const parts=catalog.items
const joint=parts.find(a=>a.id==='dougong').layout
const timber=Object.fromEntries([...new Set(['base','xia','pizhu','huatou','lu-corner','hall-post','leaf','lattice-double','triangle','slat','curve',...joint.map(p=>p[0])])].map(id=>[id,parts.find(a=>a.id===id).data]))
fs.writeFileSync('assets/js/building-data.js','const timber='+JSON.stringify(timber)+',joint='+JSON.stringify(joint))
// Share the atlas introductions, size readings and original source fragments
// without loading the entire STL catalogue in the pavilion.
const app=read('assets/js/app.js')
const {guide,guideZh,sizeReading,modelZh}=runInNewContext(read('assets/js/atlas-text.js')+'\n'+
 app.slice(app.indexOf('const guide=['),app.indexOf('const gradeUse='))+
 ';({guide,guideZh,sizeReading,modelZh})',{catalog})
const passages=JSON.parse(read('assets/data/passages.json'))
const references=Object.fromEntries(parts.map(({id,g,zh,en,note,dims,sources})=>[id,{
 zh,en,dims,sources,quote:passages[id]?.[0],intro:[guideZh[catalog.groups[g][0]],guide[g]],size:[modelZh[note],sizeReading(note)]
}]))
fs.writeFileSync('assets/js/manual-data.js','const atlasReadings='+JSON.stringify(references))
const manuals=['vendor/jspdf.umd.min.js','manual-data.js','manual.js'].map(path=>
 '<script type="text/plain" data-manual="'+path+'">'+read('assets/js/'+path).replaceAll('</script','<\\/script').replace(/[ \t]+$/gm,'')+'</script>').join('\n')
const page=read('index.html')
 .replace('<link rel="stylesheet" href="assets/css/symbols.css">',()=>'<style>'+read('assets/css/symbols.css').replace('../fonts/material-symbols.ttf','data:font/ttf;base64,'+fs.readFileSync('assets/fonts/material-symbols.ttf').toString('base64'))+'</style>')
 .replace('assets/media/song.webp','data:image/webp;base64,'+fs.readFileSync('assets/media/song.webp').toString('base64'))
 .replace('assets/img/github.svg','data:image/svg+xml;base64,'+fs.readFileSync('assets/img/github.svg').toString('base64'))
 .replace('assets/img/favicon.png','data:image/png;base64,'+fs.readFileSync('assets/img/favicon.png').toString('base64'))
 .replace('<link rel="stylesheet" href="assets/css/building.css">',()=>'<style>'+read('assets/css/building.css')+'</style>')
.replace(/<script src="(.*?)"><\/script>/g,(_,src)=>'<script>'+read(src).replaceAll('</script','<\\/script')+'</script>')
const sounds=Object.fromEntries(fs.readdirSync('assets/sounds').filter(name=>name.endsWith('.mp3'))
 .map(name=>[name,'data:audio/mpeg;base64,'+fs.readFileSync('assets/sounds/'+name).toString('base64')]))
const offline=page.replace('<!-- Manual offline bundle -->',()=>manuals).replace('<!-- Ambient audio offline bundle -->',()=>'<script type="application/json" id="ambient-data">'+JSON.stringify(sounds)+'</script>')
 .replace('<!-- EZ Tree offline bundle -->',()=>'<script type="text/plain" id="ez-source">'+read('assets/js/vendor/ez-tree.umd.js').replace(/[ \t]+$/gm,'')+'</script>')
fs.writeFileSync('Pavilion.html','<!doctype html><!--\n'+read('assets/fonts/LICENSE')+'\n'+read('assets/js/vendor/LICENSE')+'\n'+read('assets/js/vendor/ez-tree.LICENSE')+'\n'+read('assets/js/vendor/jspdf.LICENSE')+'-->\n'+offline.replace('<!doctype html>',''))
