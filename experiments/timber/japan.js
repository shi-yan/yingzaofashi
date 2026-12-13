// Japanese typology studies. Coordinates in nominal shaku. Front +Z.
// Bay counts and profiles are experimental inputs, not a shared historical module.
function japaneseParts(type,get){
 const house=type==='shoin',farm=type==='minka'
 const nx=house?2*Math.round(get('rooms',3,2,4)):farm?Math.round(get('bays',6,5,8)):2*Math.round(get('pairs',2,2,3))+1
 const nz=house?2:farm?3:3
 const span=get('span',house?6.3:farm?6:8,6,9)
 const a=nx*span/2,b=nz*span/2
 const floor=house?1.95:farm?1.5:3
 const head=floor+(house?8:farm?8.4:12)
 const pitch=farm?get('pitch',53,45,60):0
 return {type,nx,nz,span,a,b,floor,head,pitch,open:get('open',.84,0,1)}
}

function japanese(shop,p){
 const {box,beam,layer,post,put,outline,sweep,sheet}=shop
 const {a,b,nx,nz,floor:F,head:H,span:L}=p
 const house=p.type==='shoin',farm=p.type==='minka',temple=!house&&!farm
 const wood=temple?'red':farm?'deep':'rail',trim=temple?'ox':farm?'ox':'deep'
 const veranda=house?3.2:farm?0:4
 const diameter=house?.46:farm?.62:1.22
 const X=i=>-a+i*L,Z=j=>-b+j*L
 for(const [name,color] of Object.entries({mat:0xb6ad78,border:0x3e4943,paper:0xfff4d8,earth:0x978167,
  reed:0x937044,cut:0x755339,straw:0xb7955c,bronze:0x405755,ink:0x424540})){
  palette[name]=color
  materials[name]??=materials.wood.clone()
 }
 layer('base')
 if(temple){
  for(const [y,h,x,c] of [[.22,.44,7,'shade'],[.67,.46,6.5,'stone'],[1,.22,6.8,'light']])
   box('基壇',c,0,y,0,2*(a+x),h,2*(b+x))
 }else box('土台下','stone',0,.1,0,2*(a+veranda+.5),.2,2*(b+veranda+.5))
 const ground=temple?1.11:.2
 const sill=F-.36
 const xs=samples(nx,t=>(2*t-1)*a),zs=samples(nz,t=>(2*t-1)*b)
 function column(x,z){
  layer('frame')
  post('礎石','shade',x,ground,z,1.55*diameter,.38,temple?'round':'cube')
  post(temple?'丸柱':'角柱',wood,x,ground+.38,z,diameter,H-ground-.38,temple?'round':'cube')
  if(temple){
   post('根巻','edge',x,ground+.38,z,1.25,.44)
   post('金具','gold',x,H-1.45,z,1.25,.1)
  }
 }
 // Each cross-frame is built around its own pair of posts.
 for(let i=0;i<=nx;i++){
  const x=X(i)
  for(let j=0;j<=nz;j++)if(!i||i===nx||!j||j===nz||(farm?i===2:house?i%2===0:true))column(x,Z(j))
  layer('frame')
  box('梁',trim,x,H-.31,0,diameter,.64,2*b+1.4)
  if(!farm||i>=2)box('大引',wood,x,sill,0,.47,.53,2*(b+veranda))
 }
 for(const z of zs){
  box('桁',wood,0,H-.26,z,2*a+1,.58,diameter)
  if(!farm)box('土台',trim,0,sill,z,2*a+.55,.48,.51)
  else box('土台',trim,L,sill,z,2*a-2*L,.48,.51)
 }
 if(!farm){
  layer('deck')
  for(const s of signs){
   for(let j=1;j<nz;j++)post('縁束',trim,s*(a+veranda-.35),ground,Z(j),.43,F-ground-.16,'cube')
   for(let i=0;i<6;i++){
    const k=veranda*(i+.5)/6
    box('縁板','wood',0,F-.1,s*(b+k),2*(a+veranda),.2,veranda/6-.014)
    box('縁板','wood',s*(a+k),F-.1,0,veranda/6-.014,.2,2*b)
   }
   for(const x of [...xs,-a-veranda+.35,a+veranda-.35])
    post('縁束',trim,x,ground,s*(b+veranda-.35),.43,F-ground-.16,'cube')
   box('縁框',wood,0,sill,s*(b+veranda-.19),2*(a+veranda),.5,.4)
   box('縁框',wood,s*(a+veranda-.19),sill,0,.4,.5,2*b)
  }
 }
 // Sliding pairs share two tracks. The open leaf moves behind the other.
 function panel(x,z,angle,width,height,y,style,open=0){
  const paper=style==='障子',solid=style==='板戸'
  const count=solid?1:2,w=width/count
  for(let k=0;k<count;k++){
   const offset=(k-.5*(count-1))*w+(k?0:open*w)
   function part(n,c,dx,dy,out,sx,sy,sz){
    const pos=V(dx+offset,y+dy,out+.17*k).applyAxisAngle(V(0,1,0),angle)
    box(n,c,x+pos.x,pos.y,z+pos.z,sx,sy,sz,angle)
   }
   part(style,solid?wood:'paper',0,height/2,0,w-.025,height,.11)
   for(const s of signs){
    part('框',trim,s*(w/2-.06),height/2,.06,.12,height,.14)
    part('桟',trim,0,height/2+s*(height/2-.11),.06,w,.22,.14)
   }
   if(paper){
    part('腰板',wood,0,.44,.087,w,.88,.06)
    for(let j=1;j<4;j++)part('組子',wood,(j/4-.5)*w,height/2+.4,.085,.047,height-.8,.058)
    for(let j=0;j<8;j++)part('組子',wood,0,.88+j*(height-.88)/8,.085,w,.055,.058)
   }else if(solid){
    for(let j=1;j<9;j++)part('羽目板',trim,(j/9-.5)*w,height/2,.07,.045,height,.06)
   }else part('引手','ink',k?w*.38:-w*.38,height*.45,.11,.12,.32,.12)
  }
 }
 function exterior(x,z,angle,i,front){
  layer('screens')
  const doorH=house?6.1:farm?6.5:8.8
  const stripe=(n,c,y,h,d,len=L)=>box(n,c,x,y,z,len,h,d,angle)
  stripe('小壁',farm?'rail':'paper',(F+doorH+H)/2,H-F-doorH,.21)
  stripe('長押',wood,F+doorH,.32,.6)
  if(temple){
   const central=front&&i===Math.floor(nx/2)
   if(central){
    for(const s of signs){
     const cx=x+s*L/4
     box('桟唐戸','ox',cx,F+doorH/2,z,L/2-.05,doorH,.34)
     for(const y of [1.2,4.4,7.6]){
      box('桟','red',cx,F+y,z+.2,L/2,.34,.14)
      for(const t of signs)put('鋲','gold',V(cx+t*L*.18,F+y,z+.3),stock.ball,[.18,.18,.14])
     }
    }
   }else{
    stripe('腰壁','paper',F+1.1,2.2,.25)
    stripe('連子窓','edge',F+5.5,6.6,.22)
    for(let j=1;j<19;j++){
     const t=L*(j/19-.5)
     box('連子','red',x+t*Math.cos(angle),F+5.5,z-t*Math.sin(angle),.19,6.6,.37,angle)
    }
    for(const y of [2.2,5.5])stripe('貫',wood,F+y,.32,.5)
   }
  }else if(farm&&front&&i===1){
   panel(x-L*.27,z,angle,L*.46,F+doorH-ground,ground,'板戸')
  }else panel(x,z,angle,L,doorH,F,front&&(!farm||i>=2)?'障子':'板戸',front&&!farm&&i%2===0?p.open:0)
 }
 for(const s of signs){
  for(let i=0;i<nx;i++)exterior(X(i+.5),s*b,s===1?0:Math.PI,i,s===1)
  for(let j=0;j<nz;j++)exterior(s*a,Z(j+.5),s*Math.PI/2,j,false)
 }
 layer('floor')
 if(house){
  // Eight mats per two-bay room with a central pair and six perimeter mats.
  for(let i=0;i<nx;i+=2){
   layer('floor')
   const cx=X(i+1),w=L/2
   for(const [dx,dz,turn] of [[-1,-1.5,0],[1,-1.5,0],[-1,1.5,0],[1,1.5,0],
     [-1.5,0,1],[-.5,0,1],[.5,0,1],[1.5,0,1]]){
    const x=cx+dx*w,z=dz*w
    box('畳','mat',x,F-.1,z,L,.2,w,turn*Math.PI/2)
    for(const s of signs)box('畳縁','border',x+s*turn*(w/2-.05),F,z+s*(1-turn)*(w/2-.05),L,.024,.095,turn*Math.PI/2)
   }
   layer('screens')
   if(i)for(const s of signs)panel(X(i),s*L/2,Math.PI/2,L,6.1,F,'襖',p.open)
  }
  layer('screens')
  const alcove=X(nx-1.5)
  box('床の間','wood',alcove,F+.18,-b+.85,L,.36,1.7)
  box('掛軸','paper',alcove,F+3.5,-b+.25,1.93,4.6,.08)
  box('墨絵','ink',alcove,F+3.8,-b+.32,.17,2.4,.08)
  for(const s of signs)box('違い棚',trim,X(nx-.5)+s*L*.16,F+3+s*.58,-b+.68,L*.6,.16,1.32)
  layer('base')
  for(let j=0;j<3;j++)box('沓脱石','stone',-a+L*.4,j*.225+.24,b+veranda+(2.55-j)*.95,5-j*.36,.48+j*.45,1.05)
 }else if(farm){
  box('土間','earth',X(1),.24,0,2*L,.22,2*b)
  box('床板','wood',L,F-.12,0,2*a-2*L,.24,2*b)
  box('上がり框','rail',X(2),F/2,0,.34,F,2*b)
  box('腰板',wood,0,F/2,-b,2*a,F,.22)
  for(const s of signs)box('腰板',wood,s*a,F/2,0,.22,F,2*b)
  // Split the front plinth at the earthen entrance.
  box('腰板',wood,L,F/2,b,2*a-2*L,F,.22)
  box('腰板',wood,X(.5),F/2,b,L,F,.22)
  box('囲炉裏','ox',X(3),F+.04,0,3.8,.1,3.8)
  box('灰','shade',X(3),F+.1,0,3.2,.08,3.2)
  layer('screens')
  for(let j=0;j<3;j++)panel(X(nx-2),Z(j+.5),Math.PI/2,L,6.5,F,'襖',.8)
 }else{
  box('床板','wood',0,F-.12,0,2*a,.24,2*b)
  for(let i=0;i<7;i++){
   const h=i<4?ground+(F-ground)*(4-i)/4:ground*(7-i)/4
   box(i<4?'木階':'石階',i<4?'wood':'stone',0,h/2,b+veranda+.37+i*.75,L*1.35,h,.76)
  }
  function rail(a,b,n){
   for(let i=0;i<=n;i++){
    const q=a.clone().lerp(b,i/n)
    post('束','red',q.x,F,q.z,.28,2.4,'cube')
    if(i===0||i===n)put('擬宝珠','bronze',V(q.x,F+2.58,q.z),stock.ball,[.5,.65,.5])
   }
   for(const h of [.5,1.32,2.2]){
    const dy=V(0,h,0)
    beam('高欄','red',a.clone().add(dy),b.clone().add(dy),.22,.22,h===2.2)
   }
  }
  const x=a+veranda-.4,z=b+veranda-.4
  for(const s of signs){
   rail(V(s*x,F,z),V(s*x,F,-z),9)
   rail(V(s*x,F,z),V(s*L*.72,F,z),6)
  }
  rail(V(x,F,-z),V(-x,F,-z),12)
 }
 if(farm)farmRoof(shop,p)
 else tiledRoof(shop,p,temple)
}

function tiledRoof(shop,p,temple){
 const {layer,box,post,outline,beam,put,sheet,sweep}=shop
 const {a,b,head:H,nx,nz,span:L}=p
 const over=temple?7.6:4.6,B=b+over,A=a+over
 const hip=temple?B:over-1, ridge=A-hip
 const color=temple?'red':'rail',cap=temple?H+2.25:H+.24
 const slope=temple?.24:.46
 const height=t=>cap+1.06+(t-over)*(slope+.28*(t+over)/B)
  +(temple?2.15*Math.max(0,1-t/over)**2:0)
 const peak=height(B)
 layer('frame')
 if(temple){
  for(let j=1;j<nz;j++)for(let i=1;i<nx;i++)
   post('柱上束','red',i*L-a,H,j*L-b,1,cap-H,'cube')
  function cross(x,z){
   post('大斗','ox',x,H,z,1.62,.72,'cube')
   for(const turn of [0,Math.PI/2]){
    outline('肘木','red',[[-2.1,.75],[2.1,.75],[2.1,.38],[1.47,0],[-1.47,0],[-2.1,.38]],.6,x,H+.59,z,turn)
    for(const i of [-1,0,1]){
     if(turn&&i===0)continue
     box('巻斗','cream',x+1.58*i*Math.cos(turn),H+1.57,z+1.58*i*Math.sin(turn),.7,.55,.7)
    }
   }
  }
  for(const s of signs){
   for(let i=0;i<=nx;i++)cross(-a+i*L,s*b)
   for(let j=1;j<nz;j++)cross(s*a,-b+j*L)
   for(const k of [0,1.58]){
    box('丸桁','red',0,cap-k*.43,s*(b+k),2*a+4,.72,.73)
    box('丸桁','red',s*(a+k),cap-k*.43,0,.73,.72,2*b+4)
   }
  }
 }
 // The exposed lower purlins share the hip break with the roof shell.
 for(let i=0;i<=nx;i++){
  const x=i*L-a
  const run=Math.min(B,A-Math.abs(x))
  box('小屋梁',color,x,cap,0,.53,.68,2*b+1)
  for(const z of [0,-b/2,b/2]){
   if(temple&&Math.abs(x)>A-B+Math.abs(z)+.01)continue
   const h=height(Math.min(run,B-Math.abs(z)))-cap-.78
   if(h>0)post('小屋束',color,x,cap,z,.45,h,'cube')
  }
 }
 if(temple)for(const s of signs){
  const x=s*ridge
  box('梁','red',x,cap,0,.64,.68,2*b+1)
  for(const z of [0,-b/2,b/2])post('小屋束','red',x,cap,z,.52,height(B-Math.abs(z))-cap-.78,'cube')
 }
 for(const z of [-b,-b/2,0,b/2,b]){
  const t=B-Math.abs(z)
  box(z?'母屋':'棟木',color,0,height(t)-.78,z,2*(A-Math.min(t,hip)),.53,.54)
 }
 if(temple)for(const s of signs)for(const t of signs){
  beam('登梁','ox',V(s*a,cap,t*b),V(s*ridge,peak-.73,0),.59)
  box('桁','red',s*(ridge+b/2),height(B-b/2)-.78,0,.5,.53,b)
 }
 layer('roof')
 if(!temple)for(const s of signs){
  const g=B-hip,x=s*ridge,y=height(hip)
  outline('妻壁','paper',[[-g,0],[g,0],[0,peak-y]],.2,x,y,0,Math.PI/2)
  box('妻梁','deep',x,y+.12,0,.4,.34,2*g)
  post('束','deep',x,y,0,.37,peak-y,'cube')
  for(const t of signs){
   beam('叉首','deep',V(x,y,t*g*.6),V(x,peak-.35,0),.26)
   for(const dy of [-.25,.05])sweep('破風',dy<0?'paper':'edge',samples(16,q=>V(x+s*.23,height(hip+q*g)+dy,t*g*(1-q))),.22)
  }
  outline('懸魚','deep',[[-.45,0],[.45,0],[.3,-.8],[.56,-1],[0,-1.66],[-.56,-1],[-.3,-.8]],.18,x+s*.46,peak,0,Math.PI/2)
 }
 for(let i=0;i<4;i++){
  const end=i%2,wide=end?B:A,deep=end?A:B,run=end?hip:B
  const point=(x,t,h=0)=>{
   const curl=Math.max(0,(Math.abs(x)-wide+over)/over)
   return V(x,height(t)+h+(temple?1.36:.45)*curl**3,deep-t).applyAxisAngle(V(0,1,0),i*Math.PI/2)
  }
  const at=(u,t,h=0)=>point((2*u-1)*(wide-Math.min(t,hip)),t,h)
  layer('rafters')
  const count=Math.floor(wide/.72)
  for(let j=1-count;j<count;j++){
   const x=wide*j/count,len=!end&&wide-Math.abs(x)>=hip?run:Math.min(run,wide-Math.abs(x))
   sweep('垂木',color,samples(12,t=>point(x,t*len,-.37)),.145)
   beam('木口',temple?'cream':'wood',point(x,-.06,-.35),point(x,.12,-.35),.25,.34)
  }
  sweep('隅木',color,samples(16,t=>at(1,t*hip,-.34)),.34)
  layer('roof')

  for(const [start,stop] of [[0,Math.min(run,hip)],[hip,run]]){
   if(stop<=start)continue
   sheet('野地板','rail',(u,t)=>at(u,start+(stop-start)*t,-.15),48,20)
   sheet('屋根','roof',(u,t)=>at(u,start+(stop-start)*t),48,20)
  }
  for(const [h,c] of [[-.22,'paper'],[0,'edge']])sweep('茅負',c,samples(60,q=>at(q,0,h)),.13)
  if(temple){
   const m=Math.ceil(wide/.62)
   for(let j=1-m;j<m;j++){
    const x=j*wide/m,len=Math.min(run,wide-Math.abs(x))
    sweep('丸瓦','cap',samples(16,t=>point(x,t*len)),.167)
    beam('軒丸瓦','ridge',point(x,-.21),point(x,.05),.44,.44,true)
   }
  }else{
   for(let j=.42;j<run;j+=.42)sweep('葺足','cap',samples(36,q=>at(q,j)),.033)
  }
  for(const dy of [.12,.42])sweep('隅棟','edge',samples(32,q=>at(1,q*hip,dy)),dy===.12?.3:.18)
 }
 for(let j=0;j<(temple?5:3);j++){
  const y=peak+j*.25
  sweep('大棟',j%2?'roof':'edge',samples(32,t=>V((ridge+.45)*(2*t-1),y+.42*(2*t-1)**8,0)),.43-j*.04)
 }
 for(const s of signs){
  const x=s*(ridge+.4)
  box('棟端','edge',x,peak+.73,0,.65,temple?1.8:1.2,1.07)
  if(temple){
   put('鬼瓦','cap',V(x,peak+1.51,0),stock.ball,[1.12,1.36,1.68])
   for(const z of signs)put('鬼瓦','ridge',V(x,peak+1,z*.74),stock.ball,[.94,.97,.94])
  }
 }
}

function farmRoof(shop,p){
 const {box,layer,beam,post,sheet,put}=shop
 const {a,b,nx,span:L,head:H,pitch}=p
 const slope=Math.tan(pitch*Math.PI/180),peak=H+slope*b,edge=b+1.7
 const y=z=>peak-Math.abs(z)*slope
 layer('frame')
 for(let i=0;i<=nx;i++){
  const x=i*L-a
  for(const s of signs){
   beam('扠首','deep',V(x,H,s*b),V(x,peak+.5,-s*.5/slope),.58,.58,true)
   for(const t of [.08,.38,.69])put('縄','straw',V(x,y(t*b),t*b*s),stock.ball,[.94,.94,.94])
  }
  for(const h of [.38,.69])box('合掌梁','deep',x,y(h*b),0,.47,.46,2*b*h+.54)
 }
 for(const s of signs)for(let j=0;j<=5;j++){
  const z=s*b*j/5
  if(j||s===1)beam('母屋','rail',V(-a-1,y(z)+.23,z),V(a+1,y(z)+.23,z),.32,.32,true)
 }
 layer('attic')
 for(const s of signs){
  const x=s*(a+.36)
  for(let j=-20;j<=20;j++){
   const z=j*b/21,h=y(z)-H
   const cut=Math.abs(z)<b*.47&&Math.abs(z)>b*.026
   if(!cut)box('妻板','rail',x,H+h/2,z,.19,h,b/21-.015)
   else{
    let last=H
    for(const f of [.69,.38]){
     const low=y(b*f)+.22
     if(low+1.97>=y(z)||Math.abs(z)>b*(f===.69?.47:.19))continue
     box('妻板','rail',x,(low+last)/2,z,.19,low-last,b/21-.015)
     last=low+1.97
    }
    box('妻板','rail',x,(last+y(z))/2,z,.19,y(z)-last,b/21-.015)
   }
  }
  for(const f of [.69,.38]){
   box('貫','ox',x,y(b*f),0,.49,.38,2*b*f)
   box('鴨居','ox',x,y(b*f)+2.24,0,.46,.24,2*(b*f-2.24/slope))
  }
  post('束','deep',x,H,0,.44,peak-H,'cube')
  for(const f of [.69,.38]){
   const low=y(b*f)+.22
   const w=b*(f===.69?.47:.19)
   box('窓奥','ink',x-s*.24,low+.98,0,.09,1.96,2*w)
   for(const t of signs)box('窓枠','deep',x,low+.98,t*w,.35,2.1,.22)
  }
 }
 layer('roof')
 // Fixed seed gives the thatch a stable cut edge and fine streaks down-slope.
 let state=321
 const rand=()=> (state=state*16807%2147483647)/2147483647
 const map=texture(1024,(ctx,n)=>{
  ctx.fillStyle='#997950';ctx.fillRect(0,0,n,n)
  for(let i=0;i<42000;i++){
   ctx.fillStyle=rand()<.5?'#422c1840':'#ffe6b73d'
   ctx.fillRect(rand()*n,rand()*n,1.4,rand()*180)
  }
 })
 map.colorSpace=T.SRGBColorSpace
 shop.thatch=map
 palette.reed=0xffffff
 const end=a+2.25
 for(const s of signs){
  const pt=(x,z,h)=>V(x,y(z)+h,s*z)
  const face=sheet('茅葺','reed',(u,v)=>pt((2*u-1)*end,v*edge,2.05),64,32)
  const uv=[]
  for(let j=0;j<=64;j++)for(let k=0;k<=32;k++)uv.push(j/32,k/32)
  face.geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  sheet('茅下地','cut',(u,v)=>pt((2*u-1)*end,v*edge,.6),2,2)
  sheet('軒付','cut',(u,v)=>pt((2*u-1)*end,edge,.6+v*1.45),2,2)
  for(const t of signs){
   sheet('ケラバ','cut',(u,v)=>pt(t*end,u*edge,.6+v*1.45),2,2)
   beam('破風','deep',pt(t*(end-.27),0,.49),pt(t*(end-.27),edge,.49),.32)
  }
  for(let j=0;j<440;j++){
   const x=(2*rand()-1)*end
   box('茅端',rand()<.5?'straw':'cut',x,y(edge)+1.32,s*edge,.044,1.38+rand()*.18,.068)
  }
 }
 for(const s of signs)box('棟押え','deep',0,peak+1.81,s*.42,2*end+.5,.38,.38)
 for(let i=0;i<=nx;i++){
  const x=i*L-a
  beam('烏踊り','rail',V(x,peak+1.67,-1.36),V(x,peak+1.67,1.36),.3)
 }
}
