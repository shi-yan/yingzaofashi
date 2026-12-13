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
  for(const [radius,y,len] of [[a,seat,purlin],[a/2,seat+L/8,inner]])
   beam(radius===a?'檐桁':'金桁','red',P(-len/2,y,radius),P(len/2,y,radius),d,d,true)
  beam('抹角梁','ox',P(a,seat,0),P(0,seat,a),d+.2,(d+.2)*1.2)
  bar('金枋','jade',seat+L/8-d*.77,L/2,d-.2,d-.4,a/2)
  const rise=R*.5+L*.065
  // Use the outer 5/10 slope and a steeper upper segment, then soften the eave.
  const point=(x,z,dy=0)=>P(x,seat+d/2+r+.06+rise-z*.5-Math.min(z*2/a,1)*L*.065+
   .21*Math.max(0,z-a)**2/eave+lift*(Math.abs(x)/R)**4*(z/R)**2+dy,z)
  layer('rafters')
  const count=2*Math.round(R/(2*r))
  for(let j=0;j<count;j++){
   const u=(j+.5)*2/count-1
   const line=t=>{const z=R*t;return point(u*Math.min(R,a+t*eave),z,-r/2)}
   const end=Math.abs(u)*a/(R-Math.abs(u)*eave)
   sweep('檐椽','deep',samples(8,t=>line(end+(1-end)*t)),r/2)
   beam('飛檐椽','rail',line(.83+.17*end),line(1),r*.86)
   const tip=line(1)
   beam('椽頭','rafterEnd',tip,tip.clone().add(P(0,0,.055)),r*.85)
  }
  sweep('角梁','ox',samples(18,t=>point(t*R,t*R,-r)),r)
  layer('roof')
  sheet('望板','deep',(u,t)=>point((2*u-1)*R*t,R*t),36,26)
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
   // Cross support under the suspended king post.
   for(const s of signs)beam('承梁','ox',V(-a/2,seat+L/8,s*king*.58),V(a/2,seat+L/8,s*king*.58),.32,.45)
   layer('roof')
   for(const [y,w,t,type,c] of [[.16,1.9,.45,'cone','deep'],[.49,1.24,.24,'round','gold'],[.69,1,.35,'cone','jade'],[1.16,.98,.98,'ball','finial'],[1.72,.39,.52,'ball','finial']])
    put('寶頂',c,V(0,peak+y,0),stock[type],[w,t,w])
  }
 }
}
