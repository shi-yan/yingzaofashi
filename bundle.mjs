import fs from 'node:fs'
import {runInNewContext} from 'node:vm'
const read=p=>fs.readFileSync(p,'utf8')
const {items,groups}=JSON.parse(read('catalog.js').split('const catalog=')[1])
const {modelZh,guideZh}=runInNewContext(read('atlas-text.js')+';({modelZh,guideZh})')
for(const item of items){
 if(!modelZh[item.note] || (item.caution&&!modelZh[item.caution]))throw Error('Missing Traditional Chinese note for '+item.id)
}
for(const [zh] of groups)if(!guideZh[zh])throw Error('Missing Traditional Chinese introduction for '+zh)
const page=read('atlas.html')
 .replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+read('style.css')+'</style>')
 .replace(/<script src="(.*?)"><\/script>/g,(_,src)=>'<script>'+read(src).replaceAll('</script','<\\/script')+'</script>')
fs.writeFileSync('Timber-Atlas.html','<!doctype html><!--\n'+read('vendor/LICENSE')+'-->\n'+page.replace('<!doctype html>',''))
