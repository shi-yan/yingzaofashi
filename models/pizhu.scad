// 批竹昂 • Bamboo-cut cantilever
// 營造法式 卷四 · 飛昂 | Study
// 15 × 10 fen stock. Slope, tail length and tip profile are illustrative. Curved carving and joints are omitted.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  length = 90;
  tip = 0;
  rotate([0,25,0]) { 
  width = 10;
  rotate([90,0,0]) linear_extrude(height=width)
    polygon([[0,0],[length,0],[length,tip],[length-23,15],[0,15]]);}
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷四 · 飛昂 — Wikisource transcription · 批竹昂…
// https://zh.wikisource.org/wiki/營造法式/第四卷#:~:text=%E6%89%B9%E7%AB%B9%E6%98%82
// 四庫全書本 · 卷四 — Parallel wording · 批竹昂…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷04#:~:text=%E6%89%B9%E7%AB%B9%E6%98%82
// CADAL 06051724 · Scan p. 26 — Sloping arms and heads in a corner set. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=26
// NTUT · 04-2 — 批竹昂 · Related teaching model. No mesh was copied or measured.
// https://tjhsieh.github.io/yingzaofashi/webgl1/stl_04-2.html
