// 材 · 第六等 • Timber module · Grade 6
// 營造法式 卷四 · 材 | Section
// The standard section is 15 × 10 modular fen. One fen here equals 0.4 cun. The 60-fen sample length is illustrative.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  length = 60;
  width = 10;
  height = 15;
  cube([length,width,height]);
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷四 · 材 — Wikisource transcription · 第六等：廣六寸，厚四寸…
// https://zh.wikisource.org/wiki/營造法式/第四卷#:~:text=%E7%AC%AC%E5%85%AD%E7%AD%89%EF%BC%9A%E5%BB%A3%E5%85%AD%E5%AF%B8%EF%BC%8C%E5%8E%9A%E5%9B%9B%E5%AF%B8
// 四庫全書本 · 卷四 — Parallel wording · 第六等廣六寸厚四寸〈以…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷04#:~:text=%E7%AC%AC%E5%85%AD%E7%AD%89%E5%BB%A3%E5%85%AD%E5%AF%B8%E5%8E%9A%E5%9B%9B%E5%AF%B8%E3%80%88%E4%BB%A5
// NTUT · 01-1 — 材 · Related teaching model. No mesh was copied or measured.
// https://tjhsieh.github.io/yingzaofashi/webgl1/stl_01-1.html
