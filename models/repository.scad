// 外槽帳身柱 · Outer repository post
// 營造法式 卷十一 · 轉輪經藏
// body height = 120 cun.  Plain stock without carved details or joints.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  body_height=120; // cun
  k=body_height/10; // count of chi
  cube([.46*k, .4*k, body_height]);
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷十一 · 轉輪經藏 — Wikisource transcription · 帳身外槽柱：長視高，廣…
// https://zh.wikisource.org/wiki/營造法式/第十一卷#:~:text=%E5%B8%B3%E8%BA%AB%E5%A4%96%E6%A7%BD%E6%9F%B1%EF%BC%9A%E9%95%B7%E8%A6%96%E9%AB%98%EF%BC%8C%E5%BB%A3
// 四庫全書本 · 卷十一 — Parallel wording · 帳身外槽柱長視髙廣四分…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷11#:~:text=%E5%B8%B3%E8%BA%AB%E5%A4%96%E6%A7%BD%E6%9F%B1%E9%95%B7%E8%A6%96%E9%AB%99%E5%BB%A3%E5%9B%9B%E5%88%86
// CADAL 06051724 · Scan p. 120 — Octagonal rotating repository. Interior mechanism excluded. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=120
