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
   for(const line of option.querySelectorAll('span[lang]'))caption.append(line.cloneNode(true))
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
 // The printed pagination restarts in each bound book of the 1933 edition.
 const books=['','7/74/NLC511-027032013020145-14829_營造法式_第1卷.pdf',
  '0/08/NLC511-027032013020145-14830_營造法式_第2卷.pdf',
  '0/0e/NLC511-027032013020145-14831_營造法式_第3卷.pdf']
 const page=(book,pdfPage,label)=>`<div><a href="${scan+books[book]}#page=${pdfPage}" target="_blank" rel="noopener">${label} ${icon('open_in_new')}</a></div>`
 const source=(url,label,quote,translation,edition='')=>`<blockquote><a href="${url}" target="_blank" rel="noopener">出處 · Source · ${label} ${icon('open_in_new')}</a><div lang="en">${translation}</div><div lang="zh-Hant">${quote}</div>${edition}</blockquote>`
 const plate=(url,label)=>`<a href="${scan+url}" target="_blank" rel="noopener">圖樣 · Drawing · ${label} ${icon('open_in_new')}</a>`
 let intro,reading
 if(key==='postJoint'){
  intro=`<p lang="en">Volume 4 of the Yingzao Fashi describes two ways to support an upper floor’s corner post. In one, the split foot of the post fits over a single wooden block. In the other, three blocks wrap around the corner and the post slots into a timber just inside them.</p>
   <p lang="zh-Hant">《營造法式》卷四〈平坐〉記載了兩種承托上層柱子的做法。看樓閣的轉角，叉柱造把柱腳分成兩岔，跨在一個木枓上。纏柱造把三個木枓排在柱外，圍著轉角，柱腳則插入內側的橫木。</p>`
  reading=source(wiki+'第四卷#平坐','卷四 · 平坐','若叉柱造，即每角用櫨枓一枚，其柱根叉於櫨枓之上。',
   'For forked posts, use one bearing block at each corner and seat the forked foot over it.',
   page(1,166,'1933 年版第 1 冊第 92 頁 · 1933 edition, book 1, p. 92'))
 }else if(key==='jumps'){
  intro=`<p lang="en">What holds up the part of the roof that extends past the columns? Volume 4 of the Yingzao Fashi describes wooden arms that reach out from each column in steps. Count the red arms below. Each step carries the beam under the roof edge farther out.</p>
   <p lang="zh-Hant">屋簷伸出柱外，靠什麼托住？《營造法式》卷四記載，柱頭上的木臂一層層向外伸，每伸出一步就叫一「跳」。數一數圖中的紅色木臂，跳數越多，托住屋簷的梁就離柱子越遠。</p>`
  reading=source(wiki+'第四卷#總鋪作次序','卷四 · 總鋪作次序','凡鋪作自柱頭上櫨枓口內出一栱或一昂皆謂之一跳。',
   'Each bracket arm or inclined lever projecting from the block atop a column counts as one step.',
   page(1,162,'1933 年版第 1 冊第 88 頁 · 1933 edition, book 1, p. 88'))+
   plate('b/ba/NLC511-027032013020145-14833_營造法式_第6卷.pdf#page=68','鋪作轉角正樣')
 }else if(key==='infill'){
  intro=`<p lang="en">Under the eaves, a short stretch of wall fills the gap between two groups of wooden brackets. The Yingzao Fashi explains how to fit boards into grooves in Volume 7 and how to plaster the wall in Volume 13. The model adds Open so you can see the frame behind it.</p>
   <p lang="zh-Hant">屋簷下，兩組斗栱之間的小段牆叫「栱眼壁」。《營造法式》卷七講木版怎麼嵌進槽裡，卷十三講泥壁怎麼分層抹上去。模型另設「敞開」，方便看清牆後的木架。</p>`
  reading=source(wiki+'第七卷#:~:text=造栱眼壁版','卷七 · 栱眼壁版','隨其曲直安版於池槽之內。',
   'Fit the boards into the grooves, following their curves and straight edges.',
   page(2,68,'1933 年版第 2 冊第 65 頁 · 1933 edition, book 2, p. 65'))+
   source(wiki+'第十三卷#:~:text=若栱眼壁','卷十三 · 泥作','若栱眼壁隻用粗、細泥各一重。',
   'For bracket infill, apply one coat each of coarse and fine plaster.',
   page(3,66,'1933 年版第 3 冊第 63 頁 · 1933 edition, book 3, p. 63'))
 }else if(key==='tiers'){
  intro=`<p lang="en">Even a single storey can have several rows of eaves. The three pavilions below have the same columns. Only the number of roof edges above them changes. Volume 5 of the Yingzao Fashi also describes a roof that wraps around a building between floors. The model counts only the tiers at the top.</p>
   <p lang="zh-Hant">一層樓也可以有好幾圈屋簷。圖中三座亭子的柱子一樣高，從左到右，屋簷從一圈增到三圈。《營造法式》卷五另有「纏腰」的做法，指樓層之間繞屋一圈的屋簷。模型只計頂層的簷數。</p>`
  reading=source(wiki+'第五卷#:~:text=其副階或纏腰','卷五 · 舉折','其副階或纏腰並二分中舉一分。',
   'For a surrounding gallery or a roof between floors, raise the roof one unit for every two units of horizontal run.',
   page(2,22,'1933 年版第 2 冊第 19 頁 · 1933 edition, book 2, p. 19'))+
   plate('4/4c/NLC511-027032013020145-14851_營造法式_第7卷.pdf#page=35','副階')
 }else{
  const song=cfg.model==='song'
  intro=song?`<p lang="en">Volume 14 of the Yingzao Fashi describes three ways to paint wooden beams. Each starts with a background colour — blue, red or green — that determines the colours of the flowers and borders. In the reconstructions below, look at the border. On blue it’s red. On red it can be blue or green.</p>
   <p lang="zh-Hant">《營造法式》卷十四〈五彩遍裝〉記載了三種彩畫配色，按花紋的底色分為青地、紅地和綠地。每種底色都有相應的花色和邊飾。看圖中同一朵花，青地上配紅邊，換成紅地，邊飾就改用青色或綠色。下圖是依書中配色重繪的梁上花紋。</p>`:
   `<p lang="en">Volume 7 of the Qing court building manual lists materials for painting wooden beams. For gilded work it specifies gold leaf and the oil that holds it in place. Compare the outlines in our two reconstructions. One picks out the flowers in gold, the other in dark ink.</p>
   <p lang="zh-Hant">清代《內庭工程做法》卷七列出了梁枋彩畫所需的材料。金琢墨的清單裡有金箔和貼金油，煙琢墨則用墨線勾出花紋。下圖重繪了這兩種做法，試著比較花瓣邊緣的金線和墨線。</p>`
  reading=song?source(wiki+'第十四卷#:~:text=間裝之法','卷十四 · 五彩遍裝','青地上華文以赤黃紅綠相間，外棱用紅疊暈。',
   'On blue, alternate red, yellow, scarlet and green in the flowers. Shade the outer edges in bands of red.',
   page(3,83,'1933 年版第 3 冊第 80 頁 · 1933 edition, book 3, p. 80'))+
   plate('7/76/NLC511-027032013020145-14852_營造法式_第8卷.pdf#page=49','彩畫'):
   source(qingSource('courtPaint').url,'內庭工程做法 · 七 · 彩畫','紅金伍帖，黃金伍帖，貼金油壹兩陸錢。',
    'Five booklets each of red and yellow gold leaf, with one liang and six qian of gilding oil.')
 }
 return `<div class="concept-notes">${intro}${gallery}${reading}</div>`
}
