// 九脊小帳龜腳 · Small shrine foot
// 營造法式 卷十 · 九脊小帳
// base height = 25 cun.  Plain stock without carved details or joints.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  base_height=25; // cun
  k=base_height/10; // count of chi
  cube([3*k, 1.2*k, .6*k]);
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷十 · 九脊小帳 — Wikisource transcription · 龜腳：每坐高一尺，則長三寸，廣一寸二分，厚六分…
// https://zh.wikisource.org/wiki/營造法式/第十卷#:~:text=%E9%BE%9C%E8%85%B3%EF%BC%9A%E6%AF%8F%E5%9D%90%E9%AB%98%E4%B8%80%E5%B0%BA%EF%BC%8C%E5%89%87%E9%95%B7%E4%B8%89%E5%AF%B8%EF%BC%8C%E5%BB%A3%E4%B8%80%E5%AF%B8%E4%BA%8C%E5%88%86%EF%BC%8C%E5%8E%9A%E5%85%AD%E5%88%86
// 四庫全書本 · 卷十 — Parallel wording · 龜脚每坐髙一尺則長三寸廣一寸二分厚六分…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷10#:~:text=%E9%BE%9C%E8%84%9A%E6%AF%8F%E5%9D%90%E9%AB%99%E4%B8%80%E5%B0%BA%E5%89%87%E9%95%B7%E4%B8%89%E5%AF%B8%E5%BB%A3%E4%B8%80%E5%AF%B8%E4%BA%8C%E5%88%86%E5%8E%9A%E5%85%AD%E5%88%86
// 功限 · Volume 22 — 120-cun shrine, 80 cun wide and 40 cun deep.
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷22#:~:text=%E4%B9%9D%E8%84%8A%E5%B0%8F%E5%B8%B3%E4%B8%80%E5%9D%90
// CADAL 06051724 · Scan p. 119 — Nine-ridge shrine and its raised base. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=119
