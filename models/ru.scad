// 乳栿 • Two-rafter beam
// 營造法式 卷五 · 樑 | Section
// Section in modular fen. Where a range is given, one example is shown. Span and end joints depend on the building. Uncut stock only.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  length = 160;
  width = 24;
  height = 36;
  cube([length,width,height]);
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷五 · 樑 — Wikisource transcription · 二曰乳栿：（若封大樑用…
// https://zh.wikisource.org/wiki/營造法式/第五卷#:~:text=%E4%BA%8C%E6%9B%B0%E4%B9%B3%E6%A0%BF%EF%BC%9A%EF%BC%88%E8%8B%A5%E5%B0%81%E5%A4%A7%E6%A8%91%E7%94%A8
// 四庫全書本 · 卷五 — Parallel wording · 二曰乳栿〈若對大梁用者…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷05#:~:text=%E4%BA%8C%E6%9B%B0%E4%B9%B3%E6%A0%BF%E3%80%88%E8%8B%A5%E5%B0%8D%E5%A4%A7%E6%A2%81%E7%94%A8%E8%80%85
// CADAL 06051724 · Scan p. 6 — Beam silhouettes and seats in section. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=6
// NTUT · 19-0 — 平梁 劄牽 乳栿 四椽栿 六椽栿 · Related teaching model. No mesh was copied or measured.
// https://tjhsieh.github.io/yingzaofashi/webgl1/stl_19-0.html
