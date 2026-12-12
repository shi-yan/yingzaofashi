// 副階裹栿版 · Aisle beam jacket
// 營造法式 卷七 · 裹栿版
// Volume 21 envelope treated as the beam. Thickness uses 0.25 cun per chi of depth. Switch use_span to try the literal length reading. Soffit width assumes a 30% increase. No carving.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  span=120;
  depth=20;
  beam_width=10;
  use_span=false;
  t=(use_span?span:depth)*0.025;
  soffit_width=1.3*beam_width;
  module cheek(){ cube([span,t,depth]); }
  module soffit(){ cube([span,soffit_width,t]); }
  soffit();
  for(offset=[-beam_width/2-t,beam_width/2])
   translate([0,soffit_width/2+offset,t]) cheek();
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷七 · 裹栿版 — Wikisource transcription · 造裹栿版之製…
// https://zh.wikisource.org/wiki/營造法式/第七卷#:~:text=%E9%80%A0%E8%A3%B9%E6%A0%BF%E7%89%88%E4%B9%8B%E8%A3%BD
// 四庫全書本 · 卷七 — Parallel wording · 造裹栿版之制…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷07#:~:text=%E9%80%A0%E8%A3%B9%E6%A0%BF%E7%89%88%E4%B9%8B%E5%88%B6
// 功限 · Volume 21 — Two cheeks and one bottom. Hall 165 × 25 × 14 cun, aisle 120 × 20 × 10 cun.
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷21#:~:text=%E8%A3%B9%E6%A0%BF%E7%89%88%E4%B8%80%E5%89%AF
