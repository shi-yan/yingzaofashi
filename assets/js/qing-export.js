// Preserve the selected local variant, rotate Y up into STL Z up, and use
// the same nominal display scale as Studio (300 mm per chi).
function qingTriangles(variant){
 const g=variant.geo,pos=g.attributes.position,index=g.index
 const points=[],faces=[],map=new Map(),edges=new Map()
 const vertex=i=>{
  const p=new T.Vector3().fromBufferAttribute(pos,index?index.getX(i):i).multiply(variant.scale).multiplyScalar(300)
  const v=[p.x,-p.z,p.y].map(x=>+x.toFixed(5)),key=v.join(',')
  if(!map.has(key)){map.set(key,points.length);points.push(v)}
  return map.get(key)
 }
 for(let i=0;i<(index||pos).count;i+=3){
  const a=vertex(i),b=vertex(i+1),c=vertex(i+2)
  if(a===b||a===c||b===c)continue
  faces.push([a,b,c])
  for(const [u,v] of [[a,b],[b,c],[c,a]]){
   const key=u<v?u+':'+v:v+':'+u
   edges.set(key,(edges.get(key)||0)+1)
  }
 }
 const box=new T.Box3().setFromPoints(points.map(p=>new T.Vector3(...p)))
 const center=box.getCenter(new T.Vector3())
 for(const p of points){p[0]-=center.x;p[1]-=center.y;p[2]-=box.min.z}
 return {points,faces,closed:[...edges.values()].every(n=>n===2)}
}
function qingSTL({points,faces}){
 const bytes=new ArrayBuffer(84+50*faces.length),v=new DataView(bytes)
 v.setUint32(80,faces.length,true)
 for(const [i,face] of faces.entries()){
  const [a,b,c]=face.map(j=>new T.Vector3(...points[j]))
  const normal=T.Triangle.getNormal(a,b,c,new T.Vector3())
  const data=[...normal.toArray(),...a.toArray(),...b.toArray(),...c.toArray()]
  data.forEach((n,j)=>v.setFloat32(84+50*i+4*j,n,true))
 }
 return bytes
}
function qingFiles(item){
 const hide=!!item.assembly
 for(const a of [$('#scad'),$('#stl')]){
  if(a.href)URL.revokeObjectURL(a.href)
  a.removeAttribute('href')
  a.hidden=hide
 }
 all('#tabs button')[1].hidden=hide
 if(hide){if(tab===1)tab=0;return}
 const data=qingTriangles(item.variant)
 item.closed=data.closed
 item.code='// '+item.zh+' · '+item.en+' | mm | '+(data.closed?'mesh study':'open surface, not a printable solid')+'\n// 300 mm per model chi. Preserve aspect ratio by default.\nsize_factor = 1;\nscale([size_factor,size_factor,size_factor]) polyhedron(\n points='+JSON.stringify(data.points)+',\n faces='+JSON.stringify(data.faces.map(([a,b,c])=>[a,c,b]))+', convexity=16);'
 for(const ext of ['scad','stl']){
  const a=$('#'+ext)
  a.download='qing-'+item.zh+'-'+item.variant.dims.join('x')+(item.variant.cut>1?'-cut'+item.variant.cut:'')+'.'+ext
  a.href=URL.createObjectURL(new Blob([ext==='stl'?qingSTL(data):item.code],{type:ext==='stl'?'model/stl':'text/plain'}))
 }
}
