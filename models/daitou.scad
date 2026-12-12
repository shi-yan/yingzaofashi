// 搭頭木 • Platform head timber
// 營造法式 卷四 · 平坐 | Section
// Section in modular fen. Where a range is given, one example is shown. Span and end joints depend on the building. Uncut stock only.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  length = 80;
  width = 10;
  height = 15;
  cube([length,width,height]);
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷四 · 平坐 — Wikisource transcription · 搭頭木，木上安普拍方…
// https://zh.wikisource.org/wiki/營造法式/第四卷#:~:text=%E6%90%AD%E9%A0%AD%E6%9C%A8%EF%BC%8C%E6%9C%A8%E4%B8%8A%E5%AE%89%E6%99%AE%E6%8B%8D%E6%96%B9
// 四庫全書本 · 卷四 — Parallel wording · 搭頭木木上安普拍方方上…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷04#:~:text=%E6%90%AD%E9%A0%AD%E6%9C%A8%E6%9C%A8%E4%B8%8A%E5%AE%89%E6%99%AE%E6%8B%8D%E6%96%B9%E6%96%B9%E4%B8%8A
