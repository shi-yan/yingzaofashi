// 平棊方 • Ceiling tie
// 營造法式 卷五 · 樑 | Section
// Section in modular fen. Where a range is given, one example is shown. Span and end joints depend on the building. Uncut stock only.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  length = 180;
  width = 10;
  height = 15;
  cube([length,width,height]);
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷五 · 樑 — Wikisource transcription · 凡平棊方在樑背上，其廣…
// https://zh.wikisource.org/wiki/營造法式/第五卷#:~:text=%E5%87%A1%E5%B9%B3%E6%A3%8A%E6%96%B9%E5%9C%A8%E6%A8%91%E8%83%8C%E4%B8%8A%EF%BC%8C%E5%85%B6%E5%BB%A3
// 四庫全書本 · 卷五 — Parallel wording · 凡平棊方在梁背上其廣厚…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷05#:~:text=%E5%87%A1%E5%B9%B3%E6%A3%8A%E6%96%B9%E5%9C%A8%E6%A2%81%E8%83%8C%E4%B8%8A%E5%85%B6%E5%BB%A3%E5%8E%9A
// CADAL 06051724 · Scan p. 6 — Beam silhouettes and seats in section. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=6
