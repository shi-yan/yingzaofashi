import {readFileSync} from 'node:fs'
import {tokenizer} from 'acorn'
import {runInNewContext} from 'node:vm'
export const read=path=>readFileSync(path,'utf8')
export const pages=['index.html','atlas.html','render.html']
export const scripts=[...new Set([...pages.flatMap(p=>Array.from(read(p).matchAll(/<script src="([^"]+)"/g),m=>m[1])),'assets/js/manual.js'])].filter(p=>!/(vendor\/|building-data|symbols|catalog)/.test(p))
export const catalog=JSON.parse(read('assets/js/catalog.js').split('const catalog=')[1])
export const sizeReading=runInNewContext(read('assets/js/atlas-text.js')+';sizeReading')
export const descriptions={
 'index.html':'Design a Chinese timber pavilion in 3D. Adjust the roof, columns and floors, then pull the layers apart to see how Song dynasty timber joints fit together.',
 'atlas.html':'Explore the timber components of the Yingzao Fashi in 3D, with bilingual notes, dimensions, OpenSCAD code and downloadable STL models.',
 'render.html':'Render a detailed image of your Chinese timber building.'
}
export const imageAlt='A two-storey Chinese timber pavilion with red columns, blue tiled roofs and trees, beside the 營造法式 seal.'
// Keep the Chinese source and punctuation outside the translated span.
const fixed=new Set(['AI','(prefers-reduced-motion: reduce)','(max-width: 760px)',') center / cover','dialog h2','px Arial','bold 19px Arial','&nbsp;','≈ 30 cm','≈ 30 cm.','≈ 30 cm      /      ′ ft   ″ in',...('GitHub three-gpu-pathtracer code photo_camera open_in_new list arrow_forward arrow_back layers OpenSCAD SCAD STL px spp Escape cun JAANUS cube TubeGeometry NotAllowedError cm Timber-Atlas.html Pavilion.html chi ArrowLeft ArrowRight JSON PDF GLB mm open active juma fen NTUT bold dou gong deep Chi Cun Doukou Song Qing').split(' ')])
function words(text,translate,plain=false){
 return text.replace(/[^·|\n]+/g,part=>{
  if(!/[A-Za-z]{2}/.test(part)||/https?:|\.js\b|^#|^\.|^\[|^data:|^\w+\/\w+\//.test(part))return part
  const core=part.trim().replace(/^[^a-zA-Z]*[㐀-鿿]\s*/,'').replace(/\s+[㐀-鿿]+$/,'')
  if(core.startsWith('&nbsp;')&&core.includes('Volume'))return part.replace('Volume',()=>translate('Volume (book)').replace(' (book)',''))
  if(fixed.has(core)||/["<>#{}\\]|[。；，]|^button\.|^\.djvu|^CADAL |^CC BY|^EZ Tree$|^cun\b$/.test(core))return part
  if(!/[a-z]{2}/i.test(core)||(!plain&&!/^[A-Z][a-z]|\s|[㐀-鿿·|]/.test(core+text)))return part
  return part.replace(core,()=>translate(core))
 })
}
function markup(html,t,plain){
 return html.replace(/<[^>]*(?:>|$)|[^<]+/g,s=>{
  if(!s.startsWith('<')&&s.includes('>')){
   const i=s.indexOf('>')+1
   return s.slice(0,i)+words(s.slice(i),t,true)
  }
  if(s.startsWith('<'))return s.replace(/((?:title|aria-label|placeholder|alt)=")([^"]+)/g,(_,a,v)=>a+words(v,t,true))
  return words(s,t,plain)
 })
}
export function javascript(source,t){
 let result='',offset=0
 for(const token of tokenizer(source,{ecmaVersion:'latest',sourceType:'module'})){
  const quoted=token.type.label==='string'
  if(!quoted&&token.type.label!=='template')continue
  const start=token.start+Number(quoted),end=token.end-Number(quoted),raw=source.slice(start,end)
  if(quoted&&/^\s*:/.test(source.slice(token.end,token.end+6))&&/^(Building scene|Building BVH)$/.test(raw))continue
  if(/^(Oblique|Front|Plan|Side|Corner|Top)$/.test(raw)||raw.includes('void main')||raw.includes('gl_')||raw.includes('convexity')||raw.includes('300 mm per model'))continue
  if(source.includes('const modelZh=')&&(start<source.indexOf('const pendingText')||start>source.indexOf('const pendingZh')))continue
  const value=markup(raw,s=>{
   const v=t(s)
   return v===s?s:v.replace(/[\\'`"$]/g,c=>'\\'+c)
  },raw.includes('>'))
  result+=source.slice(offset,start)+value
  offset=end
 }
 return result+source.slice(offset)
}
export function html(source,t){
 return source.split(/(<script[^>]*>[\s\S]*?<\/script>|<style>[\s\S]*?<\/style>)/).map(s=>{
  if(s.startsWith('<style'))return s
  if(s.startsWith('<script'))return s.replace(/^(<script[^>]*>)([\s\S]*)<\/script>$/,(_,tag,js)=>tag+javascript(js,t)+'</script>')
  return markup(s,t,true)
 }).join('')
}
export function inventory(){
 const entries=new Map()
 let file
 const t=s=>{if(!entries.has(s))entries.set(s,file);return s}
 for(file of pages){html(read(file),t);t(descriptions[file])}
 t(imageAlt);t('Language')
 for(file of scripts)javascript(read(file),t)
 file='glossary'
 for(const [,en] of catalog.groups)t(en)
 for(const item of catalog.items)t(item.en)
 file='atlas'
 for(const item of catalog.items){
  t(sizeReading(item.note));if(item.caution)t(item.caution)
  t(item.status)
  for(const s of item.sources)words(s.detail,t,true)
 }
 for(const c of catalog.chapters)t(c.note)
 for(const gap of catalog.gaps)if(gap)words(gap,t,true)
 return entries
}
export const detail=(str,t)=>words(str,t,true)
