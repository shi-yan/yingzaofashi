// 四直方格眼門 · Square-lattice leaf
// 營造法式 卷七 · 格子門
// Single waist rail, 7 × 18 openings. Grid count is illustrative. Secondary frames, molding and corner tenons omitted.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  height=100;
  k=height/10;
  rail=.3*k;
  depth=.25*k;
  strip=.1*k;
  opening=(height-3*rail)*2/3;
  rows=18;
  cols=7;
  cell=(opening+strip)/rows-strip;
  assert(cell>=2 && cell<=3);
  clear=cols*(cell+strip)-strip;
  width=clear+2*rail;
  lower=opening/2;
  for(x=[0,width-rail]) translate([x,0,0]) cube([rail,depth,height]);
  for(z=[0,rail+lower,height-rail]) translate([rail,0,z]) cube([clear,depth,rail]);
  translate([rail,(depth-.6)/2,rail]) cube([clear,.6,lower]);
  translate([rail,(depth-.08*k)/2,2*rail+lower]){
   for(i=[1:cols-1]) translate([i*(cell+strip)-strip,0,0]) cube([strip,.08*k,opening]);
   for(i=[1:rows-1]) translate([0,0,i*(cell+strip)-strip]) cube([clear,.08*k,strip]);
  }
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷七 · 格子門 — Wikisource transcription · 四直方格眼：其製度有七…
// https://zh.wikisource.org/wiki/營造法式/第七卷#:~:text=%E5%9B%9B%E7%9B%B4%E6%96%B9%E6%A0%BC%E7%9C%BC%EF%BC%9A%E5%85%B6%E8%A3%BD%E5%BA%A6%E6%9C%89%E4%B8%83
// 四庫全書本 · 卷七 — Parallel wording · 四直方格眼其制度有七等…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷07#:~:text=%E5%9B%9B%E7%9B%B4%E6%96%B9%E6%A0%BC%E7%9C%BC%E5%85%B6%E5%88%B6%E5%BA%A6%E6%9C%89%E4%B8%83%E7%AD%89
// 功限 · Volume 21 — Four leaves in a 110-cun bay with a 100-cun height. This is the double-waist example.
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷21#:~:text=%E5%9B%9B%E7%9B%B4%E6%96%B9%E6%A0%BC%E7%9C%BC%E6%A0%BC%E5%AD%90%E9%96%80%E4%B8%80%E9%96%93%E5%9B%9B%E6%89%87
// CADAL 06051724 · Scan p. 83 — Related square lattice with double waist. This sample instead uses the single rail permitted in the text. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=83
