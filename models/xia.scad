// 下昂 • Descending cantilever
// 營造法式 卷四 · 飛昂 | Study
// 15 × 10 fen stock. Slope, tail length and tip profile are illustrative. Curved carving and joints are omitted.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  length = 90;
  tip = 2;
  rotate([0,25,0]) { 
  width = 10;
  rotate([90,0,0]) linear_extrude(height=width)
    polygon([[0,0],[length,0],[length,tip],[length-23,15],[0,15]]);}
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷四 · 飛昂 — Wikisource transcription · 一曰下昂：自上一材垂尖…
// https://zh.wikisource.org/wiki/營造法式/第四卷#:~:text=%E4%B8%80%E6%9B%B0%E4%B8%8B%E6%98%82%EF%BC%9A%E8%87%AA%E4%B8%8A%E4%B8%80%E6%9D%90%E5%9E%82%E5%B0%96
// 四庫全書本 · 卷四 — Parallel wording · 一曰下昂自上一材垂尖向…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷04#:~:text=%E4%B8%80%E6%9B%B0%E4%B8%8B%E6%98%82%E8%87%AA%E4%B8%8A%E4%B8%80%E6%9D%90%E5%9E%82%E5%B0%96%E5%90%91
// CADAL 06051724 · Scan p. 26 — Sloping arms and heads in a corner set. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=26
// NTUT · 04-1 — 下昂卷殺 造耍頭 華頭子 · Related teaching model. No mesh was copied or measured.
// https://tjhsieh.github.io/yingzaofashi/webgl1/stl_04-1.html
