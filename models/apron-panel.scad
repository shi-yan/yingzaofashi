// 填心 · Infill panel
// 營造法式 卷十 · 牙腳帳
// base height = 25 cun.  Plain stock without carved details or joints.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  base_height=25; // cun
  k=base_height/10; // count of chi
  cube([3.6*k, .4*k, 2.8*k]);
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷十 · 牙腳帳 — Wikisource transcription · 填心：長三寸六分，廣二寸八分…
// https://zh.wikisource.org/wiki/營造法式/第十卷#:~:text=%E5%A1%AB%E5%BF%83%EF%BC%9A%E9%95%B7%E4%B8%89%E5%AF%B8%E5%85%AD%E5%88%86%EF%BC%8C%E5%BB%A3%E4%BA%8C%E5%AF%B8%E5%85%AB%E5%88%86
// 四庫全書本 · 卷十 — Parallel wording · 填心長三寸六分廣二寸八…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷10#:~:text=%E5%A1%AB%E5%BF%83%E9%95%B7%E4%B8%89%E5%AF%B8%E5%85%AD%E5%88%86%E5%BB%A3%E4%BA%8C%E5%AF%B8%E5%85%AB
// 功限 · Volume 22 — 150-cun shrine, 300 cun wide and 80 cun deep.
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷22#:~:text=%E7%89%99%E8%84%9A%E5%B8%B3%E4%B8%80%E5%9D%90
