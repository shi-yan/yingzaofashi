// 草栿（四椽） • Concealed beam
// 營造法式 卷五 · 樑 | Section
// Section in modular fen. Where a range is given, one example is shown. Span and end joints depend on the building. Uncut stock only.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  length = 320;
  width = 30;
  height = 45;
  cube([length,width,height]);
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷五 · 樑 — Wikisource transcription · 草栿廣三材；如六椽至八…
// https://zh.wikisource.org/wiki/營造法式/第五卷#:~:text=%E8%8D%89%E6%A0%BF%E5%BB%A3%E4%B8%89%E6%9D%90%EF%BC%9B%E5%A6%82%E5%85%AD%E6%A4%BD%E8%87%B3%E5%85%AB
// 四庫全書本 · 卷五 — Parallel wording · 草栿廣三材如六椽至八椽…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷05#:~:text=%E8%8D%89%E6%A0%BF%E5%BB%A3%E4%B8%89%E6%9D%90%E5%A6%82%E5%85%AD%E6%A4%BD%E8%87%B3%E5%85%AB%E6%A4%BD
// CADAL 06051724 · Scan p. 6 — Beam silhouettes and seats in section. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=6
