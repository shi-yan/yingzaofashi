// 襯方頭 • Backing timber
// 營造法式 卷五 · 樑 | Section
// Section in modular fen. Where a range is given, one example is shown. Span and end joints depend on the building. Uncut stock only.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  length = 80;
  width = 10;
  height = 15;
  cube([length,width,height]);
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷五 · 樑 — Wikisource transcription · 凡襯方頭施之於樑背耍頭…
// https://zh.wikisource.org/wiki/營造法式/第五卷#:~:text=%E5%87%A1%E8%A5%AF%E6%96%B9%E9%A0%AD%E6%96%BD%E4%B9%8B%E6%96%BC%E6%A8%91%E8%83%8C%E8%80%8D%E9%A0%AD
// 四庫全書本 · 卷五 — Parallel wording · 凡襯方頭施之於梁背耍頭…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷05#:~:text=%E5%87%A1%E8%A5%AF%E6%96%B9%E9%A0%AD%E6%96%BD%E4%B9%8B%E6%96%BC%E6%A2%81%E8%83%8C%E8%80%8D%E9%A0%AD
// CADAL 06051724 · Scan p. 6 — Beam silhouettes and seats in section. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=6
