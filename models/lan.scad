// 闌額 • Column lintel
// 營造法式 卷五 · 闌額 | Section
// Section in modular fen. Where a range is given, one example is shown. Span and end joints depend on the building. Uncut stock only.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  length = 180;
  width = 20;
  height = 30;
  cube([length,width,height]);
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷五 · 闌額 — Wikisource transcription · 造闌額之製：廣加材一倍…
// https://zh.wikisource.org/wiki/營造法式/第五卷#:~:text=%E9%80%A0%E9%97%8C%E9%A1%8D%E4%B9%8B%E8%A3%BD%EF%BC%9A%E5%BB%A3%E5%8A%A0%E6%9D%90%E4%B8%80%E5%80%8D
// 四庫全書本 · 卷五 — Parallel wording · 造䦨額之制廣加材一倍厚…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷05#:~:text=%E9%80%A0%E4%A6%A8%E9%A1%8D%E4%B9%8B%E5%88%B6%E5%BB%A3%E5%8A%A0%E6%9D%90%E4%B8%80%E5%80%8D%E5%8E%9A
// CADAL 06051724 · Scan p. 7 — Shoulder reduction at the post. The taper is approximated only in the shaped specimen. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=7
// NTUT · 20-1-1 — 造闌額之制 · Related teaching model. No mesh was copied or measured.
// https://tjhsieh.github.io/yingzaofashi/webgl1/stl_20-1-1.html
