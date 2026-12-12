// 材 · 第一等 • Timber module · Grade 1
// 營造法式 卷四 · 材 | Section
// The standard section is 15 × 10 modular fen. One fen here equals 0.6 cun. The 60-fen sample length is illustrative.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.6 * cun;
module part() {
  length = 60;
  width = 10;
  height = 15;
  cube([length,width,height]);
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷四 · 材 — Wikisource transcription · 第一等：廣九寸，厚六寸…
// https://zh.wikisource.org/wiki/營造法式/第四卷#:~:text=%E7%AC%AC%E4%B8%80%E7%AD%89%EF%BC%9A%E5%BB%A3%E4%B9%9D%E5%AF%B8%EF%BC%8C%E5%8E%9A%E5%85%AD%E5%AF%B8
// 四庫全書本 · 卷四 — Parallel wording · 第一等廣九寸厚六寸〈以…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷04#:~:text=%E7%AC%AC%E4%B8%80%E7%AD%89%E5%BB%A3%E4%B9%9D%E5%AF%B8%E5%8E%9A%E5%85%AD%E5%AF%B8%E3%80%88%E4%BB%A5
// NTUT · 01-1 — 材 · Related teaching model. No mesh was copied or measured.
// https://tjhsieh.github.io/yingzaofashi/webgl1/stl_01-1.html
