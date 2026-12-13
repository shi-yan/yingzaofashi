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

function hall(shop,p,study){
 const {u,pitch,step,bays,xs,half:A,depth,height,eave}=p
 const {box,put,post,outline,sweep,beam,sheet,layer}=shop
 const {zs,runs,options}=p
 const {storeys=1,gallery=1,enclosure=2,infillSets=1,roofForm=0,roofRise=100,cornerUnits=10}=options
 const {brackets=1,veranda=2,eaveTiers=1,bracketJumps=3}=options
 const reach=3*bracketJumps,delta=brackets?(bracketJumps-3)*2.6:0
 const D=depth/2,ground=10*u,base=ground+(storeys-1)*height
 // Vol. 1 measures from the top of the stone base. The reference
 // bracket height is 2.8 chi at 2.5 cun, excluding the bearing plate.
 const foot=base+2*u,top=foot+height,seat=top-((brackets?11.2:13)+delta)*u
 const saddle=seat+(13+delta)*u
 const center=Math.floor(bays.length/2)
 const pyramid=roofForm===2,gable=roofForm>=3
 const bracket=qingBrackets(shop,u,seat,bracketJumps)
 function facade(coords,offset,angle){
  const at=(a,y,b=0)=>V(a,y,offset+b).applyAxisAngle(V(0,1,0),angle)
  const width=coords.at(-1)-coords[0]
  layer('frame')
  for(const [y,dep,w,h,c,n] of [[11+delta,0,2,5,'red','正心枋'],[12+delta,reach,2,2,'red','挑檐枋'],[13+delta,reach,2.4,.45,'gold','彩畫']]){
   if((!brackets||gable&&angle%Math.PI!==0)&&dep)continue
   box(n,c,...at(0,seat+y*u,dep*u).toArray(),width+2*Math.max(0,dep)*u,h*u,w*u,angle)
  }
  if(brackets&&(!gable||angle%Math.PI===0)){
   box('墊拱板','ox',...at(0,seat+(8.5+delta)*u/2).toArray(),width,(8.5+delta)*u,.52*u,angle)
   beam('挑檐桁','red',at(-width/2-reach*u,saddle+1.6*u,reach*u),at(width/2+reach*u,saddle+1.6*u,reach*u),3.2*u,3.2*u,true)
  }else box('檐枋','red',...at(0,seat+5.5*u).toArray(),width,11*u,3*u,angle)
  for(let i=0;i<coords.length;i++){
   layer('frame')
   const a=coords[i],edge=!i||i===coords.length-1
   if(i<coords.length-1){
    const mid=(a+coords[i+1])/2, span=coords[i+1]-a
    // Vol. 1 gives the clear length between posts separately from tenons.
    const clear=span-6*u,depth=6*u-.2
    box('平板枋','jade',...at(mid,seat-u).toArray(),span,2*u,3*u,angle)
    box('大額枋','blue',...at(mid,seat-5*u).toArray(),clear,6*u,depth,angle)
    if(brackets){
     box('由額墊板','ox',...at(mid,seat-9*u).toArray(),clear,2*u,u,angle)
     box('小額枋','jade',...at(mid,seat-12*u).toArray(),clear,4*u,4*u-.2,angle)
    }
    for(const f of [-.26,0,.26]){
     const center=at(mid+f*span,seat-5*u,depth/2+.02*u)
     box('彩畫','deep',...center.toArray(),span*.24,2.7*u,.2*u,angle)
     box('彩畫','gold',...at(mid+f*span,seat-5*u,depth/2+.17*u).toArray(),1.4*u,1.4*u,.18*u,angle).rotateZ(Math.PI/4)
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
    if(!j&&edge&&!study&&!gable)continue // One diagonal set at each hip corner.
    bracket(x,z,angle,j?'平身科':'柱頭科')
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
 // Interpretive bases for the tower studies. No interior stair is
 // assumed inside either the passage or the outer masonry panels.
 const masonry=storeys===2&&options.substructure
 if(masonry){
  layer('lower')
  const w=A+6*u,d=D+6*u,h=height-3*u
  if(masonry===1){
   const r=options.portalWidth*u/2,spring=h*.75-r
   for(const sign of signs)box('墩台','shade',sign*(w+r)/2,ground+h/2,0,w-r,h,2*d)
   const arch=samples(32,t=>[-r*Math.cos(Math.PI*t),spring+r*Math.sin(Math.PI*t)])
   outline('拱券','stone',[...arch,[r,h],[-r,h]],2*d,0,ground,0)
  }else{
   for(const s of signs){
    box('墩台','shade',s*(w-3*u),ground+h/2,0,6*u,h,2*d)
    const n=bays.length*2,gap=7*u,step=2*A/n
    for(const [y,t] of [[.2,.4],[.86,.28]])box('墩台','shade',0,ground+y*h,s*(d-3*u),2*A,h*t,6*u)
    for(let i=0;i<=n;i++){
     const width=(step-gap)*(i&&i<n?1:.5)
     box('窗間牆','shade',-A+i*step+(!i?width/2:i===n?-width/2:0),ground+.56*h,s*(d-3*u),width,.32*h,6*u)
    }
   }
  }
  layer('upperDeck')
  box('壓頂','stone',0,base-1.5*u,0,2*w+4*u,3*u,2*d+4*u)
 }else if(storeys===2){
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
 // Vol. 1, 金柱, 桃尖梁, 老檐枋, 天花墊板. The reference truncates
 // the two rises independently to fen. Additional tiers are an adaptation.
 const support=qingEaves(shop,A,D,saddle+2*u,eave,gable?1:eaveTiers)
 const tierHeight=support-saddle-2*u
 const fen=n=>Math.floor(n*100+1e-7)/100
 const projection=brackets?reach*u:0,slope=.5*roofRise/100
 const postRise=fen((step+projection)*slope)
 const beamH=fen(projection*slope)+4*u,tieH=4*u
 const padH=Math.max(0,postRise-beamH-tieH)
 const innerTop=top+tierHeight+postRise
 const tieBottom=innerTop-tieH,ceilingTop=tieBottom-padH
 const ceilingH=4*u+.2
 const panelH=ceilingTop-ceilingH-base
 // Terminate the enclosure at the ceiling tie. Short spans with no
 // remaining clearance have no ceiling packing board.
 function head(line,at,side){
  layer('frame')
  for(let i=1;i<line.length;i++){
   const mid=(line[i]+line[i-1])/2,width=line[i]-line[i-1]
   const part=(name,color,bottom,h,t,clearance)=>{
    if(h<1e-6||width<=clearance)return
    box(name,color,side?at:mid,bottom+h/2,side?mid:at,width-clearance,h,t,side?Math.PI/2:0)
   }
   const postD=6*u+.2
   part('天花枋','red',ceilingTop-ceilingH,ceilingH,4*u,postD)
   part('天花墊板','jade',ceilingTop,padH,u,postD)
   part('老檐枋','ox',tieBottom,tieH,tieH-.2,postD)
   part('老檐墊板','red',innerTop,4*u,u,postD)
  }
 }
 function innerColumn(x,z){
  post('柱礎','shade',x,base,z,9*u,2*u)
  post('金柱','red',x,foot,z,6*u+.2,innerTop-foot)
 }
 for(const s of signs){
  layer('frame')
  const z=s*(s<0&&veranda===1?D:B)
  const line=[-W,...xs.filter(x=>Math.abs(x)<W-4*u),W]
  if(Math.abs(z)<D){
   for(const x of line)innerColumn(x,z)
   head(line,z,false)
  }
  if(W<A){
   const sideLine=[-B,...zs.filter(z=>Math.abs(z)<B-4*u),B]
   for(const z of sideLine.slice(1,-1))innerColumn(s*W,z)
   head(sideLine,s*W,true)
  }
  if(enclosure)wall(s,base,enclosure,z,line)
  if(storeys===2&&!masonry)wall(s,ground,options.lowerWall||1,z,line)
 }
 function wall(s,floor,mode,z,line){
  const start=shop.inventory.length
  layer('screens')
  const back=veranda===1?D:B
  const sideH=floor===base&&W<A?panelH:height
  const frontH=floor===base&&Math.abs(z)<D?panelH:height
  box('山牆',mode===3?'shade':'gable',s*W,floor+sideH/2,(B-back)/2,mode===3?7*u:3*u,sideH,B+back)
  for(let i=1;i<line.length;i++){
   const l=line[i-1],w=line[i]-l
   qingPanel(shop,(x,y,d)=>V(l+w/2+x,floor+y,z+s*d),0,w,frontH,mode,i===line.length/2)
  }
  if(floor!==base)shop.tagSince(start,'lowerWall',true)
 }
 // The end field stops at the gable plane on a hip-and-gable roof.
 const hipEnd=roofForm===1?step:D,ridge=gable?A+(roofForm===4?eave:0):A-hipEnd
 const slopes=[.5,.7,.8,.9,1].slice(0,runs)
 function rise(t){
  return step*roofRise/100*slopes.reduce((v,s,i)=>v+s*Math.min(1,Math.max(0,t/step-i)),0)
 }
 const correction=veranda?postRise+4*u-rise(step)-(saddle-top):0
 const H=t=>support+rise(t)+correction*Math.min(t/step,1)
 // Use the same hip boundary, lift and eave datum as the tiled fields.
 // A recessed enclosure meets the slope inboard of the bracket line.
 const lift=(lateral,limit)=>gable?0:cornerUnits*u*Math.max(0,(Math.abs(lateral)-limit+step)/(step+eave))**3
 layer('frame')
 const supportEnd=Math.min(A-(gable?5*u:0),ridge)
 // Recess the square-section diagonals under the intersecting slopes.
 const hipSeat=t=>H(t)-1.8*u
 const stations=pyramid?[]:[-supportEnd,...xs.filter(x=>Math.abs(x)<supportEnd-7*u),supportEnd]
 for(let i=0;i<=runs;i++){
  if(pyramid&&i===runs)break
  const start=shop.inventory.length
  const z=D-i*step,x=Math.max(ridge,A-i*step),y=H(i*step)
  if(pyramid&&i)for(const s of signs)for(const t of signs){
   const v=(n)=>V(s*(A-n*step),hipSeat(n*step),t*(D-n*step))
   beam('老角梁','red',v(i-1),v(i),4*u,5*u)
  }
  for(const s of i===runs?[1]:signs){
   beam(i===runs?'脊桁':'桁', 'ox',V(-x,y,s*z),V(x,y,s*z),4*u,4*u,true)
   if(!gable&&i<runs&&i*step<=hipEnd)beam('山面桁','ox',V(s*x,y,-z),V(s*x,y,z),4*u,4*u,true)
  }
  if(i)for(const a of stations){
   if(i<runs)box(['','三架梁','五架梁','七架梁','九架梁'][runs-i],'red',a,y-5*u,0,7*u,7*u,2*z+5*u)
   if(i>=2)for(const s of i===runs?[1]:signs){
    const low=H((i-1)*step)-2*u
    post('瓜柱','wood',a,low,s*z,4.5*u,y-low-2*u,'cube')
   }
  }
  shop.tagSince(start,'run',i)
 }
 if(gable){
  const profile=[[-D,top-base],[D,top-base]]
  for(let i=0;i<=2*runs;i++)profile.push([D-i*step,H(Math.min(i,2*runs-i)*step)+3*u-base])
  for(const s of signs){
   layer('screens')
   outline('山尖','shade',profile,7*u,s*A,base,0,Math.PI/2)
  }
 }
 if(pyramid){
  const apex=H(D)
  for(const s of signs)for(const t of signs)
   beam('由戧','ox',V(s*step,hipSeat(D-step),t*step),V(0,hipSeat(D),0),4*u,5*u)
  post('雷公柱','red',0,apex-step,0,6*u,step)
 }
 layer('rafters')
 // Preserve the bearing datum. Limit the eave drop over projecting
 // brackets so the tile bed clears the purlin crown (3.2 units above saddle).
 const fall=brackets&&(gable||eaveTiers===1)?Math.min(.22,1.95/reach):.22
 // All four fields share a hip curve and matching corner lift.
 for(let side=0;side<4;side++){
  const end=side%2,angle=side*Math.PI/2
  if(gable&&end)continue
  const span=gable?ridge:end?Z:X,hipRun=hipEnd+eave
  const length=x=>!end&&Math.abs(x)<=ridge?Z:Math.min(end?hipRun:Z,span-Math.abs(x))
  function point(x,t,dy=0){
   const y=t<eave?H(0)+fall*(t-eave):H(t-eave)
   return V(x,y+3.5*u+dy+lift(x,end?D:A),(end?A-D:0)+Z-t).applyAxisAngle(V(0,1,0),angle)
  }
  layer('rafters')
  const cross=3*cornerUnits*u/(step+eave)
  const inset=-u*Math.max(1.27,.74*(1+cross)) // reconstructed clearance below the tile bed
  const n=Math.floor(span/(3*u))
  for(let j=1-n;j<n;j++){
   const x=j*span/n
   // A rafter straddling the gable plane must end on the hip.
   const len=roofForm===1&&!end&&Math.abs(x)+.7*u>ridge?span-Math.abs(x):length(x)
   // Match the actual pitch changes instead of smoothing across the
   // eave break. The former spline crossed the tiles at the first run.
   const path=new T.Curve()
   path.getPoint=(t,target=V())=>target.copy(point(x,len*t,inset))
   path.getPointAt=path.getPoint
   path.getTangentAt=path.getTangent
   put('椽','deep',V(),new T.TubeGeometry(path,48,.7*u,10,false))
   beam('椽頭','rafterEnd',point(x,0,inset),point(x,.5*u,inset),1.45*u)
  }
  // Vol. 1 閘檔板. Fit between raised corner rafters. The clear
  // widths follow the generated spacing, without the groove allowance.
  if(!gable)for(const s of signs)for(let j=1;j<n-1;j++){
   const x=s*(j+.5)*span/n
   if(Math.abs(x)<span-eave)continue
   const t=Math.min(eave*.5,length(x)*.6)
   const a=point(x-s*span/(2*n),t,inset),b=point(x+s*span/(2*n),t,inset)
   const trim=.7*u/a.distanceTo(b)
   beam('閘檔板','red',a.clone().lerp(b,trim),b.clone().lerp(a,trim),.28*u,1.4*u)
  }
  // Adjacent fields must meet at the same ridge end and along the hip.
  const hip=(t,h)=>point(span-hipRun*t,hipRun*t,h)
  if(!gable){
   // The round hip section needs room on both sloping faces, including
   // the transverse lift near the corners. Follow each pitch break.
   const depth=1.75*u*Math.hypot(1,cross,roofRise/100)+.35*u
   const line=new T.Curve()
   line.getPoint=(t,v=V())=>v.copy(hip(t,-depth))
   line.getPointAt=line.getPoint
   line.getTangentAt=line.getTangent
   put('角梁','red',V(),new T.TubeGeometry(line,64,1.75*u,10,false))
  }
  const cover=(field,nu,nv)=>{
   layer('rafters')
   sheet('望板','wood',(a,t)=>field(a,t).add(V(0,-.8*u,0)),nu,nv)
   layer('roof')
   sheet('瓦面','ochre',field,nu,nv)
  }
  if(gable){
   cover((a,t)=>point((2*a-1)*span,Z*t),64,32)
   for(const s of signs)sweep('博風板','ox',samples(25,t=>point(s*span,Z*t)),1.8*u)
  }else cover((a,t)=>point((2*a-1)*(span-hipRun*t),hipRun*t),64,32)
  if(roofForm===1&&!end){
   cover((a,t)=>point((2*a-1)*ridge,hipRun+t*(Z-hipRun)),64,24)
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
  for(const [dy,w,h,type] of [[.5,14,8,'cone'],[6,9,4,'round'],[12,10,10,'ball'],[18,4,6,'ball']])
   put('寶頂','finial',V(0,y+dy*u,0),stock[type],[w*u,h*u,w*u])
  return
 }
 box('正脊','ochre',0,y+2*u,0,2*ridge,4*u,3.8*u)
 for(const h of [1,4])beam('脊筒','glaze',V(-ridge,y+h*u,0),V(ridge,y+h*u,0),2*u,2*u,true)
 for(const s of signs){
  outline('正吻','glaze',[[-5,0],[3,0],[5,6],[4,9],[1,12],[-3,13],[0,10],[-2,6],[-5,4]].map(([x,z])=>[s*x*u,z*u]),5*u,s*ridge,y,0)
 }
}
