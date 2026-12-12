// 廂壁版 · Gutter side board
// 營造法式 卷六 · 水槽
// height = 10 cun. Span assumed at ten chi. Plain stock without carved details or joints.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  height=10; // cun
  k=height/10; // count of chi
  cube([100, 1.2*k, 10.6*k]);
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷六 · 水槽 — Wikisource transcription · 廂壁版：長隨間廣。其廣…
// https://zh.wikisource.org/wiki/營造法式/第六卷#:~:text=%E5%BB%82%E5%A3%81%E7%89%88%EF%BC%9A%E9%95%B7%E9%9A%A8%E9%96%93%E5%BB%A3%E3%80%82%E5%85%B6%E5%BB%A3
// 四庫全書本 · 卷六 — Parallel wording · 廂壁版長隨間廣其廣視髙…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷06#:~:text=%E5%BB%82%E5%A3%81%E7%89%88%E9%95%B7%E9%9A%A8%E9%96%93%E5%BB%A3%E5%85%B6%E5%BB%A3%E8%A6%96%E9%AB%99
// 功限 · Volume 20 — 10 × 14 cun gutter opening and ten-chi length.
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷20#:~:text=%E6%B0%B4%E6%A7%BD%E9%AB%99%E4%B8%80%E5%B0%BA
