// 引簷桯 · Awning frame member
// 營造法式 卷六 · 版引簷
// bay = 100 cun.  Plain stock without carved details or joints.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  bay=100; // cun
  k=bay/10; // count of chi
  cube([bay, .2*k, .3*k]);
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷六 · 版引簷 — Wikisource transcription · 桯：長隨間廣，每間廣一…
// https://zh.wikisource.org/wiki/營造法式/第六卷#:~:text=%E6%A1%AF%EF%BC%9A%E9%95%B7%E9%9A%A8%E9%96%93%E5%BB%A3%EF%BC%8C%E6%AF%8F%E9%96%93%E5%BB%A3%E4%B8%80
// 四庫全書本 · 卷六 — Parallel wording · 桯長隨間廣每間廣一尺則…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷06#:~:text=%E6%A1%AF%E9%95%B7%E9%9A%A8%E9%96%93%E5%BB%A3%E6%AF%8F%E9%96%93%E5%BB%A3%E4%B8%80%E5%B0%BA%E5%89%87
