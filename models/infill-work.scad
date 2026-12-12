// 栱眼壁版（功限） · Infill · labour schedule
// 營造法式 卷七 · 栱眼壁版
// Grade I example from volume 21. Thickness from volume 7. The work schedule does not specify the fitted outline.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  span=50;
  height=26;
  cube([span,1.2,height]);
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷七 · 栱眼壁版 — Wikisource transcription · 造栱眼壁版之製：於材下…
// https://zh.wikisource.org/wiki/營造法式/第七卷#:~:text=%E9%80%A0%E6%A0%B1%E7%9C%BC%E5%A3%81%E7%89%88%E4%B9%8B%E8%A3%BD%EF%BC%9A%E6%96%BC%E6%9D%90%E4%B8%8B
// 四庫全書本 · 卷七 — Parallel wording · 造栱眼版之制…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷07#:~:text=%E9%80%A0%E6%A0%B1%E7%9C%BC%E7%89%88%E4%B9%8B%E5%88%B6
// 功限 · Volume 21 — 50 × 26 cun in a Grade I setting. This example does not resolve the discrepancy in volume 7.
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷21#:~:text=%E6%A0%B1%E7%9C%BC%E5%A3%81%E7%89%88%E4%B8%80%E7%89%87
