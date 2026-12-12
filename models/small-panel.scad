// 小藻井枓槽版 · Caisson fascia
// 營造法式 卷八 · 小鬥八藻井
// diameter = 48 cun. Assumes a 14-cun lower stage. Plain stock without carved details or joints.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  diameter=48; // cun
  k=diameter/10; // count of chi
  cube([9*k, 0.8, 6*1.4]);
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷八 · 小鬥八藻井 — Wikisource transcription · 枓槽版：每徑一尺，則長…
// https://zh.wikisource.org/wiki/營造法式/第八卷#:~:text=%E6%9E%93%E6%A7%BD%E7%89%88%EF%BC%9A%E6%AF%8F%E5%BE%91%E4%B8%80%E5%B0%BA%EF%BC%8C%E5%89%87%E9%95%B7
// 四庫全書本 · 卷八 — Parallel wording · 枓槽版每徑一尺則長九寸…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷08#:~:text=%E6%9E%93%E6%A7%BD%E7%89%88%E6%AF%8F%E5%BE%91%E4%B8%80%E5%B0%BA%E5%89%87%E9%95%B7%E4%B9%9D%E5%AF%B8
