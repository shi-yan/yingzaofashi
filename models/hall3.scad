// 廳堂樑栿（三椽） • Hall beam · three rafters
// 營造法式 卷五 · 樑 | Section
// Section in modular fen. Where a range is given, one example is shown. Span and end joints depend on the building. Uncut stock only.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  length = 240;
  width = 20;
  height = 30;
  cube([length,width,height]);
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷五 · 樑 — Wikisource transcription · 五曰廳堂樑栿：五椽、四…
// https://zh.wikisource.org/wiki/營造法式/第五卷#:~:text=%E4%BA%94%E6%9B%B0%E5%BB%B3%E5%A0%82%E6%A8%91%E6%A0%BF%EF%BC%9A%E4%BA%94%E6%A4%BD%E3%80%81%E5%9B%9B
// 四庫全書本 · 卷五 — Parallel wording · 五曰㕔堂梁栿五椽四椽廣…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷05#:~:text=%E4%BA%94%E6%9B%B0%E3%95%94%E5%A0%82%E6%A2%81%E6%A0%BF%E4%BA%94%E6%A4%BD%E5%9B%9B%E6%A4%BD%E5%BB%A3
// CADAL 06051724 · Scan p. 6 — Beam silhouettes and seats in section. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=6
