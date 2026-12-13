// Song XIV, 五彩遍裝 and 間裝之法. Units in chi, grounds and edging
// follow the text. These sRGB swatches are display interpretations.
const songGrounds=[
 {name:'青地 · Blue',ground:'#21537b',edge:['#8e2e22','#d04932','#ff9270'],petals:['#f5c45a','#d9462c','#65be8b'],heart:'#943428'},
 {name:'朱地 · Vermilion',ground:'#a32e22',edge:['#183d67','#23808f','#97ded1'],petals:['#55b994','#338fc2'],heart:'#f04429'},
 {name:'綠地 · Green',ground:'#166456',edge:['#153773','#a33126','#ecaa53'],petals:['#fabb54','#da4235','#428fcc'],heart:'#af302b'}
]
function songBorder(grade,kind){
 const edge=fenInCun(grade)/10*(kind==='beam'?2:1)
 return {border:edge,clear:edge*2/3}
}
// 工程做法 59 上, 斗科單昂, 金琢墨. 貼金油 per set in qian.
// Do not extrapolate to other configurations or use quantity as a hue.
const goldOil=[1.08,2.42,4.32,6.78,9.74,13.28,17.34,21.96,27.2,32.82,39.06]
function qingOil(c){
 if(c.model!=='qing'||c.frameRule||compactQing(c)||!c.brackets||c.bracketJumps!==1||c.paintRule!==0)return null
 return goldOil[2*(c.doukou-1)]??null
}
const qingGrounds=[
 {name:'金琢墨 · Gilded',ground:'#154980',edge:['#172631','#ecaa38','#ffdd74'],petals:['#299c80','#82dbc3'],heart:'#ffcd54'},
 {name:'煙琢墨 · Ink',ground:'#186358',edge:['#0c292c','#327699','#91c8d2'],petals:['#80c2c0','#286596'],heart:'#172632'}
]
const songBlocks=['lu','lu-corner','jiao','san']
const songArms=['hua','nidao','ling','xia','pizhu','platform-hua','huatou']
const qingTies=['小額枋','大額枋','平板枋','正心枋','老檐枋','天花枋','檐枋','金枋','挑檐枋','穿插枋','脊額枋','廊枋','廊梁','承重梁','抱頭梁','月梁']
function paintKind(mesh,c){
 const id=mesh.name.split(' · ')[0]
 if(c.model==='qing'){
  if(['柱頭科','平身科','角科'].includes(mesh.parent.userData.collection))
   return ['大斗','槽升','三才升','十八斗'].includes(id)?'block':'arm'
  if(id==='彩畫'&&mesh.material===materials.deep)return 'beam'
  if(qingTies.includes(id)||id.endsWith('架梁'))return 'beam'
 }else{
  const part=(mesh.userData.part||id).replace(/^(xia|pizhu)-\d+$/,'$1')
  if(songBlocks.includes(part))return 'block'
  if(songArms.includes(part))return 'arm'
  if(['beam','lan'].includes(part)||mesh.name==='cube · deep'&&/梁栿|闌額|橑檐方|柱頭方/.test(mesh.parent.name))return 'beam'
 }
}
function paintScheme(c,kind){
 if(c.model==='song')return {...songGrounds[c.paintRule],...songBorder(c.grade,kind)}
 // The Qing schedules identify materials, not graphic proportions.
 const ink=c.paintRule===1,style=qingGrounds[+ink]
 return {...style,ground:kind==='beam'?style.ground:ink?'#264b76':'#166052'}
}
