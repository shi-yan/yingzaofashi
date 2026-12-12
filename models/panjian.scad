// 襻間 • Longitudinal tie
// 營造法式 卷五 · 侏儒柱 | Section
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
// 卷五 · 侏儒柱 — Wikisource transcription · 襻間廣厚並如材，長隨間…
// https://zh.wikisource.org/wiki/營造法式/第五卷#:~:text=%E8%A5%BB%E9%96%93%E5%BB%A3%E5%8E%9A%E4%B8%A6%E5%A6%82%E6%9D%90%EF%BC%8C%E9%95%B7%E9%9A%A8%E9%96%93
// 四庫全書本 · 卷五 — Parallel wording · 襻間廣厚並如材長隨間廣…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷05#:~:text=%E8%A5%BB%E9%96%93%E5%BB%A3%E5%8E%9A%E4%B8%A6%E5%A6%82%E6%9D%90%E9%95%B7%E9%9A%A8%E9%96%93%E5%BB%A3
// CADAL 06051724 · Scan p. 10 — Braces and short posts beneath the ridge. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=10
