function qing(shop,p,lift,options={}){
 const {span:L,d,h,eave,rafter:r,tie,board,purlin,inner,corner,king}=p
 const {layer,box,beam,post,sweep,sheet,put}=shop
 const {planShape=0,eaveTiers=1,brackets=0,bracketJumps=3,infillSets=1,enclosure=0}=options
 const sides=[4,6,8,options.circlePosts||6][planShape],round=planShape===3,turn=2*Math.PI/sides
 const a=L/2,R=a+eave,b=.94,top=b+h
 const factor=round?Math.sin(turn/2):Math.tan(turn/2)
 const half=a*factor,offset=round?a*Math.cos(turn/2):a
 const u=pavilionUnit({planShape,circlePosts:sides,bayWidth:L})
 // Use a continuous plate for the reconstructed bracketed option.
 const plate=brackets?2*u:board[1]
 const bracket=brackets?qingBrackets(shop,u,top+plate,bracketJumps):null
 const spring=top+plate+(brackets?(13.5+(bracketJumps-3)*2.6)*u:0)
 // Keep the underside of the waist roof above the projected purlin.
 // At its outer edge the lowest sector is the centre, without corner lift.
 let waist=eave
 if(brackets&&eaveTiers>1){
  const reach=(3*bracketJumps+1.6)*u/(round?Math.cos(turn/2):1)
  const height=run=>1.08*run*.48*Math.max(0,1-reach/(1.28*run))**1.5
  if(height(waist)<2.85*u){
   let lo=eave,hi=eave+reach
   for(let j=0;j<20;j++){
    const mid=(lo+hi)/2
    if(height(mid)<2.85*u)lo=mid
    else hi=mid
   }
   waist=hi
  }
 }
 const seat=qingEaves(shop,a,a,spring,waist,eaveTiers,sides,round,'jade')+d/2
 layer('stone')
 for(const [y,w,t,c] of [[.14,1.7,.28,'shade'],[.46,1.62,.36,'stone'],[.7,1.68,.12,'light']]){
  if(sides===4&&!round)box('台明',c,0,y,0,L*w,t,L*w)
  else{
   const count=round?64:sides,rad=a*w/Math.cos(Math.PI/count)
   put('台明',c,V(0,y,0),new T.CylinderGeometry(rad,rad,t,count,1,false,Math.PI/count))
  }
 }
 for(let i=0;i<3;i++)box('踏步','light',0,.12*(i+1),L*.84+.45*(2.5-i),half*1.04,.24*(i+1),.46)
 for(let i=0;i<sides;i++){
  const angle=i*turn,P=(x,y,z)=>V(x,y,z).applyAxisAngle(V(0,1,0),angle)
  const field=(x,y,z)=>round?V(0,y,z).applyAxisAngle(V(0,1,0),angle+(z?x/z:0)*turn/2):P(x*factor,y,z)
  layer('frame')
  const {x,z}=P(half,0,offset)
  post('柱礎','shade',x,.76,z,d*1.7,.18)
  post('檐柱','red',x,b,z,d,h)
  for(const y of [b,top-d*1.5])post('柱箍','ox',x,y,z,d*1.04,.1)
  const bar=(n,c,y,w,t,depth,o=offset)=>box(n,c,...P(0,y,o).toArray(),w,t,depth,angle)
  bar('檐枋','blue',top-d/2,2*half+d,tie[1],tie[2])
  if(brackets)bar('平板枋','jade',top+plate/2,2*half,plate,Math.max(3*u,d*.72))
  else if(round)sweep('圓枋','jade',samples(14,t=>field(a*(2*t-1),top+plate/2,a)),plate/2)
  else bar('墊板','jade',top+plate/2,2*half-corner[2],plate,board[2])
  for(const y of [top-.94*d,top-.06*d])bar('彩畫','gold',y,2*half,.045,d-.15)
  for(const s of signs){
   const pos=P(s*half*.52,top-d/2,offset+d*.37)
   box('彩畫','deep',...pos.toArray(),half*.46,d*.66,.06,angle)
   box('彩畫','gold',...P(s*half*.52,top-d/2,offset+d*.39).toArray(),.25,.25,.07,angle).rotateZ(Math.PI/4)
  }
  if(!brackets){
   // Vol. 22 uses the diagonal stock length. Vol. 23 uses three diameters.
   // Rotate local X onto the radial bisector. The shaped ends are inferred.
   const halfLength=(round?3*d:corner[0])/2,H=corner[1],w=corner[2]
   const end=[[w/2,0],[halfLength*.62,H*.22],[halfLength*.78,H*.22],
    [halfLength*.85,H*.54],[halfLength,H*.72],[halfLength,H]]
   shop.outline('花梁頭','blue',[...end.slice().reverse().map(([x,y])=>[-x,y]),...end],
    w,x,top+plate-H,z,angle+turn/2-Math.PI/2)
  }
  if(bracket){
   const opening=spring-top-plate-5*u
   bar('墊拱板','ox',top+plate+opening/2,2*half,opening,u)
   bar('正心枋','red',spring-2.5*u,2*half,5*u,2*u)
   const reach=3*bracketJumps*u,radius=offset+reach,run=radius*Math.tan(turn/2)
   bar('挑檐枋','red',spring-1.5*u,2*run,2*u,2*u,radius)
   beam('挑檐桁','red',P(-run,spring+1.1*u,radius),P(run,spring+1.1*u,radius),3.2*u,3.2*u,true)
   bracket(x,z,angle+turn/2,'角科',turn/2)
   if(infillSets){
    const n=Math.round(2*half/(11*u))
    for(let j=1;j<n;j++){
     const v=P(half*(2*j/n-1),0,offset)
     bracket(v.x,v.z,angle,'平身科')
    }
   }
   layer('frame')
  }
  qingPanel(shop,(x,y,z)=>P(x,b+y,offset+z),angle,2*half-d,h-d,enclosure,!i)
  layer('frame')
  if(round){
   for(const rad of [a,a/2])sweep('圓桁','red',samples(16,t=>field(rad*(2*t-1),seat+(a-rad)/2,rad)),d/2)
   if(!i){
    // Vol. 23 gives stock sizes. Reconstruct the two cross members in
    // the long beams' plane, with their ends seated between those beams.
    const len=L*.85+.3*d,w=d+.2,bh=1.2*w
    const bottom=seat-d/2-d/3,foot=bottom+bh
    const pad=L/8+d/3-bh
    for(const s of signs){
     const tip=len/2
     shop.outline('扒梁','ox',[[-tip,0],[tip,0],[tip,bh-.6*d],
      [tip-d,bh],[d-tip,bh],[-tip,bh-.6*d]],w,0,bottom,s*a/2)
     beam('井口扒梁','red',V(s*a/2,bottom+bh/2,-a/2),V(s*a/2,bottom+bh/2,a/2),w,bh)
     box('交金墩','wood',0,foot+pad/2,s*a/2,3*d,pad,d)
     box('交金墩','wood',s*a/2,foot+pad/2,0,d,pad,3*d)
    }
    beam('太平梁','ox',V(0,foot+d/2,-a/2),V(0,foot+d/2,a/2),d,d)
   }
  }else for(const [radius,y,len] of [[a,seat,purlin],[a/2,seat+L/8,inner]]){
   const m=beam(radius===a?'檐桁':'金桁','red',P(-len*factor/2,y,radius),P(len*factor/2,y,radius),d,d,true)
   // Bevel the projecting ends beneath the adjacent roof field (local -Z is up).
   const g=m.geometry=m.geometry.clone(),v=g.attributes.position
   for(let j=0;j<v.count;j++){
    const trim=1.45*factor*d*(.5-v.getZ(j))
    v.setY(j,v.getY(j)*(1-2*trim/len))
   }
   g.computeVertexNormals()
   g.computeBoundingBox()
  }
  // Seat the diagonal below the purlin centre. Its outer corners extend
  // into the descending pitch. Keep the bearing and king post on its top.
  const square=planShape===0
  const tieH=(d+.2)*1.2
  const padH=L/8+Math.floor(d*100/3)/100-tieH
  const tieTop=square?seat+L/8-d/2-padH:seat-.32*d+tieH/2
  const tieSeat=tieTop-tieH/2
  const other=field(0,tieSeat,a),support=other.clone().applyAxisAngle(V(0,1,0),turn)
  if(square){
   // Vol. 22 nominal diagonal, including the purlin allowance. The
   // bevels at the two ends are inferred to clear the roof slope.
   const halfLen=Math.floor((a+.3*d)*1.4*100+1e-6)/200
   const centre=field(a/2,tieTop-tieH,a/2)
   shop.outline('抹角梁','ox',[[-halfLen,0],[halfLen,0],[halfLen,tieH*.65],
    [halfLen-d,tieH],[d-halfLen,tieH],[-halfLen,tieH*.65]],
    d+.2,...centre.toArray(),angle+turn/2)
  }else if(!round)beam('抹角梁','ox',support,other,d+.2,tieH)
  if(!round&&sides!==4)beam('承梁','ox',support.clone().lerp(other,.5),field(a/2,tieSeat,a/2),d,d)
  bar('金枋','jade',seat+L/8-d*.77,half,d-.2,d-.4,offset/2)
  // The diagonal tie carries a short bearing under each inner purlin crossing.
  const bearing=seat+L/8-d/2,foot=tieTop
  if(square)box('交金墩','wood',...field(a/2,foot+padH/2,a/2).toArray(),3*d,padH,d,angle+turn/2)
  else if(!round)post('交金墩','wood',...field(a/2,foot,a/2).toArray(),d,bearing-foot,'cube')
  if(!enclosure&&p.railing&&(i||p.railing===2)){
   const runs=i?[[-half,half]]:[[-half,-half*.48],[half*.48,half]]
   for(const [left,right] of runs){
    const n=Math.ceil((right-left)/1.5)
    for(let j=0;j<=n;j++){
     const x=left+(right-left)*j/n
     if(Math.abs(x)<half-.01)post('望柱','red',...P(x,b-.18,offset).toArray(),.16,2.35,'cube')
    }
    for(const h of [.35,1.95])beam('欄杆','rail',P(left,b+h,offset),P(right,b+h,offset),.18)
   }
  }
  // Anchor the sheathing to both purlin rings. Turn up only beyond the eave ring.
  const ring=a/2,skin=seat+d/2+r
  // Vol. 22. Each face has two tapered pillows on the eave purlin.
  // The example drops fractions of a fen. The continuation of the lift
  // through the eave field is reconstructed, shared by timber and covering.
  const fen=n=>Math.floor(n*100+1e-7)/100
  const pillowH=fen(2.5*r),pillowL=ring-r
  const wing=x=>square?pillowH*Math.min(1,Math.max(0,(Math.abs(x)-ring)/pillowL)):0
  if(square)for(const sign of signs){
   shop.outline('枕頭木','wood',[[0,0],[pillowL,0],[pillowL,pillowH]],
    r,...P(sign*ring,seat+d/2,a).toArray(),angle+(sign<0?Math.PI:0))
  }
  function point(x,z,dy=0){
   const rise=z<ring?L/8+(ring-z)*p.upperSlope:(a-z)*.5
   const out=Math.max(0,z-a)/eave
   return field(x,skin+rise+wing(x)+.21*eave*out*out+(round?0:lift)*(Math.abs(x)/R)**4*out*out+dy,z)
  }
  const joint=king/Math.sqrt(8)
  const hipDepth=(1.8+.7*p.upperSlope)*r
  beam('由戧','ox',point(joint,joint,-hipDepth),point(ring,ring,-hipDepth),2*r,2.6*r)
  if(!round){
   // Keep the straight hip on the main pitch. Only the curved member
   // above it follows the upturn beyond the eave purlin.
   const end=a+.66*eave
   beam('老角梁','ox',point(ring,ring,-hipDepth),field(end,skin+(a-end)*.5+wing(end)-hipDepth,end),2*r,2.6*r)
   sweep('仔角梁','rail',samples(16,t=>{
    const z=ring+(R-ring)*t,out=Math.max(0,z-a)/eave
    const crossSlope=4*lift*(z/R)**3*out*out/(R*factor)
    return point(z,z,-r*(1.08+crossSlope))
   }),.86*r)
  }
  layer('rafters')
  const count=2*Math.round(R*factor/(2*r))
  // Round sectors keep a fixed polar angle along each rafter and roll.
  const radial=(t,z,dy)=>point(t*z,z,dy)
  if(round)for(let j=0;j<count;j++){
   const t=2*(j+.5)/count-1
   if(j%2===0)beam('腦椽','deep',radial(t,king/2,-.8*r),radial(t,ring,-.8*r),r,r,true)
   sweep('檐椽','deep',samples(12,f=>radial(t,ring+(R-.33*eave-ring)*f,-.7*r)),r/2)
   sweep('飛檐椽','rail',samples(8,f=>radial(t,a+eave*f,-.74*r)),r*.42)
   const tip=radial(t,R,-.74*r)
   beam('椽頭','rafterEnd',tip,radial(t,R+.055,-.74*r),r*.85)
  }else for(let j=0;j<count;j++){
   const x=R*((j+.5)*2/count-1)
   const start=Math.max(ring,Math.abs(x)),end=Math.max(start,R-.33*eave)
   // A round rafter needs vertical clearance equal to its radius
   // projected through the pitch, including the transverse corner lift.
   const line=z=>point(x,z,-r*(.54*Math.hypot(1,p.upperSlope,square&&Math.abs(x)>ring?pillowH/pillowL:0)+
    2*lift*(Math.abs(x)/R)**3*(Math.max(0,z-a)/eave)**2/(R*factor)))
   if(Math.abs(x)<ring){
    const tip=Math.max(Math.abs(x),joint)
    beam('腦椽','deep',line(tip),line(ring),r,r,true)
   }
   if(end>start)sweep('檐椽','deep',samples(8,t=>line(start+(end-start)*t)),r/2)
   const fly=Math.max(start,a)
   const flying=z=>{
    const out=(z-a)/eave
    const cross=4*lift*(Math.abs(x)/R)**3*out*out/(R*factor)
    const slope=-.5+(.42+2*lift*(x/R)**4/eave)*out
    return point(x,z,-r*Math.max(.74,.5*Math.hypot(1,cross,slope),.46*(1+cross)))
   }
   sweep('飛檐椽','rail',samples(8,t=>flying(fly+(R-fly)*t)),r*.42)
   const tip=flying(R)
   beam('椽頭','rafterEnd',tip,tip.clone().add(P(0,0,.055)),r*.85)
  }
  layer('roof')
  for(const [lo,hi] of [[0,ring],[ring,a],[a,R]])
   sheet('望板','deep',(u,t)=>{const z=lo+(hi-lo)*t;return point((2*u-1)*z,z)},36,12)
  sheet('連檐','red',(u,t)=>point((2*u-1)*R,R,-t*.15),48,1)
  sweep('連檐','gold',samples(36,t=>point((2*t-1)*R,R,-.025)),.035)
  if(square){
   // A single curved strip follows the fascia, just below the tile ends.
   // Its bounding height includes the sweep, unlike its stock section.
   const h=fen(r/2),thickness=h/2
   const edge=samples(48,t=>{
    const x=(2*t-1)*R
    return [x,point(x,R).y-skin]
   })
   shop.outline('瓦口','ox',[...edge,...edge.slice().reverse().map(([x,y])=>[x,y-h])],
    thickness,...P(0,skin,R+thickness/2).toArray(),angle)
  }
  // Parallel rolls terminate at the hip instead of converging on the finial.
  const n=Math.round(R*(round?turn/2:factor)/.33)
  if(round)for(let j=-n;j<n;j++){
   const f=j/n,end=radial(f,R,.035)
   const start=j%2?ring:king*.65
   const path=samples(18,t=>radial(f,start+(R-start)*t,.035))
   sweep('筒瓦','jade',path,.095)
   beam('瓦當','jade',end,radial(f,R+.12,.035),.26,.26,true)
   put('瓦釘','gold',radial(f,R+.12,.035),stock.ball,[.105,.105,.105])
  }else for(let j=-n+1;j<n;j++){
   const x=R*j/n
   const end=point(x,R,.035)
   sweep('筒瓦','jade',samples(18,t=>point(x,Math.abs(x)+t*(R-Math.abs(x)),.035)),.095)
   beam('瓦當','jade',end,end.clone().add(P(0,0,.12)),.26,.26,true)
   put('瓦釘','gold',end.clone().add(P(0,0,.12)),stock.ball,[.105,.105,.105])
  }
  if(!round)for(const [dy,radius,c] of [[.12,.21,'deep'],[.34,.115,'jade']])
   sweep('垂脊',c,samples(24,t=>point(R*t,R*t,dy+.48*t**20)),radius)
  if(!i){
   const peak=point(0,0).y
   layer('frame')
   // Visible shaft ends within the roof space. Concealed tenons are omitted.
   const foot=round?seat-d/2-d/3+1.2*(d+.2)+d:tieTop
   // End the full-width shaft below the steepest point of contact.
   // The inferred finial skirt seats here and closes the roof opening.
   const shoulder=peak-.52*king*p.upperSlope
   post('雷公柱','red',0,foot,0,king,shoulder-foot)
   layer('roof')
   const cap=peak+.385
   put('寶頂','deep',V(0,(cap+shoulder)/2,0),stock.cone,[1.9,cap-shoulder,1.9])
   for(const [y,w,t,type,c] of [[.49,1.24,.24,'round','gold'],[.69,1,.35,'cone','jade'],[1.16,.98,.98,'ball','finial'],[1.72,.39,.52,'ball','finial']])
    put('寶頂',c,V(0,peak+y,0),stock[type],[w,t,w])
  }
 }
}
