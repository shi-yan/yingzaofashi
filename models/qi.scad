// 契 • Spacer module
// 營造法式 卷四 · 材 | Section
// A 6 × 4 fen spacer. The sample length is arbitrary.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  length = 60;
  width = 4;
  height = 6;
  cube([length,width,height]);
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷四 · 材 — Wikisource transcription · 契廣六分，厚四分。材上…
// https://zh.wikisource.org/wiki/營造法式/第四卷#:~:text=%E5%A5%91%E5%BB%A3%E5%85%AD%E5%88%86%EF%BC%8C%E5%8E%9A%E5%9B%9B%E5%88%86%E3%80%82%E6%9D%90%E4%B8%8A
// 四庫全書本 · 卷四 — Parallel wording · 栔廣六分厚四分材上加栔…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷04#:~:text=%E6%A0%94%E5%BB%A3%E5%85%AD%E5%88%86%E5%8E%9A%E5%9B%9B%E5%88%86%E6%9D%90%E4%B8%8A%E5%8A%A0%E6%A0%94
