// 障日版額 · Sun-screen lintel
// 營造法式 卷七 · 障日版
// bay = 110 cun.  Plain stock without carved details or joints.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  bay=110; // cun
  k=bay/10; // count of chi
  cube([bay, .3*k, .6*k]);
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷七 · 障日版 — Wikisource transcription · 造障日版之製：廣一丈一…
// https://zh.wikisource.org/wiki/營造法式/第七卷#:~:text=%E9%80%A0%E9%9A%9C%E6%97%A5%E7%89%88%E4%B9%8B%E8%A3%BD%EF%BC%9A%E5%BB%A3%E4%B8%80%E4%B8%88%E4%B8%80
// 四庫全書本 · 卷七 — Parallel wording · 造障日版之制廣一丈一尺…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷07#:~:text=%E9%80%A0%E9%9A%9C%E6%97%A5%E7%89%88%E4%B9%8B%E5%88%B6%E5%BB%A3%E4%B8%80%E4%B8%88%E4%B8%80%E5%B0%BA
