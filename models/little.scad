// 小連檐 • Small eaves fascia
// 營造法式 卷五 · 檐 | Section
// Section in modular fen. Where a range is given, one example is shown. Span and end joints depend on the building. Uncut stock only.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  length = 180;
  width = 4;
  height = 8;
  cube([length,width,height]);
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷五 · 檐 — Wikisource transcription · 小連檐廣加契二分至三分…
// https://zh.wikisource.org/wiki/營造法式/第五卷#:~:text=%E5%B0%8F%E9%80%A3%E6%AA%90%E5%BB%A3%E5%8A%A0%E5%A5%91%E4%BA%8C%E5%88%86%E8%87%B3%E4%B8%89%E5%88%86
// 四庫全書本 · 卷五 — Parallel wording · 小連檐廣加栔二分至三分…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷05#:~:text=%E5%B0%8F%E9%80%A3%E6%AA%90%E5%BB%A3%E5%8A%A0%E6%A0%94%E4%BA%8C%E5%88%86%E8%87%B3%E4%B8%89%E5%88%86
// CADAL 06051724 · Scan p. 9 — Eaves and hip junction in profile. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=9
// NTUT · 25-1 — 飛子 大連檐 小連檐  鷰頷版 · Related teaching model. No mesh was copied or measured.
// https://tjhsieh.github.io/yingzaofashi/webgl1/stl_25-1.html
