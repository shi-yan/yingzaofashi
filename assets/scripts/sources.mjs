import fs from 'node:fs'
import assert from 'node:assert/strict'
const passages=JSON.parse(fs.readFileSync('assets/data/passages.json'))
const chapters='四 五 六 七 八 九 十 十一'.split(' ')
const siku=n=>'https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷'+String(n).padStart(2,'0')
const jump=(url,s)=>url+'#:~:text='+encodeURIComponent(s)
const scan='https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page='
// Physical DjVu pages, including the cover. These are visual references only.
const plates={
 1:[4,'Five arm profiles and the faceted cuts at the tips.'],
 2:[26,'Sloping arms and heads in a corner set.'],
 3:[27,'Head carving and intersections. The model omits the small grooves.'],
 4:[28,'Different block openings, ear shapes and bases.'],
 5:[11,'Stacking context. The model is a partial study.'],
 7:[6,'Beam silhouettes and seats in section.'],
 8:[29,'Beam and lintel joints. Tenon details are simplified.'],
 9:[8,'Straight and tapered posts. Only the stock or taper is modeled.'],
 10:[9,'Hip members in side view.'],
 11:[10,'Braces and short posts beneath the ridge.'],
 12:[30,'Purlin joints. Most specimens here show uncut sections.'],
 14:[5,'Shaping of the bearing timber end.'],
 15:[15,'Rafter position in a roof section.'],
 16:[9,'Eaves and hip junction in profile.'],
 17:[48,'Roof section for visual context. The calculation uses volume 5.'],
 18:[70,'Inside of a paired plank door, with horizontal battens.'],
 19:[71,'Open upper and paneled lower gate registers.'],
 20:[72,'Paneled door frame.'],
 22:[75,'Curved window bars. The wave is a schematic approximation.'],
 32:[82,'Square openings, paired waist rails and a decorative center band.'],
 33:[85,'Three window leaves above the railing.'],
 34:[88,'Full partition context.'],
 35:[86,'Interior partition composition.'],
 40:[89,'Gable ornament outlines. The model is the uncarved stock.'],
 45:[104,'Ornament and panel arrangement at a ceiling corner.'],
 49:[112,'Rails, uprights and lower ornaments. The plain slat option comes from the text.'],
 50:[109,'Double-tier railing with sculpted posts and supports.'],
 53:[114,'Sign outline. Carving and frame are excluded.'],
 54:[115,'Full shrine elevation with raised base.'],
 56:[119,'Nine-ridge shrine and its raised base.'],
 58:[120,'Octagonal rotating repository. Interior mechanism excluded.']
}
const special={}
function plate(ids,page,note){for(const id of ids.split(' '))special[id]=[page,note]}
plate('hua hua-single hua70 hua68 anqi',18,'Projecting arms and spacer. The recess is curved. The sine profile and exact seat lengths are inferred.')
plate('nidao guazi',19,'Arm notches and curved upper recesses. The exact curvature is inferred.')
plate('man man-full',20,'Long arms with different joints. Curvature is approximated.')
plate('ling ling-full',21,'Crowning-arm outlines. Mortise and facet variants differ.')
plate('small',23,'Short arm beside the melon-seed arm.')
plate('dougong',22,'Crossing of the two arms. The model seats them together but omits some joint details.')
plate('pin',28,'Cantilever pin shown with a sloping arm.')
plate('lan-shoulder lan lan-thin',7,'Shoulder reduction at the post. The taper is approximated only in the shaped specimen.')
plate('diag-stile',76,'Diagonal-pattern leaf. Only its stile is modeled.')
plate('lattice',83,'Related square lattice with double waist. This sample instead uses the single rail permitted in the text.')
plate('shrine-base shrine-foot',116,'Shrine base context, without a dimensioned detail of this piece.')
const schedule={
18:[20,'雙扇版門一間兩扇','Paired-door components and height bands.'],
19:[20,'烏頭門一坐雙扇','Paired gate and double waist.'],
20:[20,'軟門一合上下內外'.replace('內','内'),'Panel-door construction alternatives.'],
21:[20,'破子櫺牕一坐','A five-chi example. The model uses six chi.'],
23:[20,'版櫺牕一坐','Five-chi window in a ten-chi bay.'],
29:[20,'水槽髙一尺','10 × 14 cun gutter opening and ten-chi length.'],
32:[21,'四直方格眼格子門一間四扇','Four leaves in a 110-cun bay with a 100-cun height. This is the double-waist example.'],
39:[21,'胡梯一坐','Twelve steps, 100 cun rise and run, 30 cun width.'],
41:[21,'栱眼壁版一片','50 × 26 cun in a Grade I setting. This example does not resolve the discrepancy in volume 7.'],
42:[21,'裹栿版一副','Two cheeks and one bottom. Hall 165 × 25 × 14 cun, aisle 120 × 20 × 10 cun.'],
45:[21,'殿内平棊一段','Labor is reckoned per area of ornament including backing, frame and trim.'],
46:[21,'下鬭四方井内方八尺','80, 64 and 42 cun are inside dimensions. The tiers rise 16, 22 and 15 cun.'],
54:[22,'佛道帳一坐','The 45-cun base governs these members.'],
55:[22,'牙脚帳一坐','150-cun shrine, 300 cun wide and 80 cun deep.'],
56:[22,'九脊小帳一坐','120-cun shrine, 80 cun wide and 40 cun deep.'],
57:[22,'壁帳一間','The work example is 110 × 150 cun. The sample uses another bay.']
}
export function cite(items,groups,refs){
 assert.equal(items.length,Object.keys(passages).length)
 for(const a of items){
  const {g,id}=a
  const v=a.vol|| (g<7?'四':'五'),n=chapters.indexOf(v)+4
  const [one,two]=passages[id]
  assert(one&&two&&n>=4,id)
  const sources=a.sources=[]
  const add=(title,url,detail)=>sources.push({title,url,detail})
  add('卷'+v+' · '+groups[g][0],jump('https://zh.wikisource.org/wiki/營造法式/第'+v+'卷',one),'Wikisource transcription · '+one+'…')
  add('四庫全書本 · 卷'+v,jump(siku(n),two),'Parallel wording · '+two+'…')
  if(a.layout)for(const key of [...new Set(a.layout.map(p=>p[0]))]){
   const member=items.find(o=>o.id===key)
   add('Component · '+member.zh,jump('https://zh.wikisource.org/wiki/營造法式/第四卷',passages[key][0]),member.en)
  }
  if(g===17)add('卷五 · 舉屋之法',jump(siku(5),'舉屋之法'),'Palace ridge rise uses one third of the total depth.')
  if(schedule[g]){
   const [k,t,desc]=schedule[g]
   add('功限 · Volume '+k,jump(siku(k),t),desc)
  }
  const p=special[id]||plates[g]
  if(p)add('CADAL 06051724 · Scan p. '+p[0],scan+p[0],p[1]+' Visual comparison only.')
  const r=refs.find(r=>r[1]===a.ref)
  if(r)add('NTUT · '+r[1],'https://tjhsieh.github.io/yingzaofashi/'+r[0]+'/stl_'+r[1]+'.html',r[2]+' · Related teaching model. No mesh was copied or measured.'+(id==='pan'?' The index reuses this URL for two variants.':''))
  if(id==='cai-7')a.caution='The Siku gloss gives 0.25 cun. The stated 5.25 × 3.5 section divided by 15 × 10 gives 0.35, agreeing with the other transcription. The model uses 0.35.'
  if(g===41||g===42)a.caution=g===41?'Different readings in volume 7. The modular samples use the Siku text. The schedule sample is independent.':'The thickness rule is ambiguous. The default uses beam depth. The literal span reading remains selectable in OpenSCAD.'
 }
}
