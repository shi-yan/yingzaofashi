// 綽幕方 • Lower fascia tie
// 營造法式 卷五 · 闌額 | Section
// Section in modular fen. Where a range is given, one example is shown. Span and end joints depend on the building. Uncut stock only.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  length = 90;
  width = 20;
  height = 30;
  cube([length,width,height]);
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷五 · 闌額 — Wikisource transcription · 綽幕方廣減簷額三分之一…
// https://zh.wikisource.org/wiki/營造法式/第五卷#:~:text=%E7%B6%BD%E5%B9%95%E6%96%B9%E5%BB%A3%E6%B8%9B%E7%B0%B7%E9%A1%8D%E4%B8%89%E5%88%86%E4%B9%8B%E4%B8%80
// 四庫全書本 · 卷五 — Parallel wording · 綽幕方廣減擔額三分之一…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷05#:~:text=%E7%B6%BD%E5%B9%95%E6%96%B9%E5%BB%A3%E6%B8%9B%E6%93%94%E9%A1%8D%E4%B8%89%E5%88%86%E4%B9%8B%E4%B8%80
// CADAL 06051724 · Scan p. 29 — Beam and lintel joints. Tenon details are simplified. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=29
