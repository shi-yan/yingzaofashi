// 鋪版方 • Deck joist
// 營造法式 卷四 · 平坐 | Section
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
// 卷四 · 平坐 — Wikisource transcription · 鋪版方，用一材。四周安…
// https://zh.wikisource.org/wiki/營造法式/第四卷#:~:text=%E9%8B%AA%E7%89%88%E6%96%B9%EF%BC%8C%E7%94%A8%E4%B8%80%E6%9D%90%E3%80%82%E5%9B%9B%E5%91%A8%E5%AE%89
// 四庫全書本 · 卷四 — Parallel wording · 鋪版方用一材四周安雁翅…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷04#:~:text=%E9%8B%AA%E7%89%88%E6%96%B9%E7%94%A8%E4%B8%80%E6%9D%90%E5%9B%9B%E5%91%A8%E5%AE%89%E9%9B%81%E7%BF%85
