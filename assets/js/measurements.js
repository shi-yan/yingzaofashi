// The studio and its GLB export use the same illustrative scale.
function dimensions(chi){
 const n=x=>+x.toFixed(4)
 const cm=chi*30,inches=cm/2.54,ft=Math.floor(n(inches)/12)
 return [+chi.toFixed(5)+' 尺',cm>=100?n(cm/100)+' m':n(cm)+' cm',(ft?ft+'′ ':'')+n(inches-ft*12)+'″']
}
// Project dimension lines from the actual local axes of the selected
// instance. Choose the outermost parallel edge as the camera orbits.
function drawMeasurements({svg,camera,point,size,rotation,path,labels,top,bottom}){
 const w=svg.clientWidth,h=svg.clientHeight
 const project=p=>{
  const q=p.clone().project(camera)
  return new T.Vector2((q.x+1)*w/2,(1-q.y)*h/2)
 }
 const center=project(point)
 const axes=[new T.Vector3(1),new T.Vector3(0,1),new T.Vector3(0,0,1)]
 if(rotation)axes.forEach(v=>v.applyQuaternion(rotation))
 const used=[],lines=[],tags=[]
 const small=w<600,boxH=small?42:48
 const at=(base,i,amount)=>base.clone().addScaledVector(axes[i],amount*size[i]/2)
 function draw(i,points,axis){
  const a=points[0],b=points.at(-1)
  const vec=b.clone().sub(a).normalize(),normal=new T.Vector2(-vec.y,vec.x)
  const mid=a.clone().lerp(b,.5)
  if(normal.dot(mid.clone().sub(center))<0)normal.negate()
  if(!normal.length())normal.set(0,1)
  const shifted=points.map(p=>p.clone().addScaledVector(normal,small?19:30))
  const l=shifted[0],r=shifted.at(-1)
  const xy=p=>p.x+','+p.y
  const tick=p=>'M'+xy(p.clone().addScaledVector(normal,-6).addScaledVector(vec,-4))+' L'+xy(p.clone().addScaledVector(normal,6).addScaledVector(vec,4))
  lines.push('<path d="M'+xy(a)+' L'+xy(l)+' L'+shifted.slice(1).map(xy).join(' ')+' L'+xy(b)+tick(l)+tick(r)+'"/>')
  const anchor=l.clone().lerp(r,.5)
  const [title,value]=labels(i,axis)
  const boxW=Math.min(w-8,Math.max(small?122:142,Math.max(title.length+4,value.length+2)*(small?6.2:7.2)))
  let x,y
  for(const shift of [0,-1,1,-2,2,-3,3]){
   x=Math.max(boxW/2+4,Math.min(w-boxW/2-4,anchor.x+normal.x*(boxW/2+8)))
   y=Math.max(top??(small?64:103),Math.min(h-(bottom??(small?82:100)),anchor.y+normal.y*40+shift*(boxH+5)))
   if(!used.some(p=>Math.abs(p.x-x)<(p.width+boxW)/2+3&&Math.abs(p.y-y)<boxH+3))break
  }
  used.push({x,y,width:boxW})
  lines.push('<path d="M'+xy(anchor)+' L'+x+','+y+'"/>')
  tags.push('<g transform="translate('+x+' '+y+')"><rect x="'+(-boxW/2)+'" y="'+(-boxH/2)+'" rx="5" width="'+boxW+'" height="'+boxH+'"/><text y="-4">'+title+'</text><text y="13">'+value+'</text></g>')
 }
 if(path){
  draw(0,path.map(project),'L')
  const tangent=path.at(-1).clone().sub(path[0]).normalize()
  const radius=tangent.cross(new T.Vector3(0,1,0)).normalize().multiplyScalar(size[1]/2)
  draw(1,[project(path[0].clone().sub(radius)),project(path[0].clone().add(radius))],'Ø')
 }else for(let i=0;i<3;i++){
  const candidates=[]
  for(const u of [-1,1])for(const v of [-1,1]){
   const p=at(at(point,(i+1)%3,u),(i+2)%3,v)
   const a=project(at(p,i,-1)),b=project(at(p,i,1))
   const dir=b.clone().sub(a).normalize()
   const delta=a.clone().lerp(b,.5).sub(center)
   const preference=i===1?delta.x:i===0?-delta.y:delta.y
   candidates.push({a,b,score:Math.abs(dir.cross(delta))+.18*preference})
  }
  const edge=candidates.sort((a,b)=>b.score-a.score)[0]
  draw(i,[edge.a,edge.b],'XYZ'[i])
 }
 svg.innerHTML='<g class="extensions">'+lines.join('')+'</g>'+tags.join('')
}
