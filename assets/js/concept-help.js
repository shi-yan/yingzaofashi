// The option groups supply translated labels and the current selection.
// Keep these explanatory sections independent of the live WebGL scene.
function addConceptHelp(key){
 const group=document.getElementById(key)
 if(!group)return
 const heading=group.previousElementSibling
 const title=heading.firstChild.textContent.trim()+' · '+heading.querySelector('span').textContent
 const button=document.createElement('button')
 button.type='button'
 button.className='concept-info'
 button.setAttribute('aria-haspopup','dialog')
 button.setAttribute('aria-label','關於 · About · '+title)
 button.innerHTML=icon('info')
 button.onclick=()=>{
  show(title,conceptNotes(key))
  const gallery=$('#body .concept-gallery')
  for(const option of group.querySelectorAll('[data-choice]')){
   const value=option.dataset.choice
   if(key==='paintRule'&&value==='3')continue // Plain colours have no pattern.
   const figure=document.createElement('figure'),caption=document.createElement('figcaption')
   if(value===String(cfg[key]))figure.className='selected'
   caption.textContent=option.firstChild.textContent.trim()
   caption.append(document.createElement('br'),option.querySelector('span').textContent)
   const drawing=key==='paintRule'?paintIllustration(+value):conceptIllustration(key,value)
   drawing.setAttribute('aria-hidden','true')
   figure.append(drawing,caption)
   gallery.append(figure)
  }
 }
 heading.insertBefore(button,heading.querySelector('a'))
}

function paintIllustration(paintRule){
 const canvas=document.createElement('canvas')
 canvas.width=960
 canvas.height=160
 const style=paintScheme({...cfg,paintRule},'beam')
 drawPaintPanel(canvas.getContext('2d'),cfg.model==='song',
  {width:6,height:1,style,x:0,y:0,w:canvas.width,h:canvas.height},0)
 return canvas
}

// Schematic sections share a baseline and scale within each comparison.
function conceptIllustration(key,value){
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
 svg.setAttribute('viewBox','0 0 120 100')
 const timber='#e5cba4',accent='#ce6246',shadow='#b08c63'
 const path=(d,fill='none')=>`<path d="${d}" fill="${fill}"/>`
 const rect=(x,y,w,h,fill=timber)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`
 const block=(x,y)=>path(`M${x-10} ${y}h20v6l-4 5h-12l-4-5Z`,timber)
 let ink=''
 if(key==='postJoint'){
  // Exploded elevation with the lower seat and the upper post on one axis.
  ink=rect(9,81,102,9)+rect(43,90,34,7,shadow)
  if(value==='forked'){
   ink+=block(60,70)+rect(52,60,16,10,shadow)
   ink+=path('M42 8H78V51H69V37H51V51H42Z',accent)
  }else{
   ink+=rect(34,61,52,20)+rect(53,61,14,12,shadow)
   ink+=path('M42 8H78V39H67V51H53V39H42Z',accent)
   // Plan inset: one shared corner block and one along each face.
   ink+=path('M85 9v26h27v-9H94V9Z',timber)
   for(const [x,y] of [[89,14],[89,30],[105,30]])ink+=rect(x-6,y-6,12,12,shadow)
   ink+=rect(100,9,10,10,accent)
  }
  ink+=path('M60 52v7m-3-3 3 3 3-3')
 }else if(key==='jumps'){
  ink=rect(13,77,20,18)+block(23,66)
  for(let i=0;i<+value;i++){
   const x=23+i*24,y=66-i*20
   ink+=path(`M${x-11} ${y-9}h46q-1 9-11 9h-35Z`,accent)+block(x+24,y-20)
  }
  ink+=rect(10,1+20*(3-value),26+24*value,5)
 }else if(key==='infill'){
  ink=rect(9,75,102,9)+rect(14,84,12,12)+rect(94,84,12,12)
  if(value==='open'){
   // A distant ridge is visible only through the open bay.
   ink+=path('M20 28h80v47H20Z','#dae9eb')
   ink+=path('M20 64 44 46 68 66 86 53 100 64V75H20Z','#a3b6a6')
   ink+=path('M20 72 38 59 50 66 72 48 100 73V75H20Z','#75938a')
  }else{
   ink+=rect(20,28,80,47,value==='wood'?'#d89665':'#fffdf5')
   if(value==='wood')for(let x=30;x<100;x+=10)ink+=path(`M${x} 28v47`)
  }
  for(const x of [20,100]){
   ink+=block(x,64)+path(`M${x-16} 54h32l-5 10h-22Z`,timber)
   ink+=block(x,43)+path(`M${x-20} 28h40l-6 15h-28Z`,timber)
  }
  ink+=rect(1,20,118,8)
 }else if(key==='tiers'){
  ink=rect(22,65,76,7)+rect(27,72,6,21)+rect(87,72,6,21)+rect(17,93,86,3)
  for(let i=0;i<+value;i++){
   const y=65-18*i,r=53*.68**i,h=i===value-1?24:21
   ink+=path(`M60 ${y-h}Q${60-r*.56} ${y} ${60-r} ${y-4}l4 5h${2*r-8}l4-5Q${60+r*.56} ${y} 60 ${y-h}Z`,'#a9b4b3')
   ink+=rect(63-r,y,2*r-6,4,accent)
  }
 }
 svg.innerHTML=ink
 return svg
}

function conceptNotes(key){
 const gallery='<div class="concept-gallery"></div>'
 const wiki='https://zh.wikisource.org/wiki/營造法式/'
 const scan='https://upload.wikimedia.org/wikipedia/commons/'
 const source=(url,label,quote,translation)=>`<blockquote><a href="${url}" target="_blank" rel="noopener">出處 · Source · ${label} ${icon('open_in_new')}</a><div lang="zh-Hant">${quote}</div><div lang="en">${translation}</div></blockquote>`
 const plate=(url,label)=>`<a href="${scan+url}" target="_blank" rel="noopener">圖樣 · Drawing · ${label} ${icon('open_in_new')}</a>`
 let intro,reading
 if(key==='postJoint'){
  intro=`<p lang="zh-Hant">上層柱子怎麼落在下層？叉柱造把柱腳開叉，跨在角枓上。纏柱造在柱外每角設三枓，模型將柱腳的榫插入內側柱腳方。</p>
   <p lang="en">How does the upper post sit on the floor below? The forked foot straddles a corner block. In the wrapped design, three blocks sit outside each corner and the post fits into a socket in the inner sill.</p>`
  reading=source(wiki+'第四卷#平坐','卷四 · 平坐','若叉柱造，即每角用櫨枓一枚，其柱根叉於櫨枓之上。',
   'For forked posts, use one bearing block at each corner and seat the forked foot over it.')
 }else if(key==='jumps'){
  intro=`<p lang="zh-Hant">從柱頭往外數，紅色的栱臂每伸出一層就是一跳。跳數越多，支撐屋簷的橫梁就離柱子越遠。梁外的出檐可另行調整。</p>
   <p lang="en">Count the red arms from the top of the column outwards. Each step moves the beam supporting the eaves farther out. You can adjust the roof overhang beyond that beam separately.</p>`
  reading=source(wiki+'第四卷#總鋪作次序','卷四 · 總鋪作次序','凡鋪作自柱頭上櫨枓口內出一栱或一昂皆謂之一跳。',
   'Each bracket arm or inclined lever projecting from the block atop a column counts as one step.')+
   plate('b/ba/NLC511-027032013020145-14833_營造法式_第6卷.pdf#page=68','鋪作轉角正樣')
 }else if(key==='infill'){
  intro=`<p lang="zh-Hant">看兩組斗栱之間的空隙。抹泥或嵌木版可以封住這裡。模型把這些做法延伸到平坐下方，選「敞開」就能看見上層柱腳。</p>
   <p lang="en">Look between the brackets. Plaster or fitted boards close the gap. The model also uses these finishes beneath balconies. Choose Open to see the upper post feet.</p>`
  reading=source(wiki+'第七卷#:~:text=造栱眼壁版','卷七 · 栱眼壁版','隨其曲直安版於池槽之內。',
   'Fit the boards into the grooves, following their curves and straight edges.')+
   source(wiki+'第十三卷#:~:text=若栱眼壁','卷十三 · 泥作','若栱眼壁隻用粗、細泥各一重。',
   'For bracket infill, apply one coat each of coarse and fine plaster.')
 }else if(key==='tiers'){
  intro=`<p lang="zh-Hant">只數頂層屋頂的簷口。增加一圈屋簷，樓層數仍然相同。樓層之間的腰簷另計。這三種組合是模型提供的設計選項。</p>
   <p lang="en">Count the roof edges above the top floor. Adding a tier leaves the floor count unchanged. Roofs between floors are counted separately. These three arrangements are design options in the model.</p>`
  reading=source(wiki+'第五卷#:~:text=其副階或纏腰','卷五 · 舉折','其副階或纏腰並二分中舉一分。',
   'For a surrounding gallery or a roof between floors, raise the roof one unit for every two units of horizontal run.')+
   plate('4/4c/NLC511-027032013020145-14851_營造法式_第7卷.pdf#page=35','副階')
 }else{
  const song=cfg.model==='song'
  intro=song?`<p lang="zh-Hant">「地」是花紋的底色。換了底色，花瓣和邊緣的配色也跟著變。下圖用模型的彩畫程式重繪梁上的紋樣。選「原配色」可移除花紋。</p>
   <p lang="en">The ground is the background colour. Changing it also changes the petals and borders. These reconstructed beam patterns use the same colours and motifs as the model. Original removes the patterns.</p>`:
   `<p lang="zh-Hant">金琢墨以金色點綴，煙琢墨用墨線勾勒。清代做法記載用料，下圖是模型重繪的梁上紋樣。選「原配色」可移除花紋。</p>
   <p lang="en">Gilded adds gold accents. Ink outlines the ornament in dark strokes. Qing records list materials. These beam patterns are reconstructions. Original removes the patterns.</p>`
  reading=song?source(wiki+'第十四卷#:~:text=間裝之法','卷十四 · 五彩遍裝','青地上華文以赤黃紅綠相間，外棱用紅疊暈。',
   'On blue, alternate red, yellow, scarlet and green in the flowers. Shade the outer edges in bands of red.')+
   plate('7/76/NLC511-027032013020145-14852_營造法式_第8卷.pdf#page=49','彩畫'):
   source(qingSource('courtPaint').url,'內庭工程做法 · 七 · 彩畫','紅金伍帖，黃金伍帖，貼金油壹兩陸錢。',
    'Five booklets each of red and yellow gold leaf, with one liang and six qian of gilding oil.')
 }
 return `<div class="concept-notes">${intro}${gallery}${reading}</div>`
}
