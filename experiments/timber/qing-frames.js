// Section coordinate pairs are [depth, elevation at purlin centre] in chi.
// Preserve the asymmetry of a front veranda instead of mirroring the ridge.
function minorSection(c){
 const L=c.bayWidth,n=c.minorPurlins,k=L/10
 // Vol. 8, two equal crown purlins separated by three diameters.
 if(c.frameRule===3){
  const h=.8*L,d=.07*L,r=c.bodyDepth/2,gap=1.5*d,run=(r-gap)/2
  const outer=r+c.porchRun,scale=c.slopeScale/100
  const y=h+.5*c.porchRun*scale
  const left=[[-r,y],[-r+run,y+.6*run*scale],[-gap,y+1.3*run*scale]]
  const inner=[...left,...left.slice().reverse().map(([z,y])=>[-z,y])]
  return {h,d,diameter:d,inner,section:[[-outer,h],...inner,[outer,h]],rounded:true,run}
 }
 const [h,d]=({4:[.7,.05],5:[.7,.05],6:[.75,.06],7:[.8,.07]})[n].map(r=>r*L)
 const run=c.minorRun
 const rise=run*c.slopeScale/100
 const rounded=n===4,porch=n>=6,back=n===7
 const main=rounded?[-2,-.4,.4,2]:[-2,-1,0,1,2]
 const slopes=porch?[.7,.9]:[.5,.7]
 const shift=porch&&!back?-.5:0
 const section=main.map(i=>{
  const up=rounded?(2-Math.abs(i))*.5:Math.min(1,2-Math.abs(i))*slopes[0]+Math.max(0,1-Math.abs(i))*slopes[1]
  return [(i+shift)*run,h+(up+(porch?.5:0))*rise]
 })
 const inner=section.slice()
 if(porch)section.push([(3+shift)*run,h])
 if(back)section.unshift([-3*run,h])
 const diameter=n===7?.73*k:.6*k
 return {section,inner,h,d,diameter,rounded,porch,back,run}
}

function minorBuilding(shop,c){
 const {layer,post,box,beam,sheet,sweep,outline}=shop
 const L=c.bayWidth,n=c.frontBays,k=L/10
 const {section,inner,h,d,diameter,rounded,porch,back}=minorSection(c)
 const eight=c.frameRule===3
 const w=L*n/2,depth=section.at(-1)[0],eave=h*.3
 const base=.74,flush=c.minorGable===0,end=w+(flush?0:eave)
 const grid=Array.from({length:n+1},(_,i)=>-w+i*L)
 layer('stone')
 box('台明','stone',0,base/2,0,2*(w+eave),base,2*(depth+eave))
 for(let i=0;i<3;i++)box('踏步','light',0,base*(i+1)/6,depth+eave+(2.5-i)*.5,L*.72,base*(i+1)/3,.5)
 layer('frame')
 const [rear,front]=[inner[0],inner.at(-1)]
 for(const x of grid){
  for(const [z,y] of section){
   const outer=Math.abs(z)===depth
   if(!outer&&z!==rear[0]&&z!==front[0])continue
   post('柱礎','stone',x,base-.08,z,1.7*d,.22)
   post(outer?'檐柱':'金柱','red',x,base,z,outer?d:d+(eight?.2:.1),y)
  }
  for(const [z,y] of [rear,front]){
   if(Math.abs(z)===depth)continue
   beam('抱頭梁','rail',V(x,base+h-.3,z),V(x,base+h-.3,Math.sign(z)*depth),d,d+.2)
  }
  if(eight){
   const t=d+.4
   let low=base
   for(let i=0;i<3;i++){
    const [z,y]=inner[i],height=1.3*t-.2*i
    const bottom=base+y-height
    box(['六架梁','四架梁','月梁'][i],'ox',x,bottom+height/2,0,t-.2*i,height,2*(diameter-z))
    if(i)for(const s of signs)post('瓜柱','wood',x,low,s*z,d*.8,bottom-low,'cube')
    low=base+y
   }
   continue
  }
  const thickness=d+.2,bh=thickness+.2,bearing=base+front[1]
  box(rounded?'四架梁':'五架梁','ox',x,bearing-bh/2,(rear[0]+front[0])/2,thickness,bh,front[0]-rear[0]+2*diameter)
  const middle=base+inner[1][1],capH=Math.min(bh-.2,(middle-bearing)*.85)
  for(const i of [1,inner.length-2]){
   post('瓜柱','red',x,bearing,inner[i][0],d*.8,middle-capH-bearing,'cube')
  }
  box(rounded?'月梁':'三架梁','ox',x,middle-capH/2,(rear[0]+front[0])/2,d,capH,inner.at(-2)[0]-inner[1][0]+2*diameter)
  if(!rounded)post('脊瓜柱','red',x,middle,inner[2][0],d*.8,base+inner[2][1]-middle,'cube')
 }
 for(const [z,y] of section){
  const name=Math.abs(z)===depth?'檐桁':!rounded&&z===inner[2][0]?'脊桁':'金桁'
  beam(name,'ox',V(-end,base+y+diameter/2,z),V(end,base+y+diameter/2,z),diameter,diameter,true)
 }
 for(const [z,y] of [rear,front]){
  box('檐枋','red',0,base+y-d/2,z,w*2,d,d-.12)
  box('墊板','jade',0,base+y-.08,z,w*2,.12,d)
 }
 if(c.enclosure){
  layer('screens')
  for(const s of signs){
   const z=s<0?rear[0]:front[0],y=s<0?rear[1]:front[1]
   for(let i=0;i<n;i++){
    qingPanel(shop,(u,v,b)=>V(grid[i]+L/2+u,base+v,z+s*b),0,L-d,y-d,c.enclosure,i===Math.floor(n/2))
   }
   const t=eight?d+.42:d+.33
   box('山牆',c.enclosure===3?'shade':'gable',s*w,base+h/2,0,t,h,depth*2)
   const profile=[[-depth,h],[depth,h],...section.slice().reverse().map(([z,y])=>[z,y+diameter])]
   outline('山尖','shade',profile,t,s*w,base,0,-Math.PI/2)
  }
 }
 const raf=.3*diameter
 const points=section.map(([z,y])=>[z,base+y+diameter+raf])
 const curve=[]
 for(let i=0;i<points.length;i++){
  const [z,y]=points[i]
  if(i===0||i===points.length-1){
   const sign=i?1:-1
   if(!i)curve.push([z-eave,y-eave*.35])
   curve.push([z,y])
   if(i)curve.push([z+sign*eave,y-eave*.35])
  }else{
   curve.push([z,y])
   if(rounded&&i===points.length/2-1)for(let j=1;j<12;j++){
    const t=j/12
    curve.push([z+(points[i+1][0]-z)*t,y+Math.sin(Math.PI*t)*.35*k])
   }
  }
 }
 gableCover(shop,curve,end,raf,rounded)
 return {w,d:depth,projection:eave}
}

function gableCover(shop,curve,end,r,rounded){
 const {layer,beam,sweep,sheet}=shop
 const along=(x,h)=>curve.map(([z,y])=>V(x,y+h,z))
 const n=Math.ceil(end/(2*r))
 layer('rafters')
 for(let i=-n;i<=n;i++)sweep('椽','wood',along(i*end/n,-r/2),r/2)
 layer('roof')
 sheet('瓦面','ochre',(u,t)=>{
  const [z,y]=curve[Math.round(t*(curve.length-1))]
  return V((u*2-1)*end,y,z)
 },4,curve.length-1)
 for(const s of signs)sweep('博風板','ox',along(s*end,0),r)
 for(const [z,y] of [curve[0],curve.at(-1)])beam('連檐','red',V(-end,y,z),V(end,y,z),r,r)
 const tiles=Math.ceil(end/.46)
 for(let i=-tiles;i<=tiles;i++){
  const path=along(i*end/tiles,.035)
  sweep('筒瓦','glaze',path,.095)
  for(const p of [path[0],path.at(-1)])beam('瓦當','glaze',p,p.clone().add(V(0,0,Math.sign(p.z)*.12)),.24,.24,true)
 }
 if(!rounded){
  const [z,y]=curve.reduce((best,p)=>p[1]>best[1]?p:best)
  beam('正脊','ochre',V(-end,y+.18,z),V(end,y+.18,z),.48,.44)
 }
}

// Vol. 21, central posts and suspended lotus posts. The carved ends,
// gate leaves, roof profiles and colours are geometric interpretations.
function flowerGate(shop,c){
 const {layer,box,post,beam,put}=shop
 const L=c.bayWidth,h=1.4*L,d=L/10,run=c.minorRun,w=L/2,base=.6
 layer('stone')
 box('台明','stone',0,base/2,0,L+4,base,run*2+4)
 layer('frame')
 const y=h+base,z=run
 for(const s of signs){
  const x=w*s
  post('柱礎','shade',x,base,0,1.5*d,.4,'cube')
  post('中柱','red',x,base,0,d,h,'cube')
  const shoulder=y-run*.5
  box('穿插枋','jade',x,shoulder-.42,0,d*.7,.84,2*run+1.2)
  for(const a of signs){
   const foot=shoulder-h/3
   post('垂蓮柱','red',x,foot,a*z,d*.6,h/3)
   put('蓮瓣','gold',V(x,foot,a*z),stock.ball,[d*.8,d*.94,d*.8])
   for(let j=0;j<8;j++)put('蓮瓣','rail',V(x+.33*d*Math.cos(j*Math.PI/4),foot-.14*d,a*z+.33*d*Math.sin(j*Math.PI/4)),stock.ball,[.25*d,.62*d,.25*d])
  }
 }
 for(const a of signs)box('檐枋','blue',0,y-run*.5-.4,a*z,L,.8,.5)
 box('脊額枋','red',0,y-(d-.2)/2,0,L,d-.2,d-.4)
 for(const a of [-1,0,1])beam(a?'檐桁':'脊桁','ox',V(-w-1,y+.3-Math.abs(a)*run*.5,a*z),V(w+1,y+.3-Math.abs(a)*run*.5,a*z),.6,.6,true)
 if(c.gateDoors){
  layer('screens')
  const width=(L-d)/2,angle=c.gateOpen*Math.PI/180
  for(const s of signs){
   const x=s*width
   box('門扇','ox',x-s*width/2*Math.cos(angle),base+4*d,-width/2*Math.sin(angle),width,8*d,.18,s*-angle)
   post('門軸','red',x,base,0,.25,8*d)
  }
 }
 gableCover(shop,[-1.5,-1,0,1,1.5].map(t=>[run*t,y+.78-Math.abs(t)*run*.5]),w+1,.18,false)
 return {w,d:run,projection:run*.5}
}

// Return galleries are separate lower frames. The two runs meet at a
// diagonal valley, not overlapping rectangular roof planes.
function qingGallery(shop,c,bounds){
 const {layer,post,box,beam,sheet,sweep}=shop
 const unit=c.frameRule?c.bayWidth/10:c.doukou/2.5
 const radius=2.7*unit,run=8*unit,half=radius*.72,top=8*unit
 const start=-(bounds.w*.68),wall=bounds.d+bounds.projection
 const bays=c.galleryBays,corner=wall+bays*run
 const path=(leg,x,h,t)=>leg?V(start+t,h,corner+x):V(start-x,h,wall+t)
 for(let leg=0;leg<c.returnWing;leg++){
  const length=bays*run
  layer('stone')
  const pos=path(leg,0,.28,leg?(length+radius)/2:length/2)
  box('台明','stone',...pos.toArray(),2*radius,.56,leg?length-radius:length+radius*2,leg*Math.PI/2)
  layer('frame')
  for(let i=0;i<=bays;i++)for(const s of signs){
   if(leg&&i===0)continue
   const {x,z}=path(leg,s*half,0,i*run)
   post('廊柱','red',x,.56,z,.49*unit,top-.56)
   if(s===1){
    beam('廊梁','blue',path(leg,-half,top,i*run),path(leg,half,top,i*run),.46*unit)
    post('瓜柱','wood',...path(leg,0,top,i*run).toArray(),.4*unit,unit,'cube')
   }
  }
  for(const s of [-1,0,1])beam(s?'檐桁':'脊桁','ox',path(leg,s*half,top+(s?0:unit),0),path(leg,s*half,top+(s?0:unit),length),.46*unit,.46*unit,true)
  layer('roof')
  const point=(x,t)=>path(leg,x*radius,top+unit*(1.5-1.25*Math.abs(x)),leg?-x*radius*(1-t)+(length+radius)*t:
   (length+(c.returnWing===2?x*radius:radius))*t)
  sheet('瓦面','roof',(u,t)=>point(u*2-1,t),20,2)
  for(let i=-14;i<=14;i++)sweep(i?'筒瓦':'正脊','cap',samples(3,t=>point(i/14,t)),unit*(i?.075:.2))
 }
}
