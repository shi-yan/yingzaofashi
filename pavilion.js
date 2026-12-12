// Plan coordinates use x,z. The vertical axis is y. Dimensions are in chi.
const T=THREE, V=(x,y,z)=>new T.Vector3(x,y,z), tau=Math.PI*2
const palette={
 stone:0xb8afa0,light:0xd0c9bb,shade:0x958976,base:0x88765f,
 red:0xa63820,ox:0x71261c,rail:0xbc4928,cream:0xf1ce8c,wood:0xb56a37,
 gold:0xd39b47,deep:0x1f4847,jade:0x37766c,blue:0x356061,
 roof:0x344753,cap:0x4b616e,edge:0x25313a,ridge:0x47606a,finial:0xc58939
}
const stock={
 cube:new T.BoxGeometry(),round:new T.CylinderGeometry(.5,.5,1,20),
 ball:new T.SphereGeometry(.5,16,10),cone:new T.CylinderGeometry(.25,.5,1,20)
}
for(const [id,b64] of Object.entries(timber)){
 const g=new T.STLLoader().parse(Uint8Array.from(atob(b64),c=>c.charCodeAt(0)).buffer)
 stock[id]=g.rotateX(-Math.PI/2).scale(.1,.1,.1)
 // Fit joinery to the clear opening. Structural meshes retain their origins.
 if(id==="leaf"||id==="lattice-double"){
  g.center();g.computeBoundingBox()
  const size=g.boundingBox.getSize(new T.Vector3())
  g.scale(1/size.x,1/size.y,1/size.z)
 }

}
const materials={}
for(const [key,color] of Object.entries(palette)){
 materials[key]=new T.MeshStandardMaterial({color:new T.Color(color).convertSRGBToLinear(),roughness:.83,metalness:key==='finial'?.38:0,side:T.DoubleSide})
}
function footprint(cfg){
 const rect=cfg.shape==='rect', n=rect?4:+cfg.shape
 const w=cfg.width/2,d=rect?cfg.depth/2:w
 function outline(extra=0){
  if(rect)return [[w+extra,d+extra],[-w-extra,d+extra],[-w-extra,-d-extra],[w+extra,-d-extra]].map(([x,z])=>V(x,0,z))
  const r=(w+extra)/Math.cos(Math.PI/n)
  return Array.from({length:n},(_,i)=>{
   const a=Math.PI/2+(i-.5)*tau/n
   return V(r*Math.cos(a),0,r*Math.sin(a))
  })
 }
 const corners=outline(),posts=[],bays=[],cross=[]
 function line(a,b,num,angle){
  const row=[]
  for(let i=0;i<num;i++){
   const p=a.clone().lerp(b,i/num), q=a.clone().lerp(b,(i+1)/num)
   posts.push({p,angle})
   row.push([p,q])
  }
  return row
 }
 for(let j=0;j<n;j++){
  const a=corners[j],b=corners[(j+1)%n]
  bays.push(line(a,b,rect?(j%2?cfg.nz:cfg.nx):cfg.splits,Math.atan2(b.x-a.x,b.z-a.z)))
 }
 if(cfg.layout==='inner'){
  if(rect){
   for(let i=1;i<cfg.nx;i++){
    const x=w-2*w*i/cfg.nx
    cross.push([V(x,0,d),V(x,0,-d)])
    for(let j=1;j<cfg.nz;j++)posts.push({p:V(x,0,d-2*d*j/cfg.nz),angle:0})
   }
   for(let j=1;j<cfg.nz;j++){
    const z=d-2*d*j/cfg.nz
    cross.push([V(-w,0,z),V(w,0,z)])
   }
  }else{
   const inner=outline(-w*.48)
   inner.forEach((p,i)=>{
    posts.push({p,angle:i*tau/n})
    cross.push([p,inner[(i+1)%n]],[p,corners[i]])
   })
  }
 }
 return {outline,rect,w,d,n,posts,bays,cross}
}
// Equal purlin intervals from the volume 5 roof-4 study. t runs eave to ridge.
function foldLine(steps){
 const line=[1]
 for(let i=1;i<steps;i++)line.push(line[i-1]*(steps-i)/(steps-i+1)-.1/2**(i-1))
 return [...line,0].reverse()
}
function pavilion(cfg){
 const plan=footprint(cfg),{outline,rect,w,d,n,posts,bays,cross}=plan
 const root=new T.Group(),levels=[],batches=new Map(),raw=new Map()
 const pos=new T.Object3D(),axis=V(0,1,0)
 let group,storey=0
 function layer(name,color){
  group=new T.Group()
  group.name=(storey&&floors>1?storey+'F · ':'')+name
  group.userData={color,count:0}
  levels.push(group)
  root.add(group)
 }
 function place(type,paint,p,x,y,z,rotation=0){
  const key=levels.length+'-'+type+'-'+paint
  if(!batches.has(key))batches.set(key,{group,type,paint,matrices:[]})
  pos.position.copy(p)
  pos.scale.set(x,y,z)
  if(typeof rotation==='number')pos.rotation.set(0,rotation,0)
  else pos.quaternion.setFromUnitVectors(axis,rotation)
  pos.updateMatrix()
  batches.get(key).matrices.push(pos.matrix.clone())
  group.userData.count++
 }
 function rod(a,b,width,depth,c,type='cube',over=0){
  const dir=b.clone().sub(a),len=dir.length()
  if(len<1e-5)return
  const mid=a.clone().lerp(b,.5)
  if(type==='cube'&&Math.abs(dir.y)<1e-6)place(type,c,mid,len+over,depth,width,-Math.atan2(dir.z,dir.x))
  else place(type,c,mid,width,len+over,depth,dir.normalize())
 }
 function cyl(p,y,r,h,c,type='round'){place(type,c,V(p.x,y+h/2,p.z),r,h,r)}
 function face(a,b,c,m){
  const key=levels.length+'-'+m
  if(!raw.has(key))raw.set(key,{group,m,vertices:[]})
  if(a.distanceToSquared(b)<1e-12||b.distanceToSquared(c)<1e-12||a.distanceToSquared(c)<1e-12)return
  raw.get(key).vertices.push(a.x,a.y,a.z,b.x,b.y,b.z,c.x,c.y,c.z)
 }
 function quad(a,b,c,d,m){face(a,b,c,m);face(a,c,d,m)}
 const up=(p,h)=>V(p.x,h,p.z)
 function band(points,y,width,height,paint){
  points.forEach((a,i)=>rod(up(a,y),up(points[(i+1)%n],y),width,height,paint,'cube',width*.85))
 }
 function slab(extra,y,h,paint){
  const pts=outline(extra)
  pts.forEach((p,i)=>{
   const q=pts[(i+1)%n]
   face(V(0,y+h,0),up(q,y+h),up(p,y+h),paint)
   face(V(0,y,0),up(p,y),up(q,y),paint)
   quad(up(p,y),up(p,y+h),up(q,y+h),up(q,y),paint)
  })
 }
 const factor=[0,.6,.55,.5,.48,.44,.4,.35,.3][cfg.grade]/.4
 const dia=1.44*factor, floors=cfg.floors||1,enclosed=cfg.walls&&cfg.walls!=='open'
 let deck=1.6,bearing
 const center=V(0,0,0)
 layer('臺基 · Platform','stone')
 slab(2.25,0,.26,'shade')
 slab(2.08,.26,.24,'light')
 slab(1.9,.5,.75,'stone')
 slab(2.02,1.25,.12,'shade')
 slab(2.17,1.37,.23,'light')
 const stepWidth=Math.min(9,bays[0][0][0].distanceTo(bays[0][0][1])*.78)
 const doorIndex=Math.floor((bays[0].length-1)/2)
 const entry=bays[0][doorIndex],front=entry[0].clone().lerp(entry[1],.5)
 for(let i=0;i<5;i++){
  place('cube',i%2?'stone':'light',V(front.x,(i+1)*.16,front.z+2.32+(4-i)*.64),stepWidth,(i+1)*.32,.68)
 }
 for(const sign of [-1,1]){
  const x=front.x+sign*(stepWidth/2+.18)
  rod(V(x,.23,d+5.28),V(x,1.77,d+2.1),.58,.55,'stone')
 }
 // Local x runs along the bay, local z points out of the building.
 function infill(doors,top){
  layer(doors?'門扇 · Doors':cfg.walls==='plaster'?'牆壁 · Walls':'窗牖與壁 · Windows & walls',doors?'rail':'cream')
  bays.forEach((side,i)=>side.forEach(([a,b],j)=>{
   const entry=i===0&&j===doorIndex
   if(entry!==doors)return
   const dir=b.clone().sub(a).normalize(),out=V(dir.z,0,-dir.x)
   const angle=-Math.atan2(dir.z,dir.x),mid=a.clone().lerp(b,.5)
   const at=(x,y,z=0)=>up(mid,deck+y).addScaledVector(dir,x).addScaledVector(out,z)
   const width=a.distanceTo(b)-dia*.92,h=top-deck-1.25*factor
   const trim=Math.min(.21,width*.08),clear=width-2*trim
   const box=(x,y,z,w,h,d,c)=>place('cube',c,at(x,y,z),w,h,d,angle)
   for(const s of [-1,1])box(s*(width-trim)/2,h/2,0,trim,h,.42,'ox')
   box(0,h-.15,0,clear,.3,.42,'red')
   box(0,.14,0,clear,.28,.42,'ox')
   if(doors){
    const gap=Math.min(clear,8,h*.78),leaf=gap/2,turn=(storey>1?-1:1)*(cfg.opening||0)*Math.PI/180
    const tall=Math.min(h-.65,10)
    if(clear>gap)for(const s of [-1,1])box(s*(clear+gap)/4,h/2,0,(clear-gap)/2,h-.6,.23,'wood')
    box(0,tall+.42,0,clear,.28,.44,'red')
    if(h>tall+.86)box(0,(h+tall+.26)/2,0,clear,h-tall-.86,.2,'deep')
    for(const s of [-1,1]){
     const hinge=at(s*leaf,.28+tall/2,.18)
     const rot=angle+s*turn
     const local=(x,z)=>hinge.clone().add(V(-s*x,0,z).applyAxisAngle(axis,rot))
     place('leaf','red',local(leaf/2,0),leaf*.99,tall,.27,rot)
     place('round','gold',local(leaf*.82,-.18),.26,.26,.26)
     for(const y of [-.41,.41])place('cube','ox',local(leaf/2,-.14).add(V(0,y*tall,0)),leaf*.99,.19,.09,rot)
    }
   }else if(cfg.walls==='plaster'){
    box(0,h/2,0,clear,h-.56,.22,'cream')
    box(0,.76,0,clear,.96,.3,'wood')
   }else{
    const sill=Math.min(2.6,h*.29),tall=h-sill-.36
    box(0,sill/2,0,clear,sill-.09,.25,'ox')
    box(0,sill,0,clear,.25,.48,'red')
    box(0,sill-.16,0,clear,.06,.5,'gold')
    const count=Math.max(1,Math.round(clear/2.75))
    for(let k=0;k<count;k++){
     const x=clear*((k+.5)/count-.5)
     place('lattice-double','wood',at(x,sill+tall/2,.04),clear/count,tall,.22,angle)
     box(x,sill/2,0,clear/count*.87,sill*.64,.31,'red')
    }
   }
  }))
 }
 for(storey=1;storey<=floors;storey++){
  if(storey>1){
   layer('樓板 · Floor deck','wood')
   band(outline(),bearing+.21,.8,.42,'deep')
   slab(2.1,bearing+.42,.4,'wood')
   deck=bearing+.82
   band(outline(2.1),deck-.2,.23,.4,'red')
   band(outline(2.1),deck-.08,.25,.08,'gold')
  }
  const seat=deck+.55+.4*factor,top=seat+cfg.height
  for(const {p} of posts){
   place('cube','shade',up(p,deck+.13),dia*1.48,.26,dia*1.48)
   cyl(p,deck+.26,dia*1.38,.29,'light','cone')
   place('base','stone',up(p,deck+.55),factor,factor,factor)
  }
  layer('鉤闌 · Railings','rail')
  if(cfg.rails&&(!enclosed||storey>1))bays.forEach((side,i)=>side.forEach(([a,b],j)=>{
   if(storey===1&&!i&&j===doorIndex)return
   if(storey>1){
    const rim=outline(1.96),v=rim[i],u=rim[(i+1)%n]
    a=v.clone().lerp(u,j/side.length);b=v.clone().lerp(u,(j+1)/side.length)
    cyl(a,deck,.35,2.95,'ox');cyl(a,deck+2.95,.39,.28,'gold','ball')
   }
   const len=a.distanceTo(b),count=Math.max(2,Math.round(len/2.8))
   for(const [h,thick,c] of [[.36,.32,'ox'],[1.78,.21,'rail'],[1.94,.08,'gold'],[2.65,.23,'rail']])
    rod(up(a,deck+h),up(b,deck+h),.31,thick,c)
   for(let k=1;k<count*3;k++){
    const p=a.clone().lerp(b,k/(count*3))
    const large=k%3===0
    place('cube',large?'ox':'rail',up(p,deck+(large?1.53:1.04)),large?.23:.115,large?2.24:1.4,large?.23:.115)
    if(large)place('cube','gold',up(p,deck+2.46),.38,.18,.38)
   }
  }))
  if(enclosed){infill(false,top);infill(true,top)}
  layer('柱 · Columns','red')
  for(const {p} of posts){
   place('hall-post','red',up(p,seat),factor,cfg.height/7.2,factor)
   for(const [y,h,c] of [[seat,.23,'ox'],[seat+.22,.07,'gold'],[top-1.05,.075,'gold'],[top-.95,.76,'ox'],[top-.19,.17,'gold']])
    cyl(p,y,dia*1.05,h,c)
  }
  layer('闌額 · Lintels','jade')
  for(const [a,b] of [...bays.flat(),...cross]){
   for(const [offset,width,height,c] of [[-.68,.68,.98,'deep'],[-1.2,.73,.1,'gold'],[-.17,.84,.15,'wood'],[-.045,.9,.09,'gold'],[-.7,.71,.22,'jade']])
    rod(up(a,top+offset*factor),up(b,top+offset*factor),width*factor,height*factor,c)
  }
  layer('斗栱 · Bracket sets','wood')
  for(const {p,angle} of posts){
   for(const [id,x,z,y,rotation] of joint){
    const origin=V(x*.04*factor,y*.04*factor,-z*.04*factor).applyAxisAngle(axis,angle).add(up(p,top))
    place(id,({lu:'deep',san:'gold',jiao:'jade',hua:'wood',nidao:'rail',ling:'wood'})[id],origin,factor,factor,factor,angle+rotation*Math.PI/180)
   }
  }
  bearing=top+2.16*factor
 }
 storey=0
 // Each lower apron ends at the bases of the next tier's short posts.
 const span=Math.min(w,d),offset=cfg.eaves
 const folded=rect&&cfg.tiers===1&&cfg.profile==='fold'
 const ordinates=foldLine(4)
 const slope=folded?2/3:cfg.pitch/100
 for(let tier=0;tier<cfg.tiers;tier++){
  const last=tier===cfg.tiers-1
  const ring=span*Math.pow(.68,tier)
  const eave=ring+offset*Math.pow(.76,tier)
  const inner=last?0:ring*.68
  // The end slopes stop at the gable sill. The long slopes then
  // continue to the ridge at constant width.
  const xie=last&&rect&&cfg.roof==='xie'
  const run=xie?d+eave-span:eave-inner
  const half=w+eave-span,stop=xie?Math.min(.36,half*.48/run):1
  const gableX=half-run*stop,foldSpan=xie?d:ring
  const height=(folded?foldSpan:run)*slope
  const base=bearing+.78
  function elevation(t){
   if(!folded)return base+height*(.5*t+.5*t*t)
   const x=4*(1-(1-t)*run/foldSpan)
   const j=Math.max(0,Math.min(3,Math.floor(x)))
   return base+height*(ordinates[j]+(ordinates[j+1]-ordinates[j])*(x-j))
  }
  const start=outline(eave-span),finish=outline(inner-span)
  const lift=Math.min(2.15,eave*.13)*cfg.lift/100
  const panels=[]
  layer('椽架 · Roof frame '+(tier+1),'wood')
  if(tier===0){
   band(outline(0),bearing+.18,.58,.36,'deep')
   band(outline(0),bearing+.4,.61,.09,'gold')
   cross.forEach(([a,b])=>rod(up(a,bearing+.18),up(b,bearing+.18),.48,.36,'wood'))
  }
  for(let side=0;side<n;side++){
   const next=(side+1)%n, a=start[side],b=start[next],c=finish[side],f=finish[next]
   const length=a.distanceTo(b),endLength=c.distanceTo(f)
   const endPanel=xie&&side%2===1,maxT=endPanel?stop:1
   function point(s,t,dy=0){
    const p=a.clone().lerp(b,s)
    if(xie){
     p.x*=1-run*Math.min(t,stop)/half
     p.z*=1-t
    }else p.lerp(c.clone().lerp(f,s),t)
    p.y=elevation(t)+lift*Math.pow(Math.abs(2*s-1),4)*Math.pow(Math.max(0,1-t/stop),3)+dy
    return p
   }
   // A fixed lateral offset keeps rafter and tile courses parallel until the hip.
   function course(u,t,dy=0){
    const len=xie?length-2*run*Math.min(t,stop):length*(1-t)+endLength*t
    return point(len<.0001?.5:.5+u/len,t,dy)
   }
   function limit(u){
    const cutoff=(length-2*Math.abs(u))/(xie?2*run:length-endLength)
    return cutoff>=stop?maxT:cutoff
   }
   panels.push({maxT,length,point,course,limit})
   const rafterCount=Math.ceil(length/.88)
   for(let k=0;k<rafterCount;k++){
    const u=length*((k+.5)/rafterCount-.5),tmax=limit(u)
    for(let j=0;j<5;j++){
     const aa=course(u,tmax*j/5,-.29),bb=course(u,tmax*(j+1)/5,-.29)
     rod(aa,bb,.245,.245,'wood','round',.06)
    }
    rod(course(u,0,-.29),course(u,.02,-.29),.255,.255,'cream','round',.07)
   }
   for(let k=0;k<8;k++){
    rod(point(0,k*stop/8,-.33),point(0,(k+1)*stop/8,-.33),.46,.46,'ox','cube',.13)
   }
   const purlins=folded?[.25,.5,.75].map(x=>1-(1-x)*foldSpan/run):[.12,.45,.75]
   for(const t of purlins){
    if(t>maxT)continue
    for(let j=0;j<12;j++)rod(point(j/12,t,-.56),point((j+1)/12,t,-.56),.34,.35,'ox','cube',.08)
   }
   const eaveSupport=Math.min(maxT,(eave-ring)/run)
   // Short posts and cross-ties connect the upper purlin line to the bearing ring.
   if(tier===0){
    const a=point(0,eaveSupport,-.52)
    const connections=[...bays[side].map(([p],i)=>i/bays[side].length),.5]
    for(const s of new Set(connections)){
     const foot=point(s,eaveSupport,-.48)
     const brace=point(s,Math.min(.93,maxT,eaveSupport+.24),-.48)
     if(foot.y>bearing+.3)place('cube','red',up(foot,(bearing+foot.y)/2),.47,foot.y-bearing,.47)
     rod(up(foot,bearing+.23),brace,.32,.32,'wood')
    }
    if(side<n/2){
     const first=rect?point(.5,eaveSupport,-.52):a
     rod(up(first,bearing+.25),up(first.clone().negate(),bearing+.25),.46,.51,'wood')
    }
   }
   for(let j=0;j<12;j++){
    const p=point(j/12,eaveSupport,-.51),q=point((j+1)/12,eaveSupport,-.51)
    rod(p,q,.48,.43,'deep','cube',.05)
    if(tier>0&&j%3===0&&p.y>bearing+.25)place('cube','wood',up(p,(bearing+p.y)/2),.51,p.y-bearing,.51)
   }
  }
  layer('屋面 · Roof '+(tier+1),'cap')
  for(const {point,course,limit,length,maxT} of panels){
   const count=Math.ceil(length/.53),spacing=length/count
   const samples=folded?[0,...Array.from({length:17},(_,i)=>1-(1-i/16)*foldSpan/run)]:Array.from({length:15},(_,i)=>i/14)
   const rows=[...new Set([...samples,stop])].filter(t=>t<=maxT).sort((a,b)=>a-b)
   for(let j=0;j<24;j++){
    const s=j/24,r=(j+1)/24
    for(let k=0;k<rows.length-1;k++){
     const t=rows[k],u=rows[k+1]
     quad(point(s,t),point(r,t),point(r,u),point(s,u),'roof')
     quad(point(s,t,-.14),point(s,u,-.14),point(r,u,-.14),point(r,t,-.14),'wood')
    }
    quad(point(s,0),point(s,0,-.16),point(r,0,-.16),point(r,0),'edge')
    rod(point(s,0,-.23),point(r,0,-.23),.2,.23,'deep','cube',.05)
    rod(point(s,0,-.38),point(r,0,-.38),.23,.075,'gold','cube',.045)
   }
   for(let i=0;i<count;i++){
    const u=(i+.5)*spacing-length/2,end=limit(u)
    const ribs=Math.max(2,Math.ceil(end*run/.9))
    for(let j=0;j<ribs;j++){
     const t=j/ribs*end,v=(j+1)/ribs*end
     for(let k=0;k<4;k++){
      const roll=(a,b)=>course(u+Math.cos(a*Math.PI/4)*.115,b,.022+Math.sin(a*Math.PI/4)*.115)
      quad(roll(k,t),roll(k+1,t),roll(k+1,v),roll(k,v),'cap')
     }
    }
    rod(course(u,0,.01),course(u,.015,.01),.27,.27,'ridge','round',.095)
   }
   const hip=t=>point(0,t,.19+.34*Math.pow(1-t,12))
   for(let i=0;i<18;i++){
    rod(hip(i*stop/18),hip((i+1)*stop/18),.46,.46,'ridge','round',.08)
    rod(hip(i*stop/18).add(V(0,-.22,0)),hip((i+1)*stop/18).add(V(0,-.22,0)),.53,.42,'edge','cube',.08)
   }
   const tip=hip(0)
   cyl(tip,tip.y-.1,.48,.47,'finial','ball')
  }
  if(!last){
   layer('腰簷 · Upper supports '+(tier+1),'red')
   const rim=outline(inner-span),y=base+height
   band(rim,y+.17,.52,.4,'ox')
   const neck=2.05
   for(let i=0;i<n;i++){
    const a=rim[i],b=rim[(i+1)%n],count=Math.ceil(a.distanceTo(b)/.67)
    rod(up(a,y+1.04),up(b,y+1.04),.14,1.7,'deep')
    for(let j=0;j<count;j++)place('cube',j%6?'wood':'rail',up(a.clone().lerp(b,j/count),y+1),.23,2,.23)
    cyl(a,y,.76,neck,'red')
   }
   band(rim,y+1.78,.54,.15,'gold')
   band(rim,y+1.95,.63,.2,'red')
   bearing=y+neck
  }
  if(last){
   const y=base+height, corners=outline(-span)
   const a=xie?V(gableX,0,0):corners[0],b=xie?V(-gableX,0,0):corners[2]
   if(a.distanceTo(b)>.1){
    rod(up(a,y+.15),up(b,y+.15),.8,.68,'ridge','cube',.55)
    rod(up(a,y+.54),up(b,y+.54),.68,.68,'edge','round',.54)
    for(const p of [a,b]){
     cyl(p,y+.4,.85,1.05,'ridge','cone')
     cyl(p,y+1.4,.43,.5,'finial','ball')
    }
   }else{
    for(const [off,r,h,m,type] of [[0,1.8,.55,'ridge','round'],[.55,1.35,.45,'finial','cone'],[.95,1.05,1.12,'finial','ball'],[2,.6,.45,'gold','cone'],[2.42,.32,.65,'finial','cone']])
     cyl(center,y+off,r,h,m,type)
   }
  }
  if(xie){
   layer('山花 · Gable ends','red')
   const sill=elevation(stop),halfBase=run*(1-stop)
   for(const sign of [-1,1]){
    const g=(z,y,offset=0)=>V(sign*(gableX+offset),y,z)
    rod(g(-halfBase,sill+.1),g(halfBase,sill+.1),.45,.3,'ridge')
    for(const side of [-1,1]){
     const edge=(t,dy=0)=>g(side*run*(1-t),elevation(t)+dy)
     for(let i=0;i<20;i++){
      const t=stop+(1-stop)*i/20,u=stop+(1-stop)*(i+1)/20
      const a=edge(t),b=edge(u)
      quad(up(a,sill),a,b,up(b,sill),'red')
      rod(edge(t,.15),edge(u,.15),.48,.48,'ridge','round',.05)
      rod(edge(t,-.14),edge(u,-.14),.35,.35,'ox','round',.05)
      if(i>=3)rod(edge(t,-.31),edge(u,-.31),.16,.16,'gold','round',.04)
     }
    }
    const radius=(height+base-sill)*.22
    for(const scale of [1,.56]){
     const pts=Array.from({length:5},(_,i)=>g(Math.sin(i*Math.PI/2)*radius*scale,sill+radius*(1.6+Math.cos(i*Math.PI/2)*scale),.04))
     for(let i=0;i<4;i++)rod(pts[i],pts[i+1],radius*.1,radius*.1,'gold','round',.04)
    }
   }
  }
 }
 for(const {group,type,paint,matrices} of batches.values()){
  const mesh=new T.InstancedMesh(stock[type],materials[paint],matrices.length)
  matrices.forEach((m,i)=>mesh.setMatrixAt(i,m))
  mesh.name=type+' · '+paint
  mesh.castShadow=mesh.receiveShadow=true
  mesh.frustumCulled=false
  group.add(mesh)
 }
 for(const {group,m,vertices} of raw.values()){
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  geo.computeVertexNormals()
  const mesh=new T.Mesh(geo,materials[m])
  mesh.name=m
  mesh.castShadow=mesh.receiveShadow=true
  group.add(mesh)
 }
 return {root,levels:levels.filter(l=>l.children.length),plan}
}
