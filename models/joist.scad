// 地面方 • Floor tie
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
// 卷四 · 平坐 — Wikisource transcription · 地面方，以拘前後鋪作…
// https://zh.wikisource.org/wiki/營造法式/第四卷#:~:text=%E5%9C%B0%E9%9D%A2%E6%96%B9%EF%BC%8C%E4%BB%A5%E6%8B%98%E5%89%8D%E5%BE%8C%E9%8B%AA%E4%BD%9C
// 四庫全書本 · 卷四 — Parallel wording · 地面方以拘前後鋪作鋪作…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷04#:~:text=%E5%9C%B0%E9%9D%A2%E6%96%B9%E4%BB%A5%E6%8B%98%E5%89%8D%E5%BE%8C%E9%8B%AA%E4%BD%9C%E9%8B%AA%E4%BD%9C
