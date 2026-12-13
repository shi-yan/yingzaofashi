// Index the actual cover triangles by plan position. This also checks the
// chords of curved roof sectors without assuming an ideal cone or pitch.
function cover(panels){
 if(!panels.length)throw Error('Missing roof covering')
 const cells=new Map(),key=(x,z)=>4096*x+z
 for(const {geometry:g} of panels){
  const v=g.attributes.position
  for(let j=0;j<g.index.count;j+=3){
   const [a,b,c]=[0,1,2].map(i=>g.index.getX(j+i))
   const x=v.getX(a),z=v.getZ(a),y=v.getY(a)
   const bx=v.getX(b)-x,bz=v.getZ(b)-z,cx=v.getX(c)-x,cz=v.getZ(c)-z
   const det=bx*cz-bz*cx
   if(Math.abs(det)<1e-10)continue
   const height=(X,Z)=>{
    const u=((X-x)*cz-(Z-z)*cx)/det,w=(bx*(Z-z)-bz*(X-x))/det
    if(Math.min(u,w,1-u-w)>=-1e-6)return y+u*(v.getY(b)-y)+w*(v.getY(c)-y)
   }
   for(let i=Math.floor(x+Math.min(0,bx,cx));i<=x+Math.max(0,bx,cx);i++)
    for(let k=Math.floor(z+Math.min(0,bz,cz));k<=z+Math.max(0,bz,cz);k++){
     const id=key(i,k)
     if(!cells.has(id))cells.set(id,[])
     cells.get(id).push(height)
    }
  }
 }
 return p=>{
  let top
  for(const fn of cells.get(key(Math.floor(p.x),Math.floor(p.z)))||[]){
   const y=fn(p.x,p.z)
   if(y!==undefined&&(top===undefined||y>top))top=y
  }
  return top
 }
}
export function roofClearance(data,V,c){
 const {inventory}=data
 const hall=c.frontBays>1
 const covers=[cover(inventory.filter(m=>m.name===(hall?'瓦面':'望板')))]
 for(const tier of [1,2]){
  const panels=inventory.filter(m=>m.name==='腰檐'&&m.userData.tier===tier)
  if(panels.length)covers.push(cover(panels))
 }
 const names=new Set('雷公柱 角梁 椽 閘檔板 桁 山面桁 脊桁 枕頭木 檐桁 金桁 圓桁 抹角梁 扒梁 井口扒梁 太平梁 交金墩 由戧 老角梁 仔角梁 檐椽 腦椽 飛檐椽 椽頭 腰檐角梁 桁碗 挑檐桁'.split(' '))
 const errors={}
 let checks=0
 for(const m of inventory){
  if(!names.has(m.name))continue
  const bearing=['桁碗','挑檐桁'].includes(m.name)
  const tier=m.userData.tier||(bearing&&covers.length>1?1:0)
  const height=covers[tier],v=m.geometry.attributes.position,p=V()
  m.updateMatrix()
  const probe=()=>{
   p.applyMatrix4(m.matrix)
   const y=height(p)
   if(y===undefined){
    if(m.name==='雷公柱')throw Error('Uncovered king post')
    // The inward end of a saddle can extend inside the clerestory.
    const turn=2*Math.PI/[4,6,8,c.circlePosts][c.planShape]
    const a=Math.atan2(p.x,p.z)
    const run=Math.hypot(p.x,p.z)*(c.planShape===3?1:Math.cos(a-turn*Math.round(a/turn)))
    if(!hall&&bearing&&run>c.bayWidth/2+.001)errors[tier+m.name+" exposed"]=true
    return
   }
   checks++
   const k=tier+m.name
   if(p.y-y>(errors[k]||1e-5))errors[k]=p.y-y
  }
  for(let i=0;i<v.count;i++){
   p.fromBufferAttribute(v,i)
   probe()
   if(['挑檐桁','檐桁','金桁','老角梁','腰檐角梁','由戧'].includes(m.name)){
    for(let j=1;j<16;j++){
     p.fromBufferAttribute(v,i)
     p.y*=1-j/16
     probe()
    }
   }
  }
 }
 if(!checks)throw Error('No member beneath roof')
 return errors
}
