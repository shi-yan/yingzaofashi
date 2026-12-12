// 屋內額 • Interior lintel
// 營造法式 卷五 · 闌額 | Section
// Section in modular fen. Where a range is given, one example is shown. Span and end joints depend on the building. Uncut stock only.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  length = 180;
  width = 6;
  height = 18;
  cube([length,width,height]);
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷五 · 闌額 — Wikisource transcription · 凡屋內額廣一材三分至一…
// https://zh.wikisource.org/wiki/營造法式/第五卷#:~:text=%E5%87%A1%E5%B1%8B%E5%85%A7%E9%A1%8D%E5%BB%A3%E4%B8%80%E6%9D%90%E4%B8%89%E5%88%86%E8%87%B3%E4%B8%80
// 四庫全書本 · 卷五 — Parallel wording · 凡屋内額廣一材三分至一…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷05#:~:text=%E5%87%A1%E5%B1%8B%E5%86%85%E9%A1%8D%E5%BB%A3%E4%B8%80%E6%9D%90%E4%B8%89%E5%88%86%E8%87%B3%E4%B8%80
// CADAL 06051724 · Scan p. 29 — Beam and lintel joints. Tenon details are simplified. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=29
