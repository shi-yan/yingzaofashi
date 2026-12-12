// 壁藏龜腳 · Wall repository foot
// 營造法式 卷十一 · 壁藏
// base height = 30 cun.  Plain stock without carved details or joints.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  base_height=30; // cun
  k=base_height/10; // count of chi
  cube([2*k, .8*k, .5*k]);
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷十一 · 壁藏 — Wikisource transcription · 龜腳：每坐高一尺，則長…
// https://zh.wikisource.org/wiki/營造法式/第十一卷#:~:text=%E9%BE%9C%E8%85%B3%EF%BC%9A%E6%AF%8F%E5%9D%90%E9%AB%98%E4%B8%80%E5%B0%BA%EF%BC%8C%E5%89%87%E9%95%B7
// 四庫全書本 · 卷十一 — Parallel wording · 龜脚每坐髙一尺則長二寸…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷11#:~:text=%E9%BE%9C%E8%84%9A%E6%AF%8F%E5%9D%90%E9%AB%99%E4%B8%80%E5%B0%BA%E5%89%87%E9%95%B7%E4%BA%8C%E5%AF%B8
