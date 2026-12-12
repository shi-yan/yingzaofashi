// 副階廂壁版 · Aisle side board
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
  cheek();
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷七 · 裹栿版 — Wikisource transcription · 側廂壁版：長廣皆隨梁栿…
// https://zh.wikisource.org/wiki/營造法式/第七卷#:~:text=%E5%81%B4%E5%BB%82%E5%A3%81%E7%89%88%EF%BC%9A%E9%95%B7%E5%BB%A3%E7%9A%86%E9%9A%A8%E6%A2%81%E6%A0%BF
// 四庫全書本 · 卷七 — Parallel wording · 側廂壁版長廣皆隨梁栿每…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷07#:~:text=%E5%81%B4%E5%BB%82%E5%A3%81%E7%89%88%E9%95%B7%E5%BB%A3%E7%9A%86%E9%9A%A8%E6%A2%81%E6%A0%BF%E6%AF%8F
// 功限 · Volume 21 — Two cheeks and one bottom. Hall 165 × 25 × 14 cun, aisle 120 × 20 × 10 cun.
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷21#:~:text=%E8%A3%B9%E6%A0%BF%E7%89%88%E4%B8%80%E5%89%AF
