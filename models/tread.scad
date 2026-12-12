// 踏版 · Stair tread
// 營造法式 卷七 · 胡梯
// height = 100 cun. Length assumes a 30-cun outer width. Plain stock without carved details or joints.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  height=100; // cun
  k=height/10; // count of chi
  cube([30-2*.21*k, 0.74*k, .1*k]);
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷七 · 胡梯 — Wikisource transcription · 促踏版：長同上，廣七分…
// https://zh.wikisource.org/wiki/營造法式/第七卷#:~:text=%E4%BF%83%E8%B8%8F%E7%89%88%EF%BC%9A%E9%95%B7%E5%90%8C%E4%B8%8A%EF%BC%8C%E5%BB%A3%E4%B8%83%E5%88%86
// 四庫全書本 · 卷七 — Parallel wording · 促踏版長同上廣七分四釐…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷07#:~:text=%E4%BF%83%E8%B8%8F%E7%89%88%E9%95%B7%E5%90%8C%E4%B8%8A%E5%BB%A3%E4%B8%83%E5%88%86%E5%9B%9B%E9%87%90
// 功限 · Volume 21 — Twelve steps, 100 cun rise and run, 30 cun width.
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷21#:~:text=%E8%83%A1%E6%A2%AF%E4%B8%80%E5%9D%90
