// 托腳 • Purlin strut
// 營造法式 卷五 · 侏儒柱 | Section
// Section in modular fen. Where a range is given, one example is shown. Span and end joints depend on the building. Uncut stock only.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  length = 96;
  width = 5;
  height = 15;
  cube([length,width,height]);
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷五 · 侏儒柱 — Wikisource transcription · 斜安托腳，其廣隨材，厚…
// https://zh.wikisource.org/wiki/營造法式/第五卷#:~:text=%E6%96%9C%E5%AE%89%E6%89%98%E8%85%B3%EF%BC%8C%E5%85%B6%E5%BB%A3%E9%9A%A8%E6%9D%90%EF%BC%8C%E5%8E%9A
// 四庫全書本 · 卷五 — Parallel wording · 斜安托脚其廣隨材厚三分…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷05#:~:text=%E6%96%9C%E5%AE%89%E6%89%98%E8%84%9A%E5%85%B6%E5%BB%A3%E9%9A%A8%E6%9D%90%E5%8E%9A%E4%B8%89%E5%88%86
// CADAL 06051724 · Scan p. 10 — Braces and short posts beneath the ridge. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=10
// NTUT · 24-3 — 造蜀柱叉手托腳之制 · Related teaching model. No mesh was copied or measured.
// https://tjhsieh.github.io/yingzaofashi/webgl1/stl_24-3.html
