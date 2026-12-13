// Reconstruct the assembled building from the same validated settings as Studio.
let renderer,building,garden,camera,previewAspect
async function initPreview(stage=()=>{}){
 await stage('組裝構件 · Assembling model')
 loadSettings()
 if(cfg.finish==='technical')cfg.finish='painted'
 const canvas=document.querySelector('#view'),panel=canvas.parentElement
 renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true})
 renderer.outputColorSpace=T.SRGBColorSpace
 building=buildDesign(cfg)
 finishDesign(building,cfg)
 const scene=new T.Scene()
 scene.background=new T.Color(0xf2eee6)
 scene.add(building.root,new T.HemisphereLight(0xfffcf4,0xe4d4bd,Math.PI*.65))
 const sun=new T.DirectionalLight(0xfff4de,Math.PI*.86)
 sun.position.set(-44,65,48)
 scene.add(sun)
 if(cfg.landscape){
  await stage('載入樹木中… · Loading trees…')
  garden=await loadGarden(cfg.treeSeed)
  positionGarden(garden,building)
  scene.add(garden)
 }
 const params=new URLSearchParams(location.hash.slice(1))
 const pose=(params.get('camera')||'').split(',').map(Number)
 const valid=pose.length===10&&pose.every(n=>Number.isFinite(n)&&Math.abs(n)<1e5)&&pose[6]>0&&pose[7]>.1&&pose[7]<10
 previewAspect=valid?pose[7]:480/355
 const target=V(),offset=V()
 let height
 if(valid){
  target.fromArray(pose)
  offset.fromArray(pose,3)
  height=pose[6]
 }else{
  const box=new T.Box3(),matrix=new T.Matrix4()
  building.root.traverse(m=>{
   if(!m.isMesh)return
   const g=m.geometry
   if(!g.boundingBox)g.computeBoundingBox()
   if(m.isInstancedMesh){
    for(let i=0;i<m.count;i++){
     m.getMatrixAt(i,matrix)
     box.union(g.boundingBox.clone().applyMatrix4(matrix))
    }
   }else box.union(g.boundingBox)
  })
  const size=box.getSize(V())
  const span=Math.max(size.x,size.z,garden?2*garden.children[1].position.x+10:0)
  target.y=box.max.y/2
  height=Math.max((box.max.y+span*.275)*1.29,span*1.4/previewAspect)
  offset.set(.76,.32,1).setLength(height/(2*Math.tan(16*Math.PI/180)))
 }
 const half=height/2
 camera=cfg.viewMode==='ortho'?new T.OrthographicCamera(-half*previewAspect,half*previewAspect,half,-half,.05,5000):
  new T.PerspectiveCamera(32,previewAspect,.05,5000)
 if(camera.isPerspectiveCamera)camera.zoom=offset.length()*Math.tan(16*Math.PI/180)/half
 if(valid)camera.setViewOffset(previewAspect,1,pose[8]*previewAspect,pose[9],previewAspect,1)
 camera.position.copy(target).add(offset)
 const orbit=new T.OrbitControls(camera,canvas)
 orbit.target.copy(target)
 orbit.update()
 function renderFrame(){
  const w=Math.floor(Math.min(panel.clientWidth,panel.clientHeight*previewAspect))
  renderer.setSize(w,Math.round(w/previewAspect))
  renderer.render(scene,camera)
 }
 await stage('繪製模型 · Rendering model')
 renderFrame()
 let scheduled=false
 function draw(){
  if(scheduled)return
  scheduled=true
  requestAnimationFrame(()=>{
   scheduled=false
   renderFrame()
  })
 }
 orbit.addEventListener('change',draw)
 new ResizeObserver(draw).observe(panel)
}
