// Build iOS-compatible MP4s from a completed trailer take.
import {execFileSync} from 'node:child_process'
import {accessSync, mkdtempSync, renameSync, rmSync} from 'node:fs'
import {join, resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
import {parseArgs} from 'node:util'

const {values}=parseArgs({options:{
 out:{type:'string'},audio:{type:'string'},'audio-only':{type:'boolean'}
}})
const dir=resolve(values.out??fileURLToPath(new URL('generated/',import.meta.url)))
const source=join(dir,'trailer.webm')
const audio=values.audio&&resolve(values.audio)
if(values['audio-only']&&!audio)throw Error('--audio-only requires --audio <soundtrack>')
if(audio)accessSync(audio)
if(!values['audio-only'])accessSync(source)

const formats=[
 {height:1080,level:'4.1',peak:'16M',buffer:'24M'},
 {height:720,level:'3.1',peak:'8M',buffer:'12M'}
]
// Keep the last successful files intact if FFmpeg exits partway through.
const temp=mkdtempSync(join(dir,'.export-'))
const files=[]
function encode(name,args){
 console.log('Encoding',name)
 execFileSync('ffmpeg',['-nostdin','-loglevel','error','-xerror',...args,
  '-map_metadata','-1','-map_chapters','-1','-movflags','+faststart',join(temp,name)],{stdio:'inherit'})
 files.push(name)
}
try{
 for(const {height,level,peak,buffer} of formats){
  const stem='trailer-'+height+'p'
  const silent=stem+'-silent.mp4'
  if(!values['audio-only']){
   const width=height*16/9
   const filters=[
    'fps=30',
    `scale=${width}:${height}:flags=lanczos:out_color_matrix=bt709:out_range=tv`,
    'setsar=1','format=yuv420p'
   ]
   encode(silent,['-i',source,'-map','0:v:0','-an','-vf',filters.join(','),'-fps_mode','cfr','-r','30',
    '-c:v','libx264','-preset','medium','-crf','17','-profile:v','high','-level:v',level,
    '-maxrate',peak,'-bufsize',buffer,'-tag:v','avc1',
    '-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-color_range','tv'])
  }
  if(audio){
   // Loop shorter tracks and end on the last video frame. Reuse the H.264 bitstream.
   const video=join(values['audio-only']?dir:temp,silent)
   encode(stem+'-sound.mp4',['-i',video,'-stream_loop','-1','-i',audio,
    '-map','0:v:0','-map','1:a:0','-c:v','copy','-c:a','aac','-profile:a','aac_low',
    '-b:a','128k','-ar','48000','-ac','2','-shortest'])
  }
 }
 for(const file of files)renameSync(join(temp,file),join(dir,file))
 console.log('Saved',files.length,'MP4 files in',dir)
}finally{
 rmSync(temp,{recursive:true,force:true})
}
