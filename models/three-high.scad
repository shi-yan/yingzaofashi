// 三椽栿（六鋪作） • Three-rafter beam · six ranks
// 營造法式 卷五 · 樑 | Section
// Section in modular fen. Where a range is given, one example is shown. Span and end joints depend on the building. Uncut stock only.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  length = 240;
  width = 28;
  height = 42;
  cube([length,width,height]);
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷五 · 樑 — Wikisource transcription · 六鋪作以上廣兩材兩契草…
// https://zh.wikisource.org/wiki/營造法式/第五卷#:~:text=%E5%85%AD%E9%8B%AA%E4%BD%9C%E4%BB%A5%E4%B8%8A%E5%BB%A3%E5%85%A9%E6%9D%90%E5%85%A9%E5%A5%91%E8%8D%89
// 四庫全書本 · 卷五 — Parallel wording · 六鋪作以上廣兩材兩栔草…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷05#:~:text=%E5%85%AD%E9%8B%AA%E4%BD%9C%E4%BB%A5%E4%B8%8A%E5%BB%A3%E5%85%A9%E6%9D%90%E5%85%A9%E6%A0%94%E8%8D%89
// CADAL 06051724 · Scan p. 6 — Beam silhouettes and seats in section. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=6
