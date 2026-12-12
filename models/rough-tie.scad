// 草襻間 • Concealed tie
// 營造法式 卷五 · 侏儒柱 | Section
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
// 卷五 · 侏儒柱 — Wikisource transcription · 草襻間，並用全條方…
// https://zh.wikisource.org/wiki/營造法式/第五卷#:~:text=%E8%8D%89%E8%A5%BB%E9%96%93%EF%BC%8C%E4%B8%A6%E7%94%A8%E5%85%A8%E6%A2%9D%E6%96%B9
// 四庫全書本 · 卷五 — Parallel wording · 草襻間並用全條方凡蜀柱…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷05#:~:text=%E8%8D%89%E8%A5%BB%E9%96%93%E4%B8%A6%E7%94%A8%E5%85%A8%E6%A2%9D%E6%96%B9%E5%87%A1%E8%9C%80%E6%9F%B1
// CADAL 06051724 · Scan p. 10 — Braces and short posts beneath the ridge. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=10
