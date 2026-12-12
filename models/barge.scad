// 摶風版 • Gable bargeboard
// 營造法式 卷五 · 摶風版 | Section
// Section in modular fen. Where a range is given, one example is shown. Span and end joints depend on the building. Uncut stock only.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  length = 200;
  width = 4;
  height = 30;
  cube([length,width,height]);
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷五 · 摶風版 — Wikisource transcription · 造摶風版之製：於屋兩際…
// https://zh.wikisource.org/wiki/營造法式/第五卷#:~:text=%E9%80%A0%E6%91%B6%E9%A2%A8%E7%89%88%E4%B9%8B%E8%A3%BD%EF%BC%9A%E6%96%BC%E5%B1%8B%E5%85%A9%E9%9A%9B
// 四庫全書本 · 卷五 — Parallel wording · 造搏風版之制於屋兩際出…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷05#:~:text=%E9%80%A0%E6%90%8F%E9%A2%A8%E7%89%88%E4%B9%8B%E5%88%B6%E6%96%BC%E5%B1%8B%E5%85%A9%E9%9A%9B%E5%87%BA
// NTUT · 24-2 — 造摶風版之制 · Related teaching model. No mesh was copied or measured.
// https://tjhsieh.github.io/yingzaofashi/webgl1/stl_24-2.html
