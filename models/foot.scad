// 柱腳方 • Post-foot timber
// 營造法式 卷四 · 平坐 | Section
// Section in modular fen. Where a range is given, one example is shown. Span and end joints depend on the building. Uncut stock only.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  length = 180;
  width = 45;
  height = 30;
  cube([length,width,height]);
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷四 · 平坐 — Wikisource transcription · 柱腳方，廣三材，厚二材…
// https://zh.wikisource.org/wiki/營造法式/第四卷#:~:text=%E6%9F%B1%E8%85%B3%E6%96%B9%EF%BC%8C%E5%BB%A3%E4%B8%89%E6%9D%90%EF%BC%8C%E5%8E%9A%E4%BA%8C%E6%9D%90
// 四庫全書本 · 卷四 — Parallel wording · 柱脚方廣三材厚二材上坐…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷04#:~:text=%E6%9F%B1%E8%84%9A%E6%96%B9%E5%BB%A3%E4%B8%89%E6%9D%90%E5%8E%9A%E4%BA%8C%E6%9D%90%E4%B8%8A%E5%9D%90
