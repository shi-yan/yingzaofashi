// 井屋柱 · Well-house post
// 營造法式 卷六 · 井屋子
// height = 80 cun. Length includes head projections as uncut stock. Plain stock without carved details or joints.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  height=80; // cun
  k=height/10; // count of chi
  cube([.5*k, .5*k, 7.5*k]);
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷六 · 井屋子 — Wikisource transcription · 柱：每高一尺，則長七寸…
// https://zh.wikisource.org/wiki/營造法式/第六卷#:~:text=%E6%9F%B1%EF%BC%9A%E6%AF%8F%E9%AB%98%E4%B8%80%E5%B0%BA%EF%BC%8C%E5%89%87%E9%95%B7%E4%B8%83%E5%AF%B8
// 四庫全書本 · 卷六 — Parallel wording · 柱每髙一尺則長七寸五分…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷06#:~:text=%E6%9F%B1%E6%AF%8F%E9%AB%99%E4%B8%80%E5%B0%BA%E5%89%87%E9%95%B7%E4%B8%83%E5%AF%B8%E4%BA%94%E5%88%86
