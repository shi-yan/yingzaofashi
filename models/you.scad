// 由額 • Secondary lintel
// 營造法式 卷五 · 闌額 | Section
// Section in modular fen. Where a range is given, one example is shown. Span and end joints depend on the building. Uncut stock only.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  length = 180;
  width = 18;
  height = 27;
  cube([length,width,height]);
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷五 · 闌額 — Wikisource transcription · 凡由額施之於闌額之下…
// https://zh.wikisource.org/wiki/營造法式/第五卷#:~:text=%E5%87%A1%E7%94%B1%E9%A1%8D%E6%96%BD%E4%B9%8B%E6%96%BC%E9%97%8C%E9%A1%8D%E4%B9%8B%E4%B8%8B
// 四庫全書本 · 卷五 — Parallel wording · 凡由額施之於䦨額之下廣…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷05#:~:text=%E5%87%A1%E7%94%B1%E9%A1%8D%E6%96%BD%E4%B9%8B%E6%96%BC%E4%A6%A8%E9%A1%8D%E4%B9%8B%E4%B8%8B%E5%BB%A3
// CADAL 06051724 · Scan p. 29 — Beam and lintel joints. Tenon details are simplified. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=29
