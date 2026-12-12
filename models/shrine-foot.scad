// 佛道帳黽腳 · Shrine foot blank
// 營造法式 卷九 · 佛道帳
// base height = 45 cun.  Plain stock without carved details or joints.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  base_height=45; // cun
  k=base_height/10; // count of chi
  cube([2*k, .7*k, .5*k]);
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷九 · 佛道帳 — Wikisource transcription · 黽腳：每坐高一尺，則長…
// https://zh.wikisource.org/wiki/營造法式/第九卷#:~:text=%E9%BB%BD%E8%85%B3%EF%BC%9A%E6%AF%8F%E5%9D%90%E9%AB%98%E4%B8%80%E5%B0%BA%EF%BC%8C%E5%89%87%E9%95%B7
// 四庫全書本 · 卷九 — Parallel wording · 龜脚每坐髙一尺則長二寸…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷09#:~:text=%E9%BE%9C%E8%84%9A%E6%AF%8F%E5%9D%90%E9%AB%99%E4%B8%80%E5%B0%BA%E5%89%87%E9%95%B7%E4%BA%8C%E5%AF%B8
// 功限 · Volume 22 — The 45-cun base governs these members.
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷22#:~:text=%E4%BD%9B%E9%81%93%E5%B8%B3%E4%B8%80%E5%9D%90
// CADAL 06051724 · Scan p. 116 — Shrine base context, without a dimensioned detail of this piece. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=116
