// 方井材 · Square-stage module
// 營造法式 卷八 · 鬥八藻井
// length = 10 cun. Illustrative length. Plain stock without carved details or joints.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  length=10; // cun
  k=length/10; // count of chi
  cube([length, 1.2, 1.8]);
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷八 · 鬥八藻井 — Wikisource transcription · 材廣一寸八分，厚一寸二…
// https://zh.wikisource.org/wiki/營造法式/第八卷#:~:text=%E6%9D%90%E5%BB%A3%E4%B8%80%E5%AF%B8%E5%85%AB%E5%88%86%EF%BC%8C%E5%8E%9A%E4%B8%80%E5%AF%B8%E4%BA%8C
// 四庫全書本 · 卷八 — Parallel wording · 材廣一寸八分厚一寸二分…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷08#:~:text=%E6%9D%90%E5%BB%A3%E4%B8%80%E5%AF%B8%E5%85%AB%E5%88%86%E5%8E%9A%E4%B8%80%E5%AF%B8%E4%BA%8C%E5%88%86
// 功限 · Volume 21 — 80, 64 and 42 cun are inside dimensions. The tiers rise 16, 22 and 15 cun.
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷21#:~:text=%E4%B8%8B%E9%AC%AD%E5%9B%9B%E6%96%B9%E4%BA%95%E5%86%85%E6%96%B9%E5%85%AB%E5%B0%BA
