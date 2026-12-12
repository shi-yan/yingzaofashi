// 三椽栿 • Three-rafter beam
// 營造法式 卷五 · 樑 | Section
// Section in modular fen. Where a range is given, one example is shown. Span and end joints depend on the building. Uncut stock only.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  length = 240;
  width = 24;
  height = 36;
  cube([length,width,height]);
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷五 · 樑 — Wikisource transcription · 三椽栿：若四鋪作、五鋪…
// https://zh.wikisource.org/wiki/營造法式/第五卷#:~:text=%E4%B8%89%E6%A4%BD%E6%A0%BF%EF%BC%9A%E8%8B%A5%E5%9B%9B%E9%8B%AA%E4%BD%9C%E3%80%81%E4%BA%94%E9%8B%AA
// 四庫全書本 · 卷五 — Parallel wording · 三椽栿若四鋪作五鋪作廣…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷05#:~:text=%E4%B8%89%E6%A4%BD%E6%A0%BF%E8%8B%A5%E5%9B%9B%E9%8B%AA%E4%BD%9C%E4%BA%94%E9%8B%AA%E4%BD%9C%E5%BB%A3
// CADAL 06051724 · Scan p. 6 — Beam silhouettes and seats in section. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=6
