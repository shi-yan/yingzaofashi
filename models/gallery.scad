// 廊屋心柱 · Gallery screen post
// 營造法式 卷七 · 廊屋照壁版
// bay = 100 cun. Two-chi post height. Plain stock without carved details or joints.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  bay=100; // cun
  k=bay/10; // count of chi
  cube([.4*k, .3*k, 20]);
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷七 · 廊屋照壁版 — Wikisource transcription · 心柱槫柱：長視高。其廣…
// https://zh.wikisource.org/wiki/營造法式/第七卷#:~:text=%E5%BF%83%E6%9F%B1%E6%A7%AB%E6%9F%B1%EF%BC%9A%E9%95%B7%E8%A6%96%E9%AB%98%E3%80%82%E5%85%B6%E5%BB%A3
// 四庫全書本 · 卷七 — Parallel wording · 心柱搏柱長視髙其廣四分厚三分…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷07#:~:text=%E5%BF%83%E6%9F%B1%E6%90%8F%E6%9F%B1%E9%95%B7%E8%A6%96%E9%AB%99%E5%85%B6%E5%BB%A3%E5%9B%9B%E5%88%86%E5%8E%9A%E4%B8%89%E5%88%86
