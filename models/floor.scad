// 地棚方子 · Floor joist
// 營造法式 卷六 · 地棚
// height = 12 cun. Assumed ten-chi bay depth. Plain stock without carved details or joints.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  height=12; // cun
  k=height/10; // count of chi
  cube([100, 3.4*k, 4*k]);
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷六 · 地棚 — Wikisource transcription · 方子：長隨間深，（接搭…
// https://zh.wikisource.org/wiki/營造法式/第六卷#:~:text=%E6%96%B9%E5%AD%90%EF%BC%9A%E9%95%B7%E9%9A%A8%E9%96%93%E6%B7%B1%EF%BC%8C%EF%BC%88%E6%8E%A5%E6%90%AD
// 四庫全書本 · 卷六 — Parallel wording · 方子長隨間深〈接搭用…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷06#:~:text=%E6%96%B9%E5%AD%90%E9%95%B7%E9%9A%A8%E9%96%93%E6%B7%B1%E3%80%88%E6%8E%A5%E6%90%AD%E7%94%A8
