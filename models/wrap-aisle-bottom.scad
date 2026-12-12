// 副階底版 · Aisle soffit board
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
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷七 · 裹栿版 — Wikisource transcription · 底版：長厚同上。其廣隨…
// https://zh.wikisource.org/wiki/營造法式/第七卷#:~:text=%E5%BA%95%E7%89%88%EF%BC%9A%E9%95%B7%E5%8E%9A%E5%90%8C%E4%B8%8A%E3%80%82%E5%85%B6%E5%BB%A3%E9%9A%A8
// 四庫全書本 · 卷七 — Parallel wording · 底版長厚同上其廣隨梁…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷07#:~:text=%E5%BA%95%E7%89%88%E9%95%B7%E5%8E%9A%E5%90%8C%E4%B8%8A%E5%85%B6%E5%BB%A3%E9%9A%A8%E6%A2%81
// 功限 · Volume 21 — Two cheeks and one bottom. Hall 165 × 25 × 14 cun, aisle 120 × 20 × 10 cun.
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷21#:~:text=%E8%A3%B9%E6%A0%BF%E7%89%88%E4%B8%80%E5%89%AF
