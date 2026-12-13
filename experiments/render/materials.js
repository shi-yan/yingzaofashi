import * as T from 'three'

// Render-only finishes. These are artistic choices, not measured historic samples.
// Projection dimensions are in chi, independent of the scale of each instance.
const finishes={
 wood:     {pattern:'grain',size:[9,3],roughness:.69,relief:.42},
 polished: {pattern:'grain',size:[9,3],roughness:.38,relief:.24,clearcoat:.32,clearcoatRoughness:.26},
 lacquer:  {pattern:'grain',size:[9,3],roughness:.46,relief:.16,clearcoat:.38,clearcoatRoughness:.31},
 stone:    {pattern:'granite',size:[5,5],roughness:.95,relief:.65},
 plaster:  {pattern:'lime',size:[4,4],roughness:.99,relief:.25},
 tile:     {pattern:'clay',size:[3,3],roughness:.67,relief:.32},
 glaze:    {pattern:'clay',size:[3,3],roughness:.32,relief:.12,clearcoat:.55,clearcoatRoughness:.2},
 bronze:   {metalness:.78,roughness:.35},
 pigment:  {roughness:.68},
 gilded:   {roughness:.68}
}

function texture(bytes,n,color=false){
 const map=new T.DataTexture(bytes,n,n)
 if(color)map.colorSpace=T.SRGBColorSpace
 map.wrapS=map.wrapT=T.RepeatWrapping
 map.magFilter=map.minFilter=T.LinearFilter
 map.needsUpdate=true
 return map
}

// Periodic value noise. All scales wrap at the same seam.
function noiseField(){
 let seed=731
 const grid=Float32Array.from({length:256*256},()=>2*(seed=seed*16807%2147483647)/2147483647-1)
 const smooth=t=>t*t*(3-2*t)
 return (x,y,n,m=n)=>{
  x*=n;y*=m
  const i=Math.floor(x),j=Math.floor(y),a=smooth(x-i),b=smooth(y-j)
  const left=i&(n-1),right=(i+1)&(n-1),lo=(j&(m-1))*256,hi=((j+1)&(m-1))*256
  return (1-b)*(grid[lo+left]*(1-a)+grid[lo+right]*a)+b*(grid[hi+left]*(1-a)+grid[hi+right]*a)
 }
}
function pattern(kind){
 const n=512,noise=noiseField(),grain=kind==='grain'
 const height=new Float32Array(n*n),color=new Uint8ClampedArray(n*n*4)
 const normal=new Uint8ClampedArray(color.length),rough=new Uint8ClampedArray(color.length)
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){
  const u=i/n,v=j/n,k=j*n+i
  const cloud=noise(u,v,4)*.6+noise(u,v,16)*.4
  const grit=noise(u,v,128)*.5+noise(u,v,256)*.5
  let h,value
  if(grain){
   const t=v+.018*noise(u,v,4,8)+.006*noise(u,v,8,16)
   const ring=Math.sin(2*Math.PI*(t*23+noise(u,v,4,8)))
   const pores=noise(u,t,32,256)
   h=.36*ring+.42*pores+.22*noise(u,t,8,128)
   value=24*h+12*cloud-15*Math.max(0,ring)**8
  }else if(kind==='granite'){
   const crystals=noise(u,v,64)
   h=.62*grit+.38*crystals
   value=233+21*cloud+42*h-(grit<-.6?36:0)
  }else{
   h=kind==='clay'?.6*noise(u,v,32)+.4*grit:grit
   value=246+10*cloud+13*h
  }
  height[k]=h
  color.set(grain?[196+value,138+value,84+.82*value,255]:[value,value,value,255],4*k)
  rough.set([255,222-30*h+14*cloud,255,255],4*k)
 }
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){
  const k=j*n+i
  const dx=height[j*n+(i+n-1)%n]-height[j*n+(i+1)%n]
  const dy=height[((j+n-1)%n)*n+i]-height[((j+1)%n)*n+i]
  normal.set([128+dx*64,128+dy*64,255,255],4*k)
 }
 return {map:texture(new Uint8Array(color.buffer),n,true),normalMap:texture(new Uint8Array(normal.buffer),n),
  roughnessMap:texture(new Uint8Array(rough.buffer),n)}
}

// Only the gold strokes of the Qing gilded paint atlas receive a metallic response.
// Preserve the atlas UVs and its existing bitmap orientation.
function goldMask(bitmap){
 const n=1024,ctx=new OffscreenCanvas(n,n).getContext('2d')
 ctx.drawImage(bitmap,0,0,n,n)
 const {data}=ctx.getImageData(0,0,n,n)
 for(let i=0;i<data.length;i+=4){
  const gold=data[i]>190&&data[i+1]>130&&data[i+1]-data[i+2]>55
  data[i+1]=gold?120:255
  data[i+2]=gold?205:0
 }
 return texture(new Uint8Array(data.buffer),n)
}

export function materialLibrary(){
 const cache=new Map()
 return (finish,props)=>{
  if(!finish)return new T.MeshStandardMaterial(props)
  const {pattern:kind,relief,size,...surface}=finishes[finish]
  const mat=new T.MeshPhysicalMaterial({...props,...surface})
  if(kind){
   if(!cache.has(kind))cache.set(kind,pattern(kind))
   const maps=cache.get(kind)
   // Lacquer covers the wood colour but leaves a faint relief under the paint.
   mat.map=finish==='lacquer'?null:maps.map
   mat.normalMap=maps.normalMap
   mat.normalScale.setScalar(relief)
   mat.roughnessMap=maps.roughnessMap
  }else if(finish==='gilded'){
   mat.metalness=1
   mat.metalnessMap=mat.roughnessMap=goldMask(mat.map.image)
  }
  return mat
 }
}

// Project in part space before rotating into the scene. Scale each axis by the
// instance transform so a long beam and a short bracket have comparable grain.
export function projection(finish,geometry,matrix){
 const spec=finishes[finish]
 if(!spec?.size)return null
 const position=geometry.attrs.position[0]
 if(!geometry.span){
  const box=new T.Box3().setFromBufferAttribute(new T.BufferAttribute(position,3))
  geometry.span=box.getSize(new T.Vector3())
 }
 const scale=new T.Vector3().setFromMatrixScale(matrix)
 const span=geometry.span.clone().multiply(scale).toArray()
 const axis=span.indexOf(Math.max(...span))
 const [width,height]=spec.size
 const offset=matrix.elements[12]*.137+matrix.elements[14]*.317+matrix.elements[13]*.071
 const coords=[0,0,0]
 return (uv,k,p,normal)=>{
  p.multiply(scale).toArray(coords)
  const x=Math.abs(normal.x),y=Math.abs(normal.y),z=Math.abs(normal.z)
  const face=x>y&&x>z?0:y>z?1:2
  const along=axis===face?(face+1)%3:axis
  uv.setXY(k,coords[along]/width+offset,coords[3-face-along]/height+offset)
 }
}
