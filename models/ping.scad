// 平樑 • Upper beam
// 營造法式 卷五 · 樑 | Section
// Section in modular fen. Where a range is given, one example is shown. Span and end joints depend on the building. Uncut stock only.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  length = 160;
  width = 20;
  height = 30;
  cube([length,width,height]);
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷五 · 樑 — Wikisource transcription · 四曰平樑：若四鋪作、五…
// https://zh.wikisource.org/wiki/營造法式/第五卷#:~:text=%E5%9B%9B%E6%9B%B0%E5%B9%B3%E6%A8%91%EF%BC%9A%E8%8B%A5%E5%9B%9B%E9%8B%AA%E4%BD%9C%E3%80%81%E4%BA%94
// 四庫全書本 · 卷五 — Parallel wording · 四曰平梁若四鋪作五鋪作…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷05#:~:text=%E5%9B%9B%E6%9B%B0%E5%B9%B3%E6%A2%81%E8%8B%A5%E5%9B%9B%E9%8B%AA%E4%BD%9C%E4%BA%94%E9%8B%AA%E4%BD%9C
// CADAL 06051724 · Scan p. 6 — Beam silhouettes and seats in section. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=6
// NTUT · 19-0 — 平梁 劄牽 乳栿 四椽栿 六椽栿 · Related teaching model. No mesh was copied or measured.
// https://tjhsieh.github.io/yingzaofashi/webgl1/stl_19-0.html
