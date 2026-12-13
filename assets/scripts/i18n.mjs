import {read,inventory,catalog,detail,sizeReading,pages,scripts} from './messages.mjs'
import {pathToFileURL} from 'node:url'

export const languages={en:'English',ko:'한국어',ja:'日本語',es:'Español',fr:'Français',de:'Deutsch',vi:'Tiếng Việt'}
export const locales=Object.keys(languages)
const bySource=new Map()
const errors=[]
for(const name of ['messages','glossary','readings']){
 for(const [key,row] of Object.entries(JSON.parse(read('i18n/'+name+'.json')))){
  if(bySource.has(row.en))errors.push('Duplicate message: '+key)
  bySource.set(row.en,row)
  for(const lang of locales){
   const value=row[lang]
   if(typeof value!=='string'||!value.trim()||/[<>|"\r\n▁⁇]|^Name$|제품정보|팟캐스트|ログイン/.test(value))errors.push(key+' invalid or missing '+lang)
   else if(lang!=='en'&&value===row.en&&value.length>25)errors.push(key+' check unchanged '+lang)
   else if(String(value.match(/\d+|\{\w+\}/g))!==String(row.en.match(/\d+|\{\w+\}/g)))errors.push(key+' check numbers or placeholders in '+lang)
  }
 }
}
const expected=inventory()
for(const [key,file] of expected)if(!bySource.has(key))errors.push(file+' missing translation: '+key)
for(const key of bySource.keys())if(!expected.has(key))errors.push('Stale translation: '+key)
for(const file of [...pages,...scripts,'assets/js/symbols.js','assets/js/language.js','assets/css/style.css','assets/css/building.css','assets/css/symbols.css']){
 const source=read(file).replace('<svg class="footprint" aria-hidden="true"','').replace(/<a class="github" href="https:\/\/github\.com\/shi-yan\/yingzaofashi"[^>]*><img src="assets\/img\/github\.svg"[^>]*><\/a>/g,'')
 if(/<svg(?! id="(?:mini|lines|measures|stepMarks)")|<img[^>]+\.svg|[←→↗↓▶◀✕]/.test(source))errors.push(file+' use Material Symbols for controls')
}
if(errors.length)throw Error(errors.join('\n'))
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)console.log('Checked',expected.size,'messages in',locales.length,'languages')
export function translator(lang){
 return s=>{
  const value=bySource.get(s)?.[lang]
  if(!value)throw Error('Unknown message: '+s)
  return value
 }
}

// Keep original notes as lookup keys, geometry, SCAD and citations unmodified.
export function atlasLabels(t){
 const labels=catalog.items.map(item=>({
  en:t(item.en),english:item.en,reading:t(sizeReading(item.note)),statusLabel:t(item.status),
  cautionLabel:item.caution?t(item.caution):null,details:item.sources.map(s=>detail(s.detail,t))
 }))
 const data={labels,groups:catalog.groups.map(g=>t(g[1])),chapters:catalog.chapters.map(c=>t(c.note)),
  gaps:catalog.gaps.map(g=>g&&detail(g,t))}
 return `{
 const translated=${JSON.stringify(data)}
 catalog.items.forEach((item,i)=>{
  const {details,...labels}=translated.labels[i]
  Object.assign(item,labels)
  item.sources.forEach((s,j)=>s.detail=details[j])
 })
 catalog.groups.forEach((g,i)=>g[1]=translated.groups[i])
 catalog.chapters.forEach((c,i)=>c.note=translated.chapters[i])
 catalog.gaps=translated.gaps
 }`
}
export function manualData(t){
 const prefix='const atlasReadings='
 const readings=JSON.parse(read('assets/js/manual-data.js').slice(prefix.length))
 for(const row of Object.values(readings)){
  row.en=t(row.en)
  row.intro[1]=t(row.intro[1])
  row.size[1]=t(row.size[1])
 }
 return prefix+JSON.stringify(readings)
}
export function menu(lang,t){
 const options=locales.map(l=>`<option lang="${l}" value="${l}"${l===lang?' selected':''}>${languages[l]}</option>`).join('')
 return `<label class="language" title="語言 · ${t('Language')}"><span class="symbol" aria-hidden="true">language</span><small>${languages[lang]}</small><select id="language" aria-label="語言 · ${t('Language')}">${options}</select></label>`
}
