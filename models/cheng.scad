// 承椽方 • Rafter bearer
// 營造法式 卷四 · 總鋪作次序 | Section
// Section in modular fen. Where a range is given, one example is shown. Span and end joints depend on the building. Uncut stock only.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  length = 180;
  width = 10;
  height = 15;
  cube([length,width,height]);
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷四 · 總鋪作次序 — Wikisource transcription · 施承椽方…
// https://zh.wikisource.org/wiki/營造法式/第四卷#:~:text=%E6%96%BD%E6%89%BF%E6%A4%BD%E6%96%B9
// 四庫全書本 · 卷四 — Parallel wording · 施承椽方…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷04#:~:text=%E6%96%BD%E6%89%BF%E6%A4%BD%E6%96%B9
// CADAL 06051724 · Scan p. 11 — Stacking context. The model is a partial study. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=11
