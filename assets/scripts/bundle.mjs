import fs from 'node:fs'
import {runInNewContext} from 'node:vm'
const read=p=>fs.readFileSync(p,'utf8')
const {items,groups}=JSON.parse(read('assets/js/catalog.js').split('const catalog=')[1])
const {modelZh,guideZh}=runInNewContext(read('assets/js/atlas-text.js')+';({modelZh,guideZh})')
for(const item of items){
 if(!modelZh[item.note] || (item.caution&&!modelZh[item.caution]))throw Error('Missing Traditional Chinese note for '+item.id)
}
for(const [zh] of groups)if(!guideZh[zh])throw Error('Missing Traditional Chinese introduction for '+zh)
const page=read('atlas.html')
 .replace('<link rel="stylesheet" href="assets/css/symbols.css">',()=>'<style>'+read('assets/css/symbols.css').replace('../fonts/material-symbols.ttf','data:font/ttf;base64,'+fs.readFileSync('assets/fonts/material-symbols.ttf').toString('base64'))+'</style>')
 .replace('assets/img/github.svg','data:image/svg+xml;base64,'+fs.readFileSync('assets/img/github.svg').toString('base64'))
 .replace('assets/img/favicon.png','data:image/png;base64,'+fs.readFileSync('assets/img/favicon.png').toString('base64'))
 .replace('<link rel="stylesheet" href="assets/css/style.css">',()=>'<style>'+read('assets/css/style.css')+'</style>')
 .replace(/<script src="(.*?)"><\/script>/g,(_,src)=>'<script>'+read(src).replaceAll('</script','<\\/script')+'</script>')
fs.writeFileSync('Timber-Atlas.html','<!doctype html><!--\n'+read('assets/fonts/LICENSE')+'\n'+read('assets/js/vendor/LICENSE')+'-->\n'+page.replace('<!doctype html>',''))
