// 工程做法 28, dimensions in doukou. Y up, +Z projects towards the eaves.
// W, D, H, base W, base D, taper height, mouth depth, two seat widths.
// The auxiliary cuts and corner treatment are reconstructions.
const qingBlocks={
 平身科:[3,3,2,2.2,2.2,.8,.8,1,1.25],
 柱頭科:[4,3,2,3.2,2.2,.8,.8,2,1.25],
 角科:[4,4,2,3.2,3.2,.8,.8,1,1.25],
 十八斗:[1.8,1.48,1,1.4,1.1,.4,.4,1,1],
 三才升:[1.3,1.48,1,.9,1.1,.4,.4,0,1],
 槽升:[1.3,1.72,1,.9,1.32,.4,.4,0,1.24]
}
function qingBlockGeometry(type){
 const [w,d,h,bw,bd,t,depth,mx,mz]=qingBlocks[type]
 const xs=mx?[-w/2,-mx/2,mx/2,w/2]:[-w/2,w/2],zs=[-d/2,-mz/2,mz/2,d/2]
 const ys=[0,t,h-depth,h],v=[]
 // Tessellate on the same grid above and below the shoulders. Emit only
 // exterior faces so the tapered foot and saddle form one closed timber.
 const filled=(i,j,k)=>i>=0&&i<xs.length-1&&j>=0&&j<3&&k>=0&&k<3&&(j<2||k!==1&&(!mx||i!==1))
 const vertex=([i,j,k])=>[xs[i]*(j?1:bw/w),ys[j],zs[k]*(j?1:bd/d)]
 for(let i=0;i<xs.length-1;i++)for(let j=0;j<3;j++)for(let k=0;k<3;k++){
  if(!filled(i,j,k))continue
  for(let axis=0;axis<3;axis++)for(const sign of [-1,1]){
   const n=[i,j,k];n[axis]+=sign
   if(filled(...n))continue
   const origin=[i,j,k];if(sign>0)origin[axis]++
   for(const bits of sign>0?[0,1,3,0,3,2]:[0,3,1,0,2,3]){
    const p=origin.slice()
    p[(axis+1)%3]+=bits&1;p[(axis+2)%3]+=bits>>1
    v.push(...vertex(p))
   }
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals()
 return g
}
function qingBrackets(shop,u,seat,jumps=3){
 const {layer,put,box,outline}=shop,cache=new Map()
 return function bracket(x,z,angle,kind,halfTurn=Math.PI/4){
  // The diagonal must reach the intersection of two offset eave lines.
  // Keep the saddle opening and central half-lap at their original widths.
  const diagonal=kind==='角科'?1/Math.cos(halfTurn):1
  const stride=3*diagonal
  layer(kind)
  const at=(a,y,b)=>V(a*u,y*u,b*u).applyAxisAngle(V(0,1,0),angle).add(V(x,seat,z))
  const start=shop.inventory.length,column=kind==='柱頭科'
  const mark=course=>{
   for(let i=start;i<shop.inventory.length;i++)shop.inventory[i].userData.course??=course
  }
  function block(type,a,y,b){
   if(!cache.has(type))cache.set(type,qingBlockGeometry(type))
   put(qingBlocks[type][2]===2?'大斗':type,'jade',at(a,y,b),cache.get(type),[u,u,u]).rotation.y=angle
  }
  function profile(name,c,pts,w,y,b,turn=0){
   const key=name+'|'+w+'|'+turn+'|'+pts.flat().join(',')
   const pos=at(0,y,b)
   if(!cache.has(key)){
    const m=outline(name,c,pts.map(([a,h])=>[a*u,h*u]),w*u,...pos.toArray(),angle+turn)
    cache.set(key,m.geometry)
   }else put(name,c,pos,cache.get(key)).rotation.y=angle+turn
  }
  function arm(name,y,b,len,h,lap=0){
   const l=len/2
   const bottom=[[-l,.55*h],[-l+.42,.25*h],[1-l,0]]
   if(lap)bottom.push([-lap/2,0],[-lap/2,h/2],[lap/2,h/2],[lap/2,0])
   profile(name,'blue',[[-l,h],...bottom,[l-1,0],[l-.42,.25*h],[l,.55*h],[l,h]],b?1:1.24,y,b)
   for(const s of signs)block(b?'三才升':'槽升',s*(l-.65),y+h-.4,b)
  }
  // The main block seats a pair of crossed members. Complementary half
  // laps are inferred. Their shoulders and the seat floor share a datum.
  block(kind,0,0,0)
  mark(0)
  const courses=[null,['頭昂'],['單翹','頭昂'],['單翹','頭昂','二昂'],['單翹','重翹','頭昂','二昂']][jumps]
  const lengths=[null,[9.85],[7.1,15.3],[7.1,15.85,21.3],[7.1,13.1,21.85,27.3]][jumps]
  for(let i=0;i<jumps;i++){
   const y=1.2+i*2.6,k=(i+1)*stride,name=courses[i],ang=name.endsWith('昂')
   const width=column&&i===0?2:1,end=k+(ang?2:.55),back=end-lengths[i]-2*(i+1)*(stride-3)
   const notch=i===0?[[.625,2],[.625,1],[-.625,1],[-.625,2]]:[]
   profile(name,'jade',[[back,0],[end-1,0],[end,ang?-1:.55],[end,2],...notch,[back,2]],width,y,0,-Math.PI/2)
   block('十八斗',0,y+1.6,k)
   if(i+1<jumps)block('十八斗',0,y+1.6,-k)
   if(i<2)arm(i?'正心萬拱':'正心瓜拱',y,0,i?9.2:6.2,2,i?0:width+.01)
   if(i)for(const s of signs)arm('單才瓜拱',y+.6,s*(k-stride),6.2,1.4)
   mark(i+1)
  }
  const reach=stride*jumps,y=1.2+jumps*2.6
  for(let i=1;i<jumps;i++){
   for(const s of signs)arm('單才萬拱',y+.6-(jumps-i-1)*2.6,s*stride*i,9.2,1.4)
   // Each long cross arm sits one course above its short counterpart.
   mark(i+2)
  }
  arm('廂拱',y+.6,reach,7.2,1.4)
  const length=[0,12.54,15.6,21.6,27.6][jumps]
  box(column?'桃尖梁':'螞蚱頭','deep',...at(0,y+1,column?-5:0).toArray(),(column?3:1)*u,2*u,(column?2*reach+16:length*diagonal)*u,angle)
  // Vol. 29, 單翹重昂平身科, courses five and six. The rear
  // cross arm sits on the rear block at the previous projection.
  const rear=kind==='平身科'&&jumps===3
  if(rear)block('十八斗',0,y+1.6,-reach)
  mark(jumps+1)
  box('撐頭木','jade',...at(0,y+3,0).toArray(),u,2*u,[0,6,15.54,21.54,27.54][jumps]*diagonal*u,angle)
  if(rear)arm('廂拱',y+3.2,-reach,7.2,1.4)
  // Curved bearing under the outer purlin. Local profile along the projection.
  const r=1.6
  const arc=samples(16,t=>[reach+r*Math.cos(Math.PI*t),y+4+r-r*Math.sin(Math.PI*t)])
  profile('桁碗','wood',[[-reach,0],[reach+2,0],[reach+2,r],...arc.map(([a,b])=>[a,b-y-4]),[-reach,r]],1,y+4,0,-Math.PI/2)
  mark(jumps+2)
 }
}
