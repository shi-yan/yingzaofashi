// 橑檐方 • Eaves purlin timber
// 營造法式 卷五 · 棟 | Section
// Section in modular fen. Where a range is given, one example is shown. Span and end joints depend on the building. Uncut stock only.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  length = 180;
  width = 10;
  height = 30;
  cube([length,width,height]);
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷五 · 棟 — Wikisource transcription · 凡橑檐方，（更不用橑風…
// https://zh.wikisource.org/wiki/營造法式/第五卷#:~:text=%E5%87%A1%E6%A9%91%E6%AA%90%E6%96%B9%EF%BC%8C%EF%BC%88%E6%9B%B4%E4%B8%8D%E7%94%A8%E6%A9%91%E9%A2%A8
// 四庫全書本 · 卷五 — Parallel wording · 凡撩檐方〈更不用撩風槫…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷05#:~:text=%E5%87%A1%E6%92%A9%E6%AA%90%E6%96%B9%E3%80%88%E6%9B%B4%E4%B8%8D%E7%94%A8%E6%92%A9%E9%A2%A8%E6%A7%AB
// CADAL 06051724 · Scan p. 30 — Purlin joints. Most specimens here show uncut sections. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=30
