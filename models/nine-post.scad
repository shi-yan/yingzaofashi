// 九脊小帳角柱 · Small shrine post
// 營造法式 卷十 · 九脊小帳
// base height = 25 cun.  Plain stock without carved details or joints.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  base_height=25; // cun
  k=base_height/10; // count of chi
  cube([1.2*k, 1.2*k, 6.2*k]);
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷十 · 九脊小帳 — Wikisource transcription · 角柱：長六寸二分，方一寸二分…
// https://zh.wikisource.org/wiki/營造法式/第十卷#:~:text=%E8%A7%92%E6%9F%B1%EF%BC%9A%E9%95%B7%E5%85%AD%E5%AF%B8%E4%BA%8C%E5%88%86%EF%BC%8C%E6%96%B9%E4%B8%80%E5%AF%B8%E4%BA%8C%E5%88%86
// 四庫全書本 · 卷十 — Parallel wording · 角柱長六寸二分方一寸二…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷10#:~:text=%E8%A7%92%E6%9F%B1%E9%95%B7%E5%85%AD%E5%AF%B8%E4%BA%8C%E5%88%86%E6%96%B9%E4%B8%80%E5%AF%B8%E4%BA%8C
// 功限 · Volume 22 — 120-cun shrine, 80 cun wide and 40 cun deep.
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷22#:~:text=%E4%B9%9D%E8%84%8A%E5%B0%8F%E5%B8%B3%E4%B8%80%E5%9D%90
// CADAL 06051724 · Scan p. 119 — Nine-ridge shrine and its raised base. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=119
