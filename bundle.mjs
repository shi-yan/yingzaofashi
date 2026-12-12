import fs from 'node:fs'
const read=p=>fs.readFileSync(p,'utf8')
const page=read('atlas.html')
 .replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+read('style.css')+'</style>')
 .replace(/<script src="(.*?)"><\/script>/g,(_,src)=>'<script>'+read(src).replaceAll('</script','<\\/script')+'</script>')
fs.writeFileSync('Timber-Atlas.html','<!doctype html><!--\n'+read('vendor/LICENSE')+'-->\n'+page.replace('<!doctype html>',''))
