// 隱角樑 • Concealed hip beam
// 營造法式 卷五 · 陽馬 | Section
// Section in modular fen. Where a range is given, one example is shown. Span and end joints depend on the building. Uncut stock only.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  length = 150;
  width = 18;
  height = 16;
  cube([length,width,height]);
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷五 · 陽馬 — Wikisource transcription · 隱角樑，上下廣十四分至…
// https://zh.wikisource.org/wiki/營造法式/第五卷#:~:text=%E9%9A%B1%E8%A7%92%E6%A8%91%EF%BC%8C%E4%B8%8A%E4%B8%8B%E5%BB%A3%E5%8D%81%E5%9B%9B%E5%88%86%E8%87%B3
// 四庫全書本 · 卷五 — Parallel wording · 隠角梁上下廣十四分至十…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷05#:~:text=%E9%9A%A0%E8%A7%92%E6%A2%81%E4%B8%8A%E4%B8%8B%E5%BB%A3%E5%8D%81%E5%9B%9B%E5%88%86%E8%87%B3%E5%8D%81
// CADAL 06051724 · Scan p. 9 — Hip members in side view. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=9
// NTUT · 22-1 — 造角樑之制 · Related teaching model. No mesh was copied or measured.
// https://tjhsieh.github.io/yingzaofashi/webgl1/stl_22-1.html
