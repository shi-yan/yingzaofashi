import * as T from 'three'
import {materialLibrary,projection} from './materials.js'
import {FullScreenQuad} from 'three/addons/postprocessing/Pass.js'
import {WebGLPathTracer, GradientEquirectTexture, DenoiseMaterial} from 'three-gpu-pathtracer'

// Flatten in the worker, batching by material to avoid thousands of draw groups.
function build({meshes,maps,view}){
 const scene=new T.Scene()
 const camera=view.fov?new T.PerspectiveCamera(view.fov,view.aspect):new T.OrthographicCamera(view.left,view.right,view.top,view.bottom)
 camera.position.fromArray(view.position)
 camera.quaternion.fromArray(view.rotation)
 Object.assign(camera,{near:view.near,far:view.far,zoom:view.zoom})
 if(view.offset)camera.view={...view.offset}
 camera.updateProjectionMatrix()
 const textures=maps.map(({bitmap,wrapS,wrapT,repeat,srgb})=>{
  const t=new T.Texture(bitmap)
  Object.assign(t,{wrapS,wrapT,flipY:false,colorSpace:srgb?T.SRGBColorSpace:T.NoColorSpace})
  t.repeat.fromArray(repeat)
  t.needsUpdate=true
  return t
 })
 const batches=new Map(),makeMaterial=materialLibrary()
 for(const m of meshes){
  if(!batches.has(m.paint))batches.set(m.paint,[])
  batches.get(m.paint).push(m)
 }
 let triangles=0
 for(const [paint,parts] of batches){
  const {color,map,finish,...props}=paint
  const material=makeMaterial(finish,{...props,color:new T.Color().fromArray(color),map:textures[map]||null,side:T.DoubleSide})
  const g=new T.BufferGeometry()
  let vertices=0,indices=0
  for(const {geometry:{attrs,index},instances} of parts){
   const n=instances?instances.length/16:1,v=attrs.position[0].length/3
   vertices+=n*v
   indices+=n*(index?index.length:v)
  }
  triangles+=indices/3
  const keys={position:3,normal:3}
  if(material.map||material.normalMap)keys.uv=2
  // Match the RGBA attributes generated for uncolored batches by the tracer.
  if(material.vertexColors)keys.color=4
  for(const [name,size] of Object.entries(keys))g.setAttribute(name,new T.BufferAttribute(new Float32Array(size*vertices),size))
  const ids=new Uint32Array(indices)
  let offset=0,cursor=0
  const matrix=new T.Matrix4(),normal=new T.Matrix3(),p=new T.Vector3()
  for(const {geometry,instances,world} of parts){
   const {attrs,index}=geometry
   const base=new T.Matrix4().fromArray(world)
   const count=attrs.position[0].length/3
   const src=Object.fromEntries(Object.entries(attrs).map(([key,args])=>[key,new T.BufferAttribute(...args)]))
   for(let i=0;i<(instances?instances.length:16);i+=16){
    if(instances)matrix.fromArray(instances,i).premultiply(base)
    else matrix.copy(base)
    normal.getNormalMatrix(matrix)
    const flip=matrix.determinant()<0
    const project=projection(finish,geometry,matrix),localNormal=new T.Vector3()
    for(let j=0;j<count;j++){
     const k=offset+j
     p.fromBufferAttribute(src.position,j).applyMatrix4(matrix).toArray(g.attributes.position.array,k*3)
     if(src.normal)p.fromBufferAttribute(src.normal,j).applyNormalMatrix(normal).toArray(g.attributes.normal.array,k*3)
     if(project){
      if(src.normal)localNormal.fromBufferAttribute(src.normal,j)
      project(g.attributes.uv,k,p.fromBufferAttribute(src.position,j),localNormal)
     }else if(keys.uv&&src.uv)g.attributes.uv.copyAt(k,src.uv,j)
     if(keys.color){
      const c=src.color
      g.attributes.color.setXYZW(k,c?.getX(j)??1,c?.getY(j)??1,c?.getZ(j)??1,c?.itemSize===4?c.getW(j):1)
     }
    }
    for(let j=0;j<(index?index.length:count);j+=3){
     for(const d of flip?[0,2,1]:[0,1,2])ids[cursor++]=offset+(index?index[j+d]:j+d)
    }
    offset+=count
   }
  }
  g.setIndex(new T.BufferAttribute(ids,1))
  if(parts.some(m=>!m.geometry.attrs.normal))g.computeVertexNormals()
  scene.add(new T.Mesh(g,material))
 }
 const sky=new GradientEquirectTexture(128)
 sky.topColor.set(0xdcecff)
 sky.bottomColor.set(0xfff2dc)
 sky.update()
 scene.environment=sky
 scene.background=sky
 scene.environmentIntensity=1.35
 const sun=new T.DirectionalLight(0xffead0,3.5)
 sun.position.set(-44,65,48)
 const ground=new T.Mesh(new T.PlaneGeometry(2000,2000),new T.MeshStandardMaterial({color:0xd6cebd}))
 ground.rotation.x=-Math.PI/2
 ground.position.y=-.04
 scene.add(ground,sun)
 return {scene,camera,triangles}
}

const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms))
self.onmessage=async({data})=>{
 let renderer,tracer,quad,gl
 try{
  const {width,height,samples}=data
  const canvas=new OffscreenCanvas(width,height)
  renderer=new T.WebGLRenderer({canvas,powerPreference:'low-power'})
  gl=renderer.getContext()
  if(!gl.getExtension('EXT_color_buffer_float'))throw Error('Floating point WebGL2 targets unavailable')
  const debug=gl.getExtension('WEBGL_debug_renderer_info')
  postMessage({stage:'Building scene',gpu:debug?gl.getParameter(debug.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER)})
  renderer.toneMapping=T.ACESFilmicToneMapping
  renderer.toneMappingExposure=1.05
  const {scene,camera,triangles}=build(data)
  postMessage({stage:'Building BVH',triangles})
  tracer=new WebGLPathTracer(renderer)
  tracer.renderDelay=0
  tracer.renderToCanvas=false
  tracer.bounces=data.bounces??3
  tracer.multipleImportanceSampling=true
  tracer.tiles.set(Math.ceil(width/160),Math.ceil(height/160))
  tracer.setScene(scene,camera)
  quad=new FullScreenQuad(new DenoiseMaterial({sigma:2,threshold:.18}))
  postMessage({stage:'Tracing',ready:true})
  let shown=0,lastUpdate=0
  while(tracer.samples<samples){
   tracer.renderSample()
   if(gl.isContextLost())throw Error('WebGL context lost')
   // Limit outstanding GPU work to one tile and leave a gap for other apps.
   const fence=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0)
   gl.flush()
   await sleep(8)
   let status
   while((status=gl.clientWaitSync(fence,0,0))===gl.TIMEOUT_EXPIRED)await sleep(5)
   if(status===gl.WAIT_FAILED)throw Error('WebGL sync failed')
   gl.deleteSync(fence)
   const now=performance.now()
   if(now-lastUpdate>500&&tracer.samples<samples){
    postMessage({progress:tracer.samples.toFixed(1)})
    lastUpdate=now
   }
   const done=Math.floor(tracer.samples)
   if(done>shown&&(done===1||done%4===0||done===samples)){
    shown=done
    quad.material.map=tracer.target.texture
    if(done===samples){
     // Radius zero passes the same samples through tone mapping alone.
     quad.material.kSigma=0
     quad.render(renderer)
     const raw=canvas.transferToImageBitmap()
     postMessage({raw},[raw])
     quad.material.kSigma=1
    }
    quad.render(renderer)
    const bitmap=canvas.transferToImageBitmap()
    postMessage({done,bitmap},[bitmap])
   }
  }
 }catch(e){postMessage({error:e.stack||String(e)})}
 finally{
  quad?.material.dispose()
  quad?.dispose()
  // 0.0.23 dispose() references a nonexistent _renderQuad. Release the entire
  // private context instead, including both tracer targets and scene resources.
  data.maps.forEach(m=>m.bitmap.close())
  renderer?.dispose()
  gl?.getExtension('WEBGL_lose_context')?.loseContext()
  postMessage({finished:true})
  self.close()
 }
}
