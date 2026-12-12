// 地栿 • Ground sill
// 營造法式 卷五 · 闌額 | Section
// Section in modular fen. Where a range is given, one example is shown. Span and end joints depend on the building. Uncut stock only.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  length = 210;
  width = 12;
  height = 18;
  cube([length,width,height]);
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷五 · 闌額 — Wikisource transcription · 凡地栿廣加材二分至三分…
// https://zh.wikisource.org/wiki/營造法式/第五卷#:~:text=%E5%87%A1%E5%9C%B0%E6%A0%BF%E5%BB%A3%E5%8A%A0%E6%9D%90%E4%BA%8C%E5%88%86%E8%87%B3%E4%B8%89%E5%88%86
// 四庫全書本 · 卷五 — Parallel wording · 凡地栿廣加材二分至三分…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷05#:~:text=%E5%87%A1%E5%9C%B0%E6%A0%BF%E5%BB%A3%E5%8A%A0%E6%9D%90%E4%BA%8C%E5%88%86%E8%87%B3%E4%B8%89%E5%88%86
// CADAL 06051724 · Scan p. 29 — Beam and lintel joints. Tenon details are simplified. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=29
