// 小藻井材 · Small caisson module
// 營造法式 卷八 · 小鬥八藻井
// length = 10 cun. Illustrative length. Plain stock without carved details or joints.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  length=10; // cun
  k=length/10; // count of chi
  cube([length, 0.4, 0.6]);
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷八 · 小鬥八藻井 — Wikisource transcription · 材廣六分，厚四分。其枓…
// https://zh.wikisource.org/wiki/營造法式/第八卷#:~:text=%E6%9D%90%E5%BB%A3%E5%85%AD%E5%88%86%EF%BC%8C%E5%8E%9A%E5%9B%9B%E5%88%86%E3%80%82%E5%85%B6%E6%9E%93
// 四庫全書本 · 卷八 — Parallel wording · 材廣六分厚四分其枓栱等…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷08#:~:text=%E6%9D%90%E5%BB%A3%E5%85%AD%E5%88%86%E5%8E%9A%E5%9B%9B%E5%88%86%E5%85%B6%E6%9E%93%E6%A0%B1%E7%AD%89
