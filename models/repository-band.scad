// 帳帶 · Repository band
// 營造法式 卷十一 · 轉輪經藏
// body height = 120 cun.  Plain stock without carved details or joints.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  body_height=120; // cun
  k=body_height/10; // count of chi
  cube([2.5*k, .26*k, .26*k]);
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷十一 · 轉輪經藏 — Wikisource transcription · 帳帶：長二寸五分，方二…
// https://zh.wikisource.org/wiki/營造法式/第十一卷#:~:text=%E5%B8%B3%E5%B8%B6%EF%BC%9A%E9%95%B7%E4%BA%8C%E5%AF%B8%E4%BA%94%E5%88%86%EF%BC%8C%E6%96%B9%E4%BA%8C
// 四庫全書本 · 卷十一 — Parallel wording · 帳帶長二寸五分方二分六…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷11#:~:text=%E5%B8%B3%E5%B8%B6%E9%95%B7%E4%BA%8C%E5%AF%B8%E4%BA%94%E5%88%86%E6%96%B9%E4%BA%8C%E5%88%86%E5%85%AD
// CADAL 06051724 · Scan p. 120 — Octagonal rotating repository. Interior mechanism excluded. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=120
