// 普拍方 • Continuous cap timber
// 營造法式 卷四 · 平坐 | Section
// Section in modular fen. Where a range is given, one example is shown. Span and end joints depend on the building. Uncut stock only.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  length = 180;
  width = 36;
  height = 15;
  cube([length,width,height]);
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷四 · 平坐 — Wikisource transcription · 凡平坐鋪作下用普拍方…
// https://zh.wikisource.org/wiki/營造法式/第四卷#:~:text=%E5%87%A1%E5%B9%B3%E5%9D%90%E9%8B%AA%E4%BD%9C%E4%B8%8B%E7%94%A8%E6%99%AE%E6%8B%8D%E6%96%B9
// 四庫全書本 · 卷四 — Parallel wording · 凡平坐鋪作下用普拍方厚…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷04#:~:text=%E5%87%A1%E5%B9%B3%E5%9D%90%E9%8B%AA%E4%BD%9C%E4%B8%8B%E7%94%A8%E6%99%AE%E6%8B%8D%E6%96%B9%E5%8E%9A
