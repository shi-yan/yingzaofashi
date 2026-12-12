// Cue positions follow the edited shots, including when their speeds change.
export const projectURL='https://shi-yan.github.io/yingzaofashi/'
export function captions(timeline){
 const at=prefix=>timeline.find(shot=>shot.file.startsWith('clips/'+prefix)).start
 const section=at('10c-'),explode=at('12-'),focus=at('14-'),bill=at('19-')
 const steps=at('21-'),atlas=at('22-'),pdf=at('23-')
 return [
  [0,3.5,'Traditional Chinese timber buildings look intricate. Many parts fit like LEGO bricks.'],
  [3.5,7.15,'The 1103 Treatise on Architectural Methods (營造法式) specified part sizes and shapes.'],
  [7.15,10.1,'With AI’s help, we turned those rules into a 3D model you can adjust.'],
  [10.1,section+1.3,'Change the shape, floors and roof to design your own building.'],
  [section+1.3,explode-.55,'Look inside with a rotating cross section.'],
  [explode,explode+4,'Pull the building apart to see how the pieces fit.',955],
  [focus,focus+3.8,'Inspect the interlocking brackets, or dougong (斗栱).',955],
  [bill,bill+3.2,'Browse the bill of materials.',955],
  [steps,steps+4,'See how to build your pavilion step by step.'],
  [atlas,atlas+3.5,'Explore the Timber Atlas.',185],
  [pdf,pdf+3.6,'Export the assembly manual as a PDF.']
 ].map(([start,end,text,y=1054])=>({start,end,text,y}))
}
function clock(time,ass){
 const units=ass?100:1000,n=Math.round(time*units)
 const pad=x=>String(x).padStart(2,'0')
 const hours=Math.floor(n/units/3600)
 return (ass?hours:pad(hours))+':'+pad(Math.floor(n/units/60)%60)+':'+pad(Math.floor(n/units)%60)
  +(ass?'.':',')+String(n%units).padStart(ass?2:3,'0')
}
export function subtitles(cues){
 return cues.map(({start,end,text},i)=>`${i+1}\n${clock(start,false)} --> ${clock(end,false)}\n${text}\n`).join('\n')
}
// ASS coordinates are scaled by libass for each output resolution.
export function overlay(cues,shot){
 const visible=cues.filter(c=>c.start<shot.end&&c.end>shot.start)
 if(!visible.length)return ''
 const events=visible.map(c=>{
  const start=clock(Math.max(0,c.start-shot.start),true)
  const end=clock(c.end-shot.start,true)
  const title=c.text===projectURL
  const style=title?'Title':'Caption'
  const position=title?'\\fad(350,0)\\pos(960,540)':`\\pos(960,${c.y})`
  const text=c.text.replace('Treatise on Architectural Methods','{\\i1}$&{\\i0}')
  return `Dialogue: 0,${start},${end},${style},,0,0,0,,{${position}}${text}`
 })
 return `[Script Info]
ScriptType: v4.00+
PlayResX: 1920
PlayResY: 1080
ScaledBorderAndShadow: yes
WrapStyle: 2
[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Caption,Liberation Sans,46,&H00FFFFFF,&H00FFFFFF,&H00202020,&H30161210,0,0,0,0,100,100,0,0,4,0,11,2,0,0,0,1
Style: Title,Liberation Sans,66,&H00FFFFFF,&H00FFFFFF,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,0,0,5,0,0,0,1
[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
${events.join('\n')}
`
}
