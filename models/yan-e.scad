// 檐額 • Eaves lintel
// 營造法式 卷五 · 闌額 | Section
// Section in modular fen. Where a range is given, one example is shown. Span and end joints depend on the building. Uncut stock only.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  length = 220;
  width = 30;
  height = 45;
  cube([length,width,height]);
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷五 · 闌額 — Wikisource transcription · 凡檐額兩頭並出柱口，其…
// https://zh.wikisource.org/wiki/營造法式/第五卷#:~:text=%E5%87%A1%E6%AA%90%E9%A1%8D%E5%85%A9%E9%A0%AD%E4%B8%A6%E5%87%BA%E6%9F%B1%E5%8F%A3%EF%BC%8C%E5%85%B6
// 四庫全書本 · 卷五 — Parallel wording · 凡擔額兩頭並出柱口其廣…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷05#:~:text=%E5%87%A1%E6%93%94%E9%A1%8D%E5%85%A9%E9%A0%AD%E4%B8%A6%E5%87%BA%E6%9F%B1%E5%8F%A3%E5%85%B6%E5%BB%A3
// CADAL 06051724 · Scan p. 29 — Beam and lintel joints. Tenon details are simplified. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=29
