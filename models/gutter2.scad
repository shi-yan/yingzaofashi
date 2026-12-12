// 底版 · Gutter bottom
// 營造法式 卷六 · 水槽
// mouth = 14 cun. Span assumed at ten chi. Plain stock without carved details or joints.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  mouth=14; // cun
  k=mouth/10; // count of chi
  cube([100, 6*k, 1.2]);
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷六 · 水槽 — Wikisource transcription · 底版：長厚同上。（每口…
// https://zh.wikisource.org/wiki/營造法式/第六卷#:~:text=%E5%BA%95%E7%89%88%EF%BC%9A%E9%95%B7%E5%8E%9A%E5%90%8C%E4%B8%8A%E3%80%82%EF%BC%88%E6%AF%8F%E5%8F%A3
// 四庫全書本 · 卷六 — Parallel wording · 底版長厚同上〈每口廣一…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷06#:~:text=%E5%BA%95%E7%89%88%E9%95%B7%E5%8E%9A%E5%90%8C%E4%B8%8A%E3%80%88%E6%AF%8F%E5%8F%A3%E5%BB%A3%E4%B8%80
// 功限 · Volume 20 — 10 × 14 cun gutter opening and ten-chi length.
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷20#:~:text=%E6%B0%B4%E6%A7%BD%E9%AB%99%E4%B8%80%E5%B0%BA
