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
    const start=shop.inventory.length
    const [z,y]=inner[i],height=1.3*t-.2*i
    const bottom=base+y-height
    box(['六架梁','四架梁','月梁'][i],'ox',x,bottom+height/2,0,t-.2*i,height,2*(diameter-z))
    if(i)for(const s of signs)post('瓜柱','wood',x,low,s*z,d*.8,bottom-low,'cube')
    shop.tagSince(start,'run',i)
    low=base+y
   }
   continue
  }
  const thickness=d+.2,bh=thickness+.2,bearing=base+front[1]
  box(rounded?'四架梁':'五架梁','ox',x,bearing-bh/2,(rear[0]+front[0])/2,thickness,bh,front[0]-rear[0]+2*diameter)
  const start=shop.inventory.length
  const middle=base+inner[1][1],capH=Math.min(bh-.2,(middle-bearing)*.85)
  for(const i of [1,inner.length-2]){
   post('瓜柱','red',x,bearing,inner[i][0],d*.8,middle-capH-bearing,'cube')
  }
  box(rounded?'月梁':'三架梁','ox',x,middle-capH/2,(rear[0]+front[0])/2,d,capH,inner.at(-2)[0]-inner[1][0]+2*diameter)
  shop.tagSince(start,'run',1)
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
 const roof=gableCover(shop,curve,end,raf,rounded)
 // Return the front slope intersection for an attached gallery.
 const join=y=>{
  const v=roof.geometry.attributes.position
  const last=v.count/5-1
  for(let j=last;j>0&&v.getZ(j)>0;j--){
   if(v.getY(j-1)<=y)continue
   const f=Math.max(0,(y-v.getY(j))/(v.getY(j-1)-v.getY(j)))
   return v.getZ(j)+f*(v.getZ(j-1)-v.getZ(j))
  }
  return 0
 }
 return {w,d:depth,projection:eave,join}
}

function gableCover(shop,curve,end,r,rounded){
 const {layer,beam,sweep,sheet}=shop
 const along=(x,h)=>curve.map(([z,y])=>V(x,y+h,z))
 // Use the same arc-length stations as TubeGeometry for the roof skin.
 const profile=new T.CatmullRomCurve3(along(0,0)),segments=curve.length*8
 const n=Math.ceil(end/(2*r))
 layer('rafters')
 for(let i=-n;i<=n;i++)sweep('椽','wood',along(i*end/n,-.85*r),r/2,segments)
 layer('roof')
 const roof=sheet('瓦面','ochre',(u,t)=>{
  const v=profile.getPointAt(t)
  v.x=(u*2-1)*end
  return v
 },4,segments)
 for(const s of signs)sweep('博風板','ox',along(s*end,0),r)
 for(const [z,y] of [curve[0],curve.at(-1)])beam('連檐','red',V(-end,y,z),V(end,y,z),r,r)
 const tiles=Math.ceil(end/.46)
 for(let i=-tiles;i<=tiles;i++){
  const path=along(i*end/tiles,.035)
  sweep('筒瓦','glaze',path,.095,segments)
  for(const p of [path[0],path.at(-1)])beam('瓦當','glaze',p,p.clone().add(V(0,0,Math.sign(p.z)*.12)),.24,.24,true)
 }
 if(!rounded){
  const [z,y]=curve.reduce((best,p)=>p[1]>best[1]?p:best)
  beam('正脊','ochre',V(-end,y+.18,z),V(end,y+.18,z),.48,.44)
 }
 return roof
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
 const firstMember=shop.inventory.length
 const {layer,post,box,beam,sheet,sweep,outline}=shop
 const u=c.frameRule?c.bayWidth/10:c.doukou/2.5
 const base=c.frameRule?.74:2.5*u,top=base+(c.frameRule?6.15:6.7)*u
 const half=2.35*u,radius=3.6*u,deck=half+.53*u
 const run=8*u,bays=c.galleryBays,length=bays*run
 const start=-bounds.w*.68,wall=bounds.d+bounds.projection
 const corner=wall+length,bend=c.returnWing===2
 const path=(leg,x,h,t)=>leg?V(start+t,h,corner+x):V(start-x,h,wall+t)
 const roofY=x=>top+u*(2.36-2.15*Math.abs(x)/radius+.32*(x/radius)**2)
 for(let leg=0;leg<c.returnWing;leg++){
  const turn=bend&&!leg,last=!turn
  const at=(x,h,t)=>path(leg,x,h,t)
  // Both runs share a diagonal section through the two corner posts.
  const from=x=>leg?-x:0,to=x=>length+(turn?x:0)
  const along=(name,color,x,y,w,h,round=false)=>beam(name,color,at(x,y,from(x)),at(x,y,to(x)),w,h,round)
  layer('stone')
  const first=leg?deck:c.frameRule?0:.75*u,end=length+deck
  for(const [y,h,w,col] of [[.43,.86,deck-.13*u,'shade'],[.93,.14,deck,'light']])
   box('台明',col,...at(0,y*base,(first+end)/2).toArray(),2*w,h*base,end-first,leg*Math.PI/2)
  if(last){
   const steps=Math.ceil(base/(.32*u))
   for(let j=0;j<steps;j++){
    const h=base*(steps-j)/steps
    box('踏步','light',...at(0,h/2,end+(j+.5)*.65*u).toArray(),2*half,h,.65*u,leg*Math.PI/2)
   }
  }
  layer('frame')
  const profile=c.galleryPost?'cube':'round',paint=c.galleryPaint?'jade':'red'
  const seatPaint=c.galleryPaint?'jade':'ox'
  function column(x,t){
   post('柱礎','shade',...at(x,base,t).toArray(),.86*u,.26*u,profile)
   post('廊柱',paint,...at(x,base+.26*u,t).toArray(),.62*u,top-base-.26*u,profile)
   for(const y of [base+.27*u,top-1.14*u])post('柱箍','ox',...at(x,y,t).toArray(),.65*u,.11*u,profile)
  }
  function panel(x,a,b,outer){
   const left=a+.31*u,right=b-.31*u,width=right-left
   const bar=(name,col,y,h,d)=>beam(name,col,at(x,y,left),at(x,y,right),d,h)
   for(const sign of signs){
    const pts=[[0,0],[1.55,0],[1.43,-.16],[.92,-.24],[.59,-.48],[.45,-.76],[0,-.76]]
    outline('雀替','jade',pts.map(([t,h])=>[t*sign*u,h*u]),.29*u,...at(x,top-.8*u,sign>0?a:b).toArray(),leg?0:-Math.PI/2)
   }
   // The bands follow the clear opening. Only their end posts reach
   // the floor, leaving the route through the corner unobstructed.
   function fret(name,y,h,low){
    const n=Math.max(2,Math.round(width/(1.5*u))),step=width/n
    const rail=.095*u
    for(const f of [0,.5,1])bar(name,'rail',y+h*f,rail,.13*u)
    for(let j=0;j<n;j++){
     const t=left+(j+.5)*step
     for(const sign of signs)post(name,'rail',...at(x,y+(sign>0?h/2:0),t+sign*step*.21).toArray(),rail,h/2,'cube')
     if(j)post(name,'red',...at(x,low?base:y,left+j*step).toArray(),.125*u,low?1.35:h,'cube')
    }
   }
   if(c.gallerySeat===2||outer&&c.gallerySeat===1){
    bar('坐凳板',seatPaint,base+1.45,.2,.65)
    fret('坐凳欄杆',base+.31,1.04-.05*u,true)
   }
   if(c.galleryLattice)fret('倒掛楣子',top-1.62*u,.76*u,false)
  }
  // The two outer sides each have one extra post at the turn. The
  // outgoing run reuses the two shared posts on the diagonal.
  for(const s of signs){
   const x=s*half,stations=[from(x)]
   if(leg&&s>0)stations.push(half)
   for(let j=1;j<bays;j++)stations.push(j*run)
   if(turn&&s>0)stations.push(length-half)
   stations.push(to(x))
   for(const [i,t] of stations.entries()){
    if(i||!leg)column(x,t)
    if(i)panel(x,stations[i-1],t,s>0)
   }
  }
  for(let i=leg?1:0;i<=bays;i++){
   const station=x=>i===bays?to(x):i*run
   beam('廊梁','blue',at(-half,top-.24*u,station(-half)),at(half,top-.24*u,station(half)),.45*u,.48*u)
   post('瓜柱','red',...at(0,top,i*run).toArray(),.36*u,1.55*u,'cube')
  }
  if(bend){
   const t=leg?half:length-half
   beam('廊梁','blue',at(-half,top-.24*u,t),at(half,top-.24*u,t),.45*u,.48*u)
  }
  for(const s of signs){
   along('廊枋','deep',s*half,top-.4*u,.4*u,.8*u)
   along('彩畫','gold',s*(half+.205*u),top-.62*u,.025*u,.04*u)
   const gap=roofY(half)-top-.785*u
   along('墊板','blue',s*half,top+gap/2,.31*u,gap)
   along('檐桁','ox',s*half,roofY(half)-.56*u,.45*u,.45*u,true)
  }
  along('脊桁','ox',0,roofY(0)-.56*u,.5*u,.5*u,true)
  // Extend the gallery just under the main covering. Each longitudinal
  // tile row meets the actual front slope at its own elevation.
  const startRoof=x=>leg?from(x):bounds.join?bounds.join(roofY(x))-wall-.23*u:-.8*bounds.projection
  const endRoof=x=>to(x)+(last?1.15*u:0)
  const skin=(x,t,h=0)=>at(x,roofY(x)+h,startRoof(x)*(1-t)+endRoof(x)*t)
  // At the house the ridge extends farther back than the eaves. Invert
  // the actual tiled boundary at each rafter station, allowing for the
  // tube radius. Use the same lateral samples as the triangulated skin.
  const strips=32
  const boundary=Array.from({length:strips+1},(_,i)=>startRoof(radius*i/strips))
  function coveredWidth(t){
   if(leg)return radius
   const limit=t-.115*u
   const i=boundary.findIndex(z=>z>limit)
   if(i<0)return radius
   if(!i)return 0
   return Math.max(0,radius*(i-1+(limit-boundary[i-1])/(boundary[i]-boundary[i-1]))/strips-.115*u)
  }
  layer('rafters')
  const firstRafter=leg?-6:Math.ceil((boundary[0]+.115*u)*14/run)
  for(let j=firstRafter;j<=bays*14+6;j++){
   const t=j*run/14
   const width=Math.min(radius-.07*u,coveredWidth(t))
   if(last&&t+.115*u>endRoof(0))continue
   for(const s of signs){
    const limit=leg?.17*u-t:turn?t-length+.17*u:-radius
    const lo=s<0?0:Math.max(0,limit),hi=s<0?Math.min(width,-limit):width
    if(hi-lo<.08*u)continue
    sweep('廊椽','wood',samples(6,f=>{
     const x=s*(lo+f*(hi-lo))
     return at(x,roofY(x)-.23*u,t)
    }),.11*u)
   }
  }
  if(turn)for(const s of signs)beam('角梁','ox',skin(0,1,-.28*u),skin(s*radius,1,-.28*u),.32*u,.34*u)
  layer('roof')
  sheet('瓦面','roof',(f,t)=>skin((2*f-1)*radius,t),2*strips,2)
  if(!leg&&bounds.join)for(const s of signs){
   const valley=samples(36,f=>skin(s*radius*f,0,.065*u))
   sweep('溝瓦','cap',valley,.125*u)
  }
  for(const s of signs){
   const x=s*radius
   beam('連檐','red',skin(x,0,-.18*u),skin(x,1,-.18*u),.19*u,.36*u)
   if(turn)sweep('垂脊','cap',samples(14,t=>skin(x*t,1,.06*u)),.15*u)
  }
  for(let i=-11;i<=11;i++){
   const x=i*radius/11
   sweep(i?'筒瓦':'正脊','cap',samples(3,t=>skin(x,t,i?.035*u:.13*u)),u*(i?.1:.22))
  }
  if(last){
   const end=endRoof(0)
   const profile=[[-half,top],[half,top],...samples(24,t=>{
    const x=(1-2*t)*half
    return [x,roofY(x)-.06*u]
   })]
   outline('山花','gable',profile,.14*u,...at(0,0,end-.18*u).toArray(),leg?Math.PI/2:0)
   for(const s of signs)sweep('博風板','ox',samples(12,f=>skin(s*radius*f,1,-.08*u)),.16*u)
  }
 }
 shop.tagSince(firstMember,'gallery',true)
}
