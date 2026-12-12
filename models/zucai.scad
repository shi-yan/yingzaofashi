// 足材 • Full-depth module
// 營造法式 卷四 · 材 | Section
// One material depth plus a spacer gives 21 fen. Shown as solid stock with a sample length.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  length = 60;
  width = 10;
  height = 21;
  cube([length,width,height]);
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷四 · 材 — Wikisource transcription · 材上加契者謂之足材…
// https://zh.wikisource.org/wiki/營造法式/第四卷#:~:text=%E6%9D%90%E4%B8%8A%E5%8A%A0%E5%A5%91%E8%80%85%E8%AC%82%E4%B9%8B%E8%B6%B3%E6%9D%90
// 四庫全書本 · 卷四 — Parallel wording · 材上加栔者謂之足材〈施…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷04#:~:text=%E6%9D%90%E4%B8%8A%E5%8A%A0%E6%A0%94%E8%80%85%E8%AC%82%E4%B9%8B%E8%B6%B3%E6%9D%90%E3%80%88%E6%96%BD
