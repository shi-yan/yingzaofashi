function nagare(shop,p){
 const {span:L,depth,porch,d,post:w,floor:F,opening:H,rail,rafter:r}=p
 const {layer,box,post,beam,outline,sheet,sweep,put}=shop
 const a=L/2,b=depth/2,c=b+porch,R=a+3.9*d,B=b+2.35*d,J=b+1.9*d
 const head=F+H,peak=head+8*d,front=c+2.8*d,back=b+3*d
 const roof=(x,z,dy=0)=>V(x,peak-1.02*Math.abs(z)+.048*z*z*6/L+.42*d*(x/R)**6+dy,z)
 layer('stone')
 box('基壇','stone',0,.1,(front-back)/2,2*B+.9,.2,front+back)
 const stairs=7,run=(c-J+1.65*d)/stairs,rise=(F-.2)/stairs
 for(let i=0;i<stairs;i++)box('木階','wood',0,F-i*rise-.11,J+(i+.5)*run,1.45*a,.22,run+.025)
 layer('frame')
 for(const s of signs){
  for(const z of [-b,b,c]){
   const x=s*a,y=z===c?roof(x,c).y-2*d:head+d
   post('礎石','shade',x,.2,z,1.45*d,.32,'cube')
   post(z===c?'向拝柱':'身舎柱','wood',x,.52,z,z===c?w:d,y-.52,z===c?'cube':'round')
   for(const h of [.54,y-.36])post('金具','edge',x,h,z,z===c?w+.025:d+.025,.12,z===c?'cube':'round')
  }
  for(const y of [F*.45,F-.38,head+.16]){
   box('貫','wood',s*a,y,0,d*.56,d*.52,depth+1.1*d)
   box('長押','rail',0,y,s*b,L+1.14*d,d*.52,d*.64)
  }
  // Close the gable at the wall line and carry the roof out past it.
  const apex=peak-.48*d
  outline('妻板','cream',[[-b,0],[b,0],[0,apex-head-2.55*d]],.14,s*a,head+2.55*d,0,Math.PI/2)
  box('向拝繋梁','wood',s*a,roof(a,c).y-1.8*d,(b+c)/2,.48*d,.45*d,porch)
  for(const z of [-b,b]){
   for(const [y,len,h] of [[head+.9*d,1.3,.44],[head+1.46*d,2.8,.62],[head+2.15*d,3.6,.72]]){
    const k=len*d/2
    outline('肘木','wood',[[-k,0],[k,0],[k,-h*d*.45],[k*.55,-h*d],[-k*.55,-h*d],[-k,-h*d*.45]],d*.76,s*a,y,z)
    box('斗','rail',s*a,y,z,.78*d,.54*d,1.68*d)
   }
  }
  box('桁','wood',0,head+2.58*d,s*b,2*R,.75*d,.64*d)
  box('母屋','wood',0,roof(0,s*b).y-.74*d,s*b,2*R,.74*d,.64*d)
  for(const t of signs)post('束','wood',t*a,head+2.91*d,s*b,.48*d,roof(0,s*b).y-head-3.9*d,'cube')
  box('梁','wood',s*a,head+2.85*d,0,d*.72,.66*d,depth+1.8*d)
  post('束','wood',s*a,head+3*d,0,d*.68,4*d,'cube')
  for(const t of signs)beam('叉首','wood',V(s*a,head+3*d,t*b),V(s*a,peak-d,0),.42*d)
  for(const z of [-J+.23,J-.23])box('縁束','wood',s*(B-.28),F/2+.1,z,.32,F-.2,.32)
  beam('階桁','rail',V(s*.61*a,F-.3,J),V(s*.61*a,.19,J+7*run),.29,.38)
 }
 box('棟木','rail',0,peak-.73*d,0,2*R,d*.64,d*.74)
 const cy=roof(a,c).y
 box('向拝桁','wood',0,cy-.81*d,c,2*R,.82*d,.57*d)
 box('虹梁','wood',0,cy-1.73*d,c,L+w,.57*d,.52*d)
 for(const s of signs)box('斗','rail',s*a,cy-1.27*d,c,1.38*d,.55*d,w)
 layer('screens')
 for(let i=-6;i<=6;i++){
  const step=2*J/13
  box('縁板','wood',0,F-.09,i*step,2*B,.18,step-.017)
 }
 for(const s of signs){
  for(let i=0;i<12;i++)box('板壁','wood',s*a,F+H/2,-b+(i+.5)*depth/12,.16,H,depth/12)
  box('板壁','wood',s*.39*L,F+H/2,b,.22*L,H,.22)
  box('方立','rail',s*.278*L,F+H/2,b+.12,.2,H,.22)
  box('扉','rail',s*.136*L,F+H/2,b,.26*L,H,.19)
  for(let i=0;i<5;i++)box('扉板','wood',s*(i+.5)*.05*L,F+H/2,b+.105,.05*L-.014,H-.12,.04)
  for(const y of [.13,.5,.87]){
   box('八双金具','edge',s*.208*L,F+H*y,b+.16,.14*L,.12,.06)
   for(const f of [.16,.22,.26])put('鋲','gold',V(s*f*L,F+H*y,b+.2),stock.ball,[.062,.062,.062])
  }
  box('金具','edge',s*.026*L,F+H*.45,b+.18,.21,.38,.07)
  put('飾金具','gold',V(s*.026*L,F+H*.45,b+.24),stock.ball,[.17,.17,.1])
 }
 box('板壁','wood',0,F+H/2,-b,L,H,.2)
 for(const z of [-b,b])box('小壁','cream',0,head+1.29*d,z,L-d,1.94*d,.13)
 function railing(x,z,X,Z,count){
  for(let i=0;i<=count;i++){
   const u=i/count,px=x+(X-x)*u,pz=z+(Z-z)*u
   post('束','wood',px,F,pz,rail,F*.42,'cube')
   if(!i||i===count)post('金具','edge',px,F+F*.42,pz,rail*1.12,.12,'cube')
  }
  for(const y of [.09,.19,.36])beam('高欄','wood',V(x,F+y*F,z),V(X,F+y*F,Z),rail*.78,rail*.78,y===.36)
 }
 for(const s of signs){
  railing(s*(B-.18),-J+.14,s*(B-.18),J-.14,6)
  railing(s*(B-.18),J-.14,s*.77*a,J-.14,2)
  for(const i of [0,1])beam('登高欄','wood',V(s*.74*a,F+F*(.18+.18*i),J),V(s*.74*a,.2+F*(.18+.18*i),J+7*run),rail*.84)
  for(let j=0;j<4;j++)post('束','wood',s*.74*a,F-2*j*rise,J+2*j*run,rail,1.38,'cube')
 }
 railing(-B+.18,-J+.14,B-.18,-J+.14,7)
 for(const end of [-back,front]){
  layer('rafters')
  for(let i=-15;i<=15;i++){
   const x=R*i/16
   for(let j=0;j<10;j++)beam('垂木','wood',roof(x,end*j/10,-.29*d),roof(x,end*(j+1)/10,-.29*d),r,r*1.22)
   box('木口','cream',x,roof(x,end).y-.29*d,end,r,r*1.22,.06)
  }
  sweep('茅負','rail',samples(32,t=>roof((2*t-1)*R,end,-.29*d)),.21*d)
  layer('roof')
  sheet('屋根','roof',(u,v)=>roof((2*u-1)*R,v*end),32,30)
  sheet('軒付','ox',(u,v)=>roof((2*u-1)*R,end,-v*.16*d),40,1)
  for(let j=1;j<=Math.ceil(Math.abs(end)/.22);j++){
   const z=end*j/Math.ceil(Math.abs(end)/.22)
   sweep('葺足','cap',samples(26,t=>roof((2*t-1)*R,z)),.023)
  }
  for(const s of signs){
   sheet('破風','wood',(u,v)=>roof(s*R,u*end,-v*d*.99),32,1)
   for(const dy of [0,-.87*d])sweep('破風縁','rail',samples(24,t=>roof(s*R,end*t,dy)),.052)
   sweep('覆輪','edge',samples(24,t=>roof(s*R,end*t,.055)),.096)
  }
 }
 for(const [dy,w,c] of [[.12,.66,'edge'],[.32,.5,'cap'],[.51,.35,'roof']])
  sweep('大棟',c,samples(30,t=>roof((2*t-1)*(R+.42),0,dy)),w/2)
 for(const s of signs){
  box('棟端','edge',s*(R+.18),peak+.58,0,.33,.92,.74)
  box('飾金具','gold',s*(R+.36),peak+.58,0,.04,.28,.28).rotation.x=.785
  outline('懸魚','wood',[[-.56,0],[.56,0],[.48,-.78],[.74,-1.11],[.33,-1.17],[0,-1.64],[-.33,-1.17],[-.74,-1.11],[-.48,-.78]],.13,s*(R+.08),peak,0,Math.PI/2)
  put('六葉','gold',V(s*(R+.16),peak-.87,0),stock.ball,[.13,.41,.41])
 }
}
