// 版門（單扇示意） · Plank door · one leaf
// 營造法式 卷六 · 版門
// One half of a paired door. Batten count follows height. Four infill planks, gaps, spacing and flush backs are illustrative. Pivots and hardware excluded.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  height=100;
  assert(height>=70 && height<=240);
  k=height/10;
  leaf=height/2;
  pivot=min(15,k);
  second=height>=120?pivot:0;
  count=k<=7?5:k<14?7:k<20?9:k<23?11:13;
  cube([pivot,.3*k,height]);
  if(second>0) translate([pivot,0,0]) cube([second,.25*k,height]);
  board=(leaf-pivot-second)/4;
  for(i=[0:3]) translate([pivot+second+i*board,0,0]) cube([board-.06,.2*k,height]);
  for(i=[0:count-1]) translate([.04*leaf,-.5*k,.06*height+i*(.88*height-.8*k)/(count-1)])
    cube([.92*leaf,.5*k,.8*k]);
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷六 · 版門 — Wikisource transcription · 用楅之數：若門高七尺以…
// https://zh.wikisource.org/wiki/營造法式/第六卷#:~:text=%E7%94%A8%E6%A5%85%E4%B9%8B%E6%95%B8%EF%BC%9A%E8%8B%A5%E9%96%80%E9%AB%98%E4%B8%83%E5%B0%BA%E4%BB%A5
// 四庫全書本 · 卷六 — Parallel wording · 用楅之數若門髙七尺以下…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷06#:~:text=%E7%94%A8%E6%A5%85%E4%B9%8B%E6%95%B8%E8%8B%A5%E9%96%80%E9%AB%99%E4%B8%83%E5%B0%BA%E4%BB%A5%E4%B8%8B
// 功限 · Volume 20 — Paired-door components and height bands.
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷20#:~:text=%E9%9B%99%E6%89%87%E7%89%88%E9%96%80%E4%B8%80%E9%96%93%E5%85%A9%E6%89%87
// CADAL 06051724 · Scan p. 70 — Inside of a paired plank door, with horizontal battens. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=70
