// 永定柱 • Grounded platform post
// 營造法式 卷四 · 平坐 | Section
// Diameter in modular fen. Length is illustrative. No end cuts or installation tilt.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  diameter = 36;
  length = 180;
  cylinder(d=diameter,h=length,$fn=64);
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷四 · 平坐 — Wikisource transcription · 永定柱，柱上安搭頭木…
// https://zh.wikisource.org/wiki/營造法式/第四卷#:~:text=%E6%B0%B8%E5%AE%9A%E6%9F%B1%EF%BC%8C%E6%9F%B1%E4%B8%8A%E5%AE%89%E6%90%AD%E9%A0%AD%E6%9C%A8
// 四庫全書本 · 卷四 — Parallel wording · 永定柱柱上安搭頭木木上…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷04#:~:text=%E6%B0%B8%E5%AE%9A%E6%9F%B1%E6%9F%B1%E4%B8%8A%E5%AE%89%E6%90%AD%E9%A0%AD%E6%9C%A8%E6%9C%A8%E4%B8%8A
