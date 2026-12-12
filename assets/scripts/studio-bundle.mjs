import fs from 'node:fs'
const read=p=>fs.readFileSync(p,'utf8')
const parts=JSON.parse(read('assets/js/catalog.js').split('const catalog=')[1]).items
const joint=parts.find(a=>a.id==='dougong').layout
const timber=Object.fromEntries([...new Set(['base','xia','pizhu','huatou','lu-corner','hall-post','leaf','lattice-double','triangle','slat','curve',...joint.map(p=>p[0])])].map(id=>[id,parts.find(a=>a.id===id).data]))
fs.writeFileSync('assets/js/building-data.js','const timber='+JSON.stringify(timber)+',joint='+JSON.stringify(joint))
const page=read('index.html').replace('assets/img/favicon.png','data:image/png;base64,'+fs.readFileSync('assets/img/favicon.png').toString('base64'))
 .replace('<link rel="stylesheet" href="assets/css/building.css">',()=>'<style>'+read('assets/css/building.css')+'</style>')
.replace(/<script src="(.*?)"><\/script>/g,(_,src)=>'<script>'+read(src).replaceAll('</script','<\\/script')+'</script>')
const sounds=Object.fromEntries(fs.readdirSync('assets/sounds').filter(name=>name.endsWith('.mp3'))
 .map(name=>[name,'data:audio/mpeg;base64,'+fs.readFileSync('assets/sounds/'+name).toString('base64')]))
const offline=page.replace('<!-- Ambient audio offline bundle -->',()=>'<script type="application/json" id="ambient-data">'+JSON.stringify(sounds)+'</script>')
 .replace('<!-- EZ Tree offline bundle -->',()=>'<script type="text/plain" id="ez-source">'+read('assets/js/vendor/ez-tree.umd.js').replace(/[ \t]+$/gm,'')+'</script>')
fs.writeFileSync('Pavilion.html','<!doctype html><!--\n'+read('assets/js/vendor/LICENSE')+'\n'+read('assets/js/vendor/ez-tree.LICENSE')+'-->\n'+offline.replace('<!doctype html>',''))
