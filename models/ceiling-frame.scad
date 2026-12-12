// 平棋桯 · Ceiling border
// 營造法式 卷八 · 平棋
// span = 140 cun.  Plain stock without carved details or joints.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  span=140; // cun
  k=span/10; // count of chi
  cube([span, 4, 2]);
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷八 · 平棋 — Wikisource transcription · 桯：隨背版四周之廣。其…
// https://zh.wikisource.org/wiki/營造法式/第八卷#:~:text=%E6%A1%AF%EF%BC%9A%E9%9A%A8%E8%83%8C%E7%89%88%E5%9B%9B%E5%91%A8%E4%B9%8B%E5%BB%A3%E3%80%82%E5%85%B6
// 四庫全書本 · 卷八 — Parallel wording · 桯隨背版四周之廣其廣四…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷08#:~:text=%E6%A1%AF%E9%9A%A8%E8%83%8C%E7%89%88%E5%9B%9B%E5%91%A8%E4%B9%8B%E5%BB%A3%E5%85%B6%E5%BB%A3%E5%9B%9B
// 功限 · Volume 21 — Labor is reckoned per area of ornament including backing, frame and trim.
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷21#:~:text=%E6%AE%BF%E5%86%85%E5%B9%B3%E6%A3%8A%E4%B8%80%E6%AE%B5
// CADAL 06051724 · Scan p. 104 — Ornament and panel arrangement at a ceiling corner. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=104
