// 闇契 • Concealed spacer
// 營造法式 卷四 · 材 | Section
// 6 × 4 fen in the gap between blocks. Length is illustrative.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  length = 16;
  width = 4;
  height = 6;
  cube([length,width,height]);
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷四 · 材 — Wikisource transcription · 闇契…
// https://zh.wikisource.org/wiki/營造法式/第四卷#:~:text=%E9%97%87%E5%A5%91
// 四庫全書本 · 卷四 — Parallel wording · 闇栔…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷04#:~:text=%E9%97%87%E6%A0%94
// CADAL 06051724 · Scan p. 18 — Projecting arms and spacer. The recess is curved. The sine profile and exact seat lengths are inferred. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=18
