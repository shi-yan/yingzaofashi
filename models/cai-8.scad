// 材 · 第八等 • Timber module · Grade 8
// 營造法式 卷四 · 材 | Section
// The standard section is 15 × 10 modular fen. One fen here equals 0.3 cun. The 60-fen sample length is illustrative.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.3 * cun;
module part() {
  length = 60;
  width = 10;
  height = 15;
  cube([length,width,height]);
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷四 · 材 — Wikisource transcription · 第八等：廣四寸五分，厚…
// https://zh.wikisource.org/wiki/營造法式/第四卷#:~:text=%E7%AC%AC%E5%85%AB%E7%AD%89%EF%BC%9A%E5%BB%A3%E5%9B%9B%E5%AF%B8%E4%BA%94%E5%88%86%EF%BC%8C%E5%8E%9A
// 四庫全書本 · 卷四 — Parallel wording · 第八等廣四寸五分厚三寸…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷04#:~:text=%E7%AC%AC%E5%85%AB%E7%AD%89%E5%BB%A3%E5%9B%9B%E5%AF%B8%E4%BA%94%E5%88%86%E5%8E%9A%E4%B8%89%E5%AF%B8
// NTUT · 01-1 — 材 · Related teaching model. No mesh was copied or measured.
// https://tjhsieh.github.io/yingzaofashi/webgl1/stl_01-1.html
