// 重栱眼壁版 · Double bracket infill
// 營造法式 卷七 · 栱眼壁版
// Siku reading of 54 modular fen at Grade VI. The span is an example. Rectangular blank before fitting to the arm curves.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  span=50; // sample, after the labour schedule
  module_fen=0.4; // grade VI
  cube([span,1.2,54*module_fen]);
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷七 · 栱眼壁版 — Wikisource transcription · 重栱眼壁版：長隨補間鋪…
// https://zh.wikisource.org/wiki/營造法式/第七卷#:~:text=%E9%87%8D%E6%A0%B1%E7%9C%BC%E5%A3%81%E7%89%88%EF%BC%9A%E9%95%B7%E9%9A%A8%E8%A3%9C%E9%96%93%E9%8B%AA
// 四庫全書本 · 卷七 — Parallel wording · 重栱眼壁版長隨補間鋪作…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷07#:~:text=%E9%87%8D%E6%A0%B1%E7%9C%BC%E5%A3%81%E7%89%88%E9%95%B7%E9%9A%A8%E8%A3%9C%E9%96%93%E9%8B%AA%E4%BD%9C
// 功限 · Volume 21 — 50 × 26 cun in a Grade I setting. This example does not resolve the discrepancy in volume 7.
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷21#:~:text=%E6%A0%B1%E7%9C%BC%E5%A3%81%E7%89%88%E4%B8%80%E7%89%87
