function qing(shop,p,lift){
 const {span:L,d,h,eave,rafter:r,tie,board,purlin,inner,corner,king}=p
 const {layer,box,beam,post,sweep,sheet,put}=shop
 const a=L/2,R=a+eave,b=.94,top=b+h,seat=top+board[1]+d/2
 const around=(i,x,y,z)=>V(x,y,z).applyAxisAngle(V(0,1,0),i*Math.PI/2)
 layer('stone')
 for(const [y,w,t,c] of [[.14,1.7,.28,'shade'],[.46,1.62,.36,'stone'],[.7,1.68,.12,'light']])
  box('台明',c,0,y,0,L*w,t,L*w)
 for(let i=0;i<3;i++)box('踏步','light',0,.12*(i+1),L*.84+.45*(2.5-i),L*.52,.24*(i+1),.46)
 for(let i=0;i<4;i++){
  const P=(...v)=>around(i,...v),angle=i*Math.PI/2
  layer('frame')
  const {x,z}=P(a,0,a)
  post('柱礎','shade',x,.76,z,d*1.7,.18)
  post('檐柱','red',x,b,z,d,h)
  for(const y of [b,top-d*1.5])post('柱箍','ox',x,y,z,d*1.04,.1)
  const bar=(n,c,y,w,t,depth,offset=a)=>box(n,c,...P(0,y,offset).toArray(),w,t,depth,angle)
  bar('檐枋','blue',top-d/2,...tie)
  bar('墊板','jade',top+board[1]/2,...board)
  for(const y of [top-.94*d,top-.06*d,top+.65*d])bar('彩畫','gold',y,L,.045,d-.15)
  for(const s of signs){
   const u=P(s*a*.52,top-d/2,a+d*.37)
   box('彩畫','deep',...u.toArray(),L*.23,d*.66,.06,angle)
   const tile=box('彩畫','gold',...P(s*a*.52,top-d/2,a+d*.39).toArray(),.25,.25,.07,angle)
   tile.rotateZ(Math.PI/4)
  }
  box('花梁頭','blue',x,top+board[1]/2,z,...corner,angle-Math.PI/4)
  for(const [radius,y,len] of [[a,seat,purlin],[a/2,seat+L/8,inner]]){
   const m=beam(radius===a?'檐桁':'金桁','red',P(-len/2,y,radius),P(len/2,y,radius),d,d,true)
   // Bevel the projecting ends beneath the adjacent roof field (local -Z is up).
   const g=m.geometry=m.geometry.clone(),v=g.attributes.position
   for(let j=0;j<v.count;j++){
    const trim=1.45*d*(.5-v.getZ(j))
    v.setY(j,v.getY(j)*(1-2*trim/len))
   }
   g.computeVertexNormals()
   g.computeBoundingBox()
  }
  beam('抹角梁','ox',P(a,seat,0),P(0,seat,a),d+.2,(d+.2)*1.2)
  bar('金枋','jade',seat+L/8-d*.77,L/2,d-.2,d-.4,a/2)
  // The diagonal tie carries a short bearing under each inner purlin crossing.
  const bearing=seat+L/8-d/2,foot=seat+(d+.2)*.6
  post('交金墩','wood',...P(a/2,foot,a/2).toArray(),d,bearing-foot,'cube')
  if(p.railing&&(i||p.railing===2)){
   const runs=i?[[-a,a]]:[[-a,-a*.48],[a*.48,a]]
   for(const [left,right] of runs){
    const n=Math.ceil((right-left)/1.5)
    for(let j=0;j<=n;j++){
     const x=left+(right-left)*j/n
     if(Math.abs(x)<a-.01)post('望柱','red',...P(x,b-.18,a).toArray(),.16,2.35,'cube')
    }
    for(const h of [.35,1.95])beam('欄杆','rail',P(left,b+h,a),P(right,b+h,a),.18)
   }
  }
  // Anchor the sheathing to both purlin rings. Turn up only beyond the eave ring.
  const ring=a/2,skin=seat+d/2+r
  function point(x,z,dy=0){
   const rise=z<ring?L/8+(ring-z)*p.upperSlope:(a-z)*.5
   const out=Math.max(0,z-a)/eave
   return P(x,skin+rise+.21*eave*out*out+lift*(Math.abs(x)/R)**4*out*out+dy,z)
  }
  const joint=king/Math.sqrt(8)
  beam('由戧','ox',point(joint,joint,-1.8*r),point(ring,ring,-1.8*r),2*r,2.6*r)
  beam('老角梁','ox',point(ring,ring,-1.8*r),point(R-.34*eave,R-.34*eave,-1.8*r),2*r,2.6*r)
  sweep('仔角梁','rail',samples(16,t=>{const z=ring+(R-ring)*t;return point(z,z,-.6*r)}),.86*r)
  layer('rafters')
  const count=2*Math.round(R/(2*r))
  for(let j=0;j<count;j++){
   const x=R*((j+.5)*2/count-1)
   const start=Math.max(ring,Math.abs(x)),end=Math.max(start,R-.33*eave)
   const line=z=>point(x,z,-r/2)
   if(Math.abs(x)<ring){
    const tip=Math.max(Math.abs(x),joint)
    beam('腦椽','deep',line(tip),line(ring),r,r,true)
   }
   if(end>start)sweep('檐椽','deep',samples(8,t=>line(start+(end-start)*t)),r/2)
   const fly=Math.max(start,a)
   sweep('飛檐椽','rail',samples(8,t=>point(x,fly+(R-fly)*t,-.74*r)),r*.42)
   const tip=line(R)
   beam('椽頭','rafterEnd',tip,tip.clone().add(P(0,0,.055)),r*.85)
  }
  layer('roof')
  for(const [lo,hi] of [[0,ring],[ring,a],[a,R]])
   sheet('望板','deep',(u,t)=>{const z=lo+(hi-lo)*t;return point((2*u-1)*z,z)},36,12)
  sheet('連檐','red',(u,t)=>point((2*u-1)*R,R,-t*.15),48,1)
  sweep('連檐','gold',samples(36,t=>point((2*t-1)*R,R,-.025)),.035)
  // Parallel rolls terminate at the hip instead of converging on the finial.
  const n=Math.round(R/.33)
  for(let j=-n+1;j<n;j++){
   const x=R*j/n
   const end=point(x,R,.035)
   sweep('筒瓦','jade',samples(18,t=>point(x,Math.abs(x)+t*(R-Math.abs(x)),.035)),.095)
   beam('瓦當','jade',end,end.clone().add(P(0,0,.12)),.26,.26,true)
   put('瓦釘','gold',end.clone().add(P(0,0,.12)),stock.ball,[.105,.105,.105])
  }
  for(const [dy,radius,c] of [[.12,.21,'deep'],[.34,.115,'jade']])
   sweep('垂脊',c,samples(24,t=>point(R*t,R*t,dy+.48*t**20)),radius)
  if(!i){
   const peak=point(0,0).y
   layer('frame')
   post('雷公柱','red',0,peak-king*6.6,0,king,king*7)
   layer('roof')
   for(const [y,w,t,type,c] of [[.16,1.9,.45,'cone','deep'],[.49,1.24,.24,'round','gold'],[.69,1,.35,'cone','jade'],[1.16,.98,.98,'ball','finial'],[1.72,.39,.52,'ball','finial']])
    put('寶頂',c,V(0,peak+y,0),stock[type],[w,t,w])
  }
 }
}
