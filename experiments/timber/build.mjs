import {readFileSync,mkdirSync,writeFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const read=file=>readFileSync(file,'utf8')
const assets=file=>read('../../assets/js/'+file+'.js')
const studio=assets('studio')
const lights=studio.slice(studio.indexOf('const canvas='),studio.indexOf('const groundBox='))
if(!lights.includes('new T.WebGLRenderer'))throw Error('Check Studio renderer boundary')
mkdirSync('out',{recursive:true})
export const japaneseModels=['shoin','wayo','minka']
for(const model of ['qing','nagare','hall',...japaneseModels]){
 const scripts=[...['vendor/three.min','vendor/OrbitControls','vendor/STLLoader','vendor/GLTFExporter','building-data','timber-texture','pavilion'].map(assets),
  'const $=s=>document.querySelector(s),cfg={viewMode:"ortho"}',lights,
  read('parts.js'),read('qing-joinery.js'),read((japaneseModels.includes(model)?'japan':model)+'.js'),'const model="'+model+'", japStudy='+japaneseModels.includes(model),read('view.js')]
 writeFileSync('out/'+model+'.html',`<!doctype html><meta charset="utf-8"><title>${model} · Timber study</title>
<style>body{margin:0;background:radial-gradient(ellipse at center,#fffdf6,#e8e3da);overflow:hidden}canvas{display:block}</style>
<div id="canvas"></div><input hidden id="projection">
${scripts.map(s=>'<script>'+s.replaceAll('</script','<\\/script')+'</script>').join('\n')}`)
}
