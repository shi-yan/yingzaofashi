// 劄牽（不出跳） • Short tie · flush
// 營造法式 卷五 · 樑 | Section
// Section in modular fen. Where a range is given, one example is shown. Span and end joints depend on the building. Uncut stock only.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  length = 100;
  width = 14;
  height = 21;
  cube([length,width,height]);
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷五 · 樑 — Wikisource transcription · 如不出跳，並不過一材一…
// https://zh.wikisource.org/wiki/營造法式/第五卷#:~:text=%E5%A6%82%E4%B8%8D%E5%87%BA%E8%B7%B3%EF%BC%8C%E4%B8%A6%E4%B8%8D%E9%81%8E%E4%B8%80%E6%9D%90%E4%B8%80
// 四庫全書本 · 卷五 — Parallel wording · 如不出跳並不過一材一栔…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷05#:~:text=%E5%A6%82%E4%B8%8D%E5%87%BA%E8%B7%B3%E4%B8%A6%E4%B8%8D%E9%81%8E%E4%B8%80%E6%9D%90%E4%B8%80%E6%A0%94
// CADAL 06051724 · Scan p. 6 — Beam silhouettes and seats in section. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=6
