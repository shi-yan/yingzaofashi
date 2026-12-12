function texture(size,draw){
 const c=document.createElement('canvas')
 c.width=c.height=size
 draw(c.getContext('2d'),size)
 const t=new THREE.CanvasTexture(c)
 t.wrapS=t.wrapT=THREE.RepeatWrapping
 t.anisotropy=8
 return t
}
function drawGrain(ctx,n){
 const im=ctx.createImageData(n,n), d=im.data
 let seed=17
 const rand=()=> (seed=seed*16807%2147483647)/2147483647
 const bands=Array.from({length:n},()=>rand()*15)
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  const a=x*2*Math.PI/n,b=y*2*Math.PI/n
  const r=y+6*Math.sin(a+3*Math.sin(b))+2*Math.cos(2*a+6*b)+1.1*Math.sin(3*a+10*b)
  const wave=Math.sin(r*.2577+2*Math.sin(b*8)+Math.sin(a+b*2))
  const val=wave*7-24*Math.pow(Math.max(0,wave),12)+rand()*9+bands[Math.floor(r+n)%n]-11+4*Math.cos(b*12+a)
  const j=4*(x+n*y)
  d[j]=195+val;d[j+1]=137+val;d[j+2]=83+val*.85;d[j+3]=255
 }
 ctx.putImageData(im,0,0)
}
function timberTexture(){
 return texture(1024,drawGrain)
}
