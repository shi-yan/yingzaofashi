// 雁翅版 • Wing board
// 營造法式 卷四 · 平坐 | Section
// Section in modular fen. Where a range is given, one example is shown. Span and end joints depend on the building. Uncut stock only.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  length = 180;
  width = 4;
  height = 30;
  cube([length,width,height]);
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷四 · 平坐 — Wikisource transcription · 雁翅版，廣加材一倍，厚…
// https://zh.wikisource.org/wiki/營造法式/第四卷#:~:text=%E9%9B%81%E7%BF%85%E7%89%88%EF%BC%8C%E5%BB%A3%E5%8A%A0%E6%9D%90%E4%B8%80%E5%80%8D%EF%BC%8C%E5%8E%9A
// 四庫全書本 · 卷四 — Parallel wording · 雁翅版廣加材一倍厚四分…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷04#:~:text=%E9%9B%81%E7%BF%85%E7%89%88%E5%BB%A3%E5%8A%A0%E6%9D%90%E4%B8%80%E5%80%8D%E5%8E%9A%E5%9B%9B%E5%88%86
