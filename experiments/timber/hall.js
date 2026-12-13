// 工程做法 I, XXVIII–XXIX. Nominal dimensions in chi. Front faces +Z.
function hallParts(cun,center,options={}){
 const {frontBays=5,bayTaper=1,purlins=9,postHeight=70,projectionUnits=30}=options
 const u=cun/10,pitch=11*u,runs=(purlins-1)/2
 const bays=Array.from({length:frontBays},(_,i)=>center-Math.min(bayTaper,Math.abs(i-(frontBays-1)/2)))
 const half=bays.reduce((a,b)=>a+b)*pitch/2
 const xs=[-half]
 for(const n of bays)xs.push(xs.at(-1)+pitch*n)
 // Keep a positive ridge on narrow plans and whole bracket intervals on the returns.
 const halfDepth=frontBays===3?runs+2:2*runs
 const pyramid=options.roofForm===2
 const step=pyramid?half/4:halfDepth*pitch/runs
 const inner=halfDepth-2
 const stations=[-halfDepth,-inner,...(inner>=4?[-2,2]:[0]),inner,halfDepth]
 return {u,pitch,step,bays,xs,zs:pyramid?xs:stations.map(n=>n*pitch),runs:pyramid?4:runs,half,depth:pyramid?2*half:2*halfDepth*pitch,
  height:postHeight*u,eave:projectionUnits*u,options}
}

function qingBrackets(shop,u,seat,jumps=3){
 const {layer,put,box,outline}=shop
 const cache=new Map()
 // Local horizontal coordinates along the eaves and out from the wall.
 function bracket(x,z,angle,kind){
  layer(kind)
  const at=(a,y,b)=>V(a*u,y*u,b*u).applyAxisAngle(V(0,1,0),angle).add(V(x,seat,z))
  function block(name,a,y,b,w,h,d){
   const m=box(name,'jade',...at(a,y,b).toArray(),w*u,h*u,d*u,angle)
   const key='block'+w
   if(!cache.has(key))cache.set(key,new T.CylinderGeometry(.707,.47,1,4,1,false,Math.PI/4))
   put(name+'底','deep',at(a,y-h*.53,b),cache.get(key),[w*u,h*.48*u,d*u]).rotation.y=angle
   return m
  }
  function profile(name,c,pts,w,y,b,turn=0){
   const key=name+turn
   const pos=at(0,y,b)
   if(!cache.has(key)){
    const m=outline(name,c,pts.map(([a,h])=>[a*u,h*u]),w*u,...pos.toArray(),angle+turn)
    cache.set(key,m.geometry)
   }else put(name,c,pos,cache.get(key)).rotation.y=angle+turn
  }
  function arm(name,y,b,len,h){
   const l=len/2
   profile(name,'blue',[[-l,h],[l,h],[l,.56*h],[l-.38,.29*h],[l-1,0],[1-l,0],[.38-l,.29*h],[-l,.56*h]],b?1:1.24,y,b)
   for(const s of signs)block(b?'三才升':'槽升',s*(l-.65),y+h+.26,b,1.3,.78,b?1.48:1.72)
   box('彩畫','gold',...at(0,y+.66*h,b+.52).toArray(),(len-1)*u,.12*u,.25*u,angle)
  }
  block('大斗',0,1.32,0,4,1.8,3)
  // Each projection adds one transverse arm course. Profiles are schematic.
  const delta=(jumps-3)*2.3,reach=3*jumps
  for(let i=1;i<=jumps;i++){
   const y=2+(i-1)*2.3,k=i*3
   profile(['','單翹','頭昂','二昂','三昂'][i],'jade',[[-k-1,2],[k+.85,2],[k+1.65,i===1?.5:-.72],[k+.7,0],[-k,0]],1,y,0,-Math.PI/2)
   block('十八斗',0,y+2.27,k,1.48,.8,1.8)
   if(i<jumps)block('十八斗',0,y+2.27,-k,1.48,.8,1.8)
   if(i<jumps)arm(i===1?'正心瓜拱':'正心萬拱',y,0,i===1?6.2:9.2,2)
   if(i>1)for(const s of signs)arm('單才瓜拱',y+.44,s*(k-3),6.2,1.4)
  }
  for(let i=1;i<jumps;i++)for(const s of signs)
   arm('單才萬拱',4.74+2.3*i,s*i*3,9.2,1.4)
  arm('廂拱',9.34+delta,reach,7.2,1.4)
  const column=kind==='柱頭科'
  box(column?'桃尖梁':'螞蚱頭','deep',...at(0,9.8+delta,column?-5:0).toArray(),(column?3:1)*u,2*u,(2*reach+(column?16:3.6))*u,angle)
  box('撐頭木','jade',...at(0,11.6+delta,0).toArray(),u,1.6*u,(2*reach+3.54)*u,angle)
 }
 return bracket
}

function hall(shop,p,study){
 const {u,pitch,step,bays,xs,half:A,depth,height,eave}=p
 const {box,put,post,outline,sweep,beam,sheet,layer}=shop
 const {zs,runs,options}=p
 const {storeys=1,gallery=1,enclosure=2,infillSets=1,roofForm=0,roofRise=100,cornerUnits=10}=options
 const {brackets=1,veranda=2,eaveTiers=1,bracketJumps=3}=options
 const reach=3*bracketJumps,delta=brackets?(bracketJumps-3)*2.3:0
 const D=depth/2,ground=10*u,base=ground+(storeys-1)*height,top=base+height,seat=top-(13+delta)*u
 const center=Math.floor(bays.length/2)
 const pyramid=roofForm===2,gable=roofForm>=3
 const bracket=qingBrackets(shop,u,seat,bracketJumps)
 function facade(coords,offset,angle){
  const at=(a,y,b=0)=>V(a,y,offset+b).applyAxisAngle(V(0,1,0),angle)
  const width=coords.at(-1)-coords[0]
  layer('frame')
  for(const [y,dep,w,h,c,n] of [[-4,0,4,4,'blue','大額枋'],[-1,0,3,2,'jade','平板枋'],[-6,0,3,.48,'gold','彩畫'],[11+delta,0,2,5,'red','正心枋'],[12+delta,reach,2,2,'red','挑檐枋'],[13+delta,reach,2.4,.45,'gold','彩畫']]){
   if((!brackets||gable&&angle%Math.PI!==0)&&dep)continue
   box(n,c,...at(0,seat+y*u,dep*u).toArray(),width+2*Math.max(0,dep)*u,h*u,w*u,angle)
  }
  if(brackets&&(!gable||angle%Math.PI===0)){
   box('墊拱板','ox',...at(0,seat+(8.5+delta)*u/2).toArray(),width,(8.5+delta)*u,.52*u,angle)
   beam('挑檐桁','red',at(-width/2-reach*u,top+1.6*u,reach*u),at(width/2+reach*u,top+1.6*u,reach*u),3.2*u,3.2*u,true)
  }else box('檐枋','red',...at(0,seat+5.5*u).toArray(),width,11*u,3*u,angle)
  for(let i=0;i<coords.length;i++){
   layer('frame')
   const a=coords[i],edge=!i||i===coords.length-1
   if(i<coords.length-1){
    const mid=(a+coords[i+1])/2, span=coords[i+1]-a
    for(const f of [-.26,0,.26]){
     const center=at(mid+f*span,seat-4*u,2.02*u)
     box('彩畫','deep',...center.toArray(),span*.24,2.7*u,.2*u,angle)
     box('彩畫','gold',...at(mid+f*span,seat-4*u,2.17*u).toArray(),1.4*u,1.4*u,.18*u,angle).rotateZ(Math.PI/4)
    }
   }
   if(!edge||!angle||angle===Math.PI){
    const {x,z}=at(a,0)
    layer('frame')
    post('柱礎','shade',x,base,z,9*u,2*u)
    post('檐柱','red',x,base+2*u,z,6*u,seat-base-4*u)
    post('柱箍','ox',x,base+2*u,z,6.16*u,u)
   }
   if(!brackets||gable&&angle%Math.PI!==0)continue
   const count=i===coords.length-1?1:Math.round((coords[i+1]-a)/pitch)
   for(let j=0;j<(infillSets?count:1);j++){
    const {x,z}=at(a+j*pitch,0)
    bracket(x,z,angle,j?'平身科':edge&&!study?'角科':'柱頭科')
   }
  }
 }
 if(study){
  if(study==='set')bracket(0,0,0,'平身科')
  else facade(xs.slice(center,center+2),0,0)
  return
 }
 layer('stone')
 const X=A+eave,Z=D+eave
 for(const [h,y,b,c] of [[2,1,3,'shade'],[6,5,1,'stone'],[2,9,3,'light']])
  box('台明',c,0,y*u,0,2*(X+b*u),h*u,2*(Z+b*u))
 const sideStair=(xs.at(-2)+A)/2
 for(const x of center>1?[0,-sideStair,sideStair]:[0])for(let j=0;j<5;j++)
  box('踏步','light',x,(j+1)*u,Z+(12-2*j)*u,Math.min(x?44:70,bays[x?0:center]*10)*u,(j+1)*2*u,2.6*u)
 const W=veranda===2&&!gable?A-step:A,B=veranda?D-step:D
 if(storeys===2){
  layer('lower')
  for(const x of xs){
   for(const z of zs){
    if(Math.abs(x)<A-.01&&Math.abs(z)<D-.01&&Math.abs(z)!==Math.abs(zs[1]))continue
    post('柱礎','shade',x,ground,z,9*u,2*u)
    post('下檐柱','red',x,ground+2*u,z,6.5*u,height-6*u)
   }
   box('承重梁','blue',x,base-5*u,0,6*u,7*u,2*D+12*u)
  }

  const over=(gallery?16:4)*u,w=A+over,d=D+over
  // Central stairwell between the two main cross frames.
  const halfStair=10*u,run=Math.min(2*B-8*u,70*u)
  const clear=halfStair+3*u
  for(const z of zs){
   if(Math.abs(z)>=run/2+3*u)box('承重梁','jade',0,base-5*u,z,2*A+12*u,6*u,6*u)
   else for(const s of signs)box('承重梁','jade',s*(A+6*u+clear)/2,base-5*u,z,A+6*u-clear,6*u,6*u)
  }
  for(const s of signs)box('承重梁','blue',s*clear,base-5*u,0,5*u,7*u,2*D)
  layer('upperDeck')
  for(const s of signs){
   box('樓板','ox',s*(w+halfStair)/2,base-u,0,w-halfStair,2*u,2*d)
   box('樓板','ox',0,base-u,s*(d+run/2)/2,2*halfStair,2*u,d-run/2)
   beam('梯梁','red',V(s*halfStair,ground,run/2),V(s*halfStair,base,-run/2),2*u,3*u)
  }
  const steps=Math.ceil(height/(3*u))
  for(let i=1;i<=steps;i++)box('樓梯','wood',0,ground+height*i/steps-u/2,run*(.5-(i-.5)/steps),2*halfStair,u,run/steps)
  if(gallery)for(let i=0;i<4;i++){
   const angle=i*Math.PI/2,len=(i%2?d:w)-u,offset=(i%2?w:d)-u
   const at=(x,y)=>V(x,y,offset).applyAxisAngle(V(0,1,0),angle)
   const count=Math.ceil(2*len/(9*u))
   for(let j=0;j<count;j++)post('望柱','red',...at(-len+j*2*len/count,base).toArray(),1.3*u,13*u,'cube')
   for(const h of [2,9,12])beam('欄杆','rail',at(-len,base+h*u),at(len,base+h*u),1.3*u)
  }
 }
 for(let i=0;i<4;i++)facade(i%2?zs:xs,i%2?A:D,i*Math.PI/2)
 for(const s of signs)for(const t of signs)
  if(brackets&&!gable)bracket(s*A,t*D,Math.atan2(s,t),'角科')
 // Recessed hall enclosure and pierced transoms behind the gallery.
 for(const s of signs){
  layer('frame')
  const z=s*(s<0&&veranda===1?D:B)
  const line=[-W,...xs.filter(x=>Math.abs(x)<W-4*u),W]
  if(Math.abs(z)<D)for(const x of line)post('金柱','red',x,base,z,6.8*u,top+step*.5*roofRise/100-base)
  if(enclosure)wall(s,base,enclosure,z,line)
  if(storeys===2)wall(s,ground,options.lowerWall||1,z,line)
 }
 function wall(s,floor,mode,z,line){
  layer('screens')
  const back=veranda===1?D:B
  box('山牆',mode===3?'shade':'gable',s*W,floor+height/2,(B-back)/2,mode===3?7*u:3*u,height,B+back)
  for(let i=1;i<line.length;i++){
   const l=line[i-1],w=line[i]-l
   qingPanel(shop,(x,y,d)=>V(l+w/2+x,floor+y,z+s*d),0,w,height,mode,i===line.length/2)
  }
 }
 // The end field stops at the gable plane on a hip-and-gable roof.
 const hipEnd=roofForm===1?step:D,ridge=gable?A+(roofForm===4?eave:0):A-hipEnd
 const slopes=[.5,.7,.8,.9].slice(0,runs)
 function rise(t){
  return step*roofRise/100*slopes.reduce((v,s,i)=>v+s*Math.min(1,Math.max(0,t/step-i)),0)
 }
 const support=qingEaves(shop,A,D,top+3*u,eave,gable?1:eaveTiers)
 const H=t=>support+rise(t)
 layer('frame')
 const supportEnd=Math.min(A-(gable?5*u:0),ridge)
 const stations=pyramid?[]:[-supportEnd,...xs.filter(x=>Math.abs(x)<supportEnd-7*u),supportEnd]
 for(let i=0;i<=runs;i++){
  if(pyramid&&i===runs)break
  const z=D-i*step,x=Math.max(ridge,A-i*step),y=H(i*step)
  if(pyramid&&i)for(const s of signs)for(const t of signs){
   const v=(n)=>V(s*(A-n*step),H(n*step),t*(D-n*step))
   beam('老角梁','red',v(i-1),v(i),4*u,5*u)
  }
  for(const s of i===runs?[1]:signs){
   beam(i===runs?'脊桁':'桁', 'ox',V(-x,y,s*z),V(x,y,s*z),4*u,4*u,true)
   if(!gable&&i<runs&&i*step<=hipEnd)beam('山面桁','ox',V(s*x,y,-z),V(s*x,y,z),4*u,4*u,true)
  }
  if(!i)continue
  for(const a of stations){
   if(i<runs)box(['','三架梁','五架梁','七架梁'][runs-i],'red',a,y-5*u,0,7*u,7*u,2*z+5*u)
   if(i>=2)for(const s of i===runs?[1]:signs){
    const low=H((i-1)*step)-2*u
    post('瓜柱','wood',a,low,s*z,4.5*u,y-low-2*u,'cube')
   }
  }
 }
 if(gable){
  const profile=[[-D,top-base],[D,top-base]]
  for(let i=0;i<=2*runs;i++)profile.push([D-i*step,H(Math.min(i,2*runs-i)*step)-base])
  for(const s of signs){
   layer('screens')
   outline('山尖','shade',profile,7*u,s*A,base,0,Math.PI/2)
  }
 }
 if(pyramid){
  const apex=H(D)
  for(const s of signs)for(const t of signs)
   beam('由戧','ox',V(s*step,H(D-step),t*step),V(0,apex,0),4*u,5*u)
  post('雷公柱','red',0,apex-step,0,6*u,step+6*u)
 }
 layer('rafters')
 // All four fields share a hip curve and matching corner lift.
 for(let side=0;side<4;side++){
  const end=side%2,flat=end?0:A-D,angle=side*Math.PI/2
  if(gable&&end)continue
  const span=gable?ridge:end?Z:X,hipRun=hipEnd+eave
  const length=x=>!end&&Math.abs(x)<=ridge?Z:Math.min(end?hipRun:Z,span-Math.abs(x))
  function point(x,t,dy=0){
   const y=t<eave?H(0)+.22*(t-eave):H(t-eave)
   const curl=gable?0:Math.max(0,(Math.abs(x)-flat-D+step)/(step+eave))
   return V(x,y+3.5*u+dy+cornerUnits*u*curl**3,(end?A-D:0)+Z-t).applyAxisAngle(V(0,1,0),angle)
  }
  layer('rafters')
  const n=Math.floor(span/(3*u))
  for(let j=1-n;j<n;j++){
   const x=j*span/n,len=length(x)
   sweep('椽','deep',samples(9,t=>point(x,len*t,-u)),.7*u)
   beam('椽頭','rafterEnd',point(x,0,-u),point(x,.5*u,-u),1.45*u)
  }
  // Adjacent fields must meet at the same ridge end and along the hip.
  const hip=(t,h)=>point(span-hipRun*t,hipRun*t,h)
  if(!gable)sweep('角梁','red',samples(26,t=>hip(t,-1.5*u)),1.75*u)
  layer('roof')
  if(gable){
   sheet('瓦面','ochre',(a,t)=>point((2*a-1)*span,Z*t),64,32)
   for(const s of signs)sweep('博風板','ox',samples(25,t=>point(s*span,Z*t)),1.8*u)
  }else sheet('瓦面','ochre',(a,t)=>point((2*a-1)*(span-hipRun*t),hipRun*t),64,32)
  if(roofForm===1&&!end){
   sheet('瓦面','ochre',(a,t)=>point((2*a-1)*ridge,hipRun+t*(Z-hipRun)),64,24)
   for(const s of signs){
    const edge=t=>point(s*ridge,hipRun+t*(Z-hipRun))
    sweep('博風板','red',samples(20,edge),1.8*u)
    sweep('垂脊','glaze',samples(20,t=>edge(t).add(V(0,1.7*u,0))),1.1*u)
    const sill=edge(0).y
    sheet('山花','gable',(a,t)=>{
     const v=edge(t)
     v.y=sill+(v.y-sill)*a
     v.x-=s*1.4*u*Math.cos(angle)
     return v
    },1,24)
   }
  }
  for(const [dy,r,c] of [[-1,1,'red'],[0,.6,'gold']])
   sweep('連檐',c,samples(70,t=>point((2*t-1)*span,0,dy*u)),r*u)
  const rolls=Math.round(span/(2.45*u))
  for(let i=1-rolls;i<rolls;i++){
   const x=i*span/rolls,len=length(x)
   sweep('筒瓦','glaze',samples(18,t=>point(x,len*t,.12*u)),.69*u)
   beam('瓦當','glaze',point(x,-.5*u),point(x,.4*u),1.85*u,1.85*u,true)
  }
  if(gable)continue
  for(const [h,r,c] of [[.9,1.7,'ochre'],[2.65,.83,'glaze']])
   sweep(roofForm===1?'戧脊':'垂脊',c,samples(30,t=>hip(t,u*(h+3*(1-t)**22))),r*u)
  for(let i=1;i<=5;i++){
   const t=.025+i*.032
   put('脊飾','glaze',hip(t,4.25*u),stock.ball,[2*u,3.2*u,2*u])
  }
 }
 const y=H(D)+3.5*u
 if(pyramid){
  for(const [dy,w,h,type] of [[2,14,5,'cone'],[6,9,4,'round'],[12,10,10,'ball'],[18,4,6,'ball']])
   put('寶頂','finial',V(0,y+dy*u,0),stock[type],[w*u,h*u,w*u])
  return
 }
 box('正脊','ochre',0,y+2*u,0,2*ridge,4*u,3.8*u)
 for(const h of [1,4])beam('脊筒','glaze',V(-ridge,y+h*u,0),V(ridge,y+h*u,0),2*u,2*u,true)
 for(const s of signs){
  outline('正吻','glaze',[[-5,0],[3,0],[5,6],[4,9],[1,12],[-3,13],[0,10],[-2,6],[-5,4]].map(([x,z])=>[s*x*u,z*u]),5*u,s*ridge,y,0)
 }
}
