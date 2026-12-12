// 上昂 • Rising cantilever
// 營造法式 卷四 · 飛昂 | Study
// 15 × 10 fen stock. Slope, tail length and tip profile are illustrative. Curved carving and joints are omitted.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  length = 70;
  tip = 6;
  rotate([0,-25,0]) { 
  width = 10;
  rotate([90,0,0]) linear_extrude(height=width)
    polygon([[0,0],[length,0],[length,tip],[length-23,15],[0,15]]);}
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷四 · 飛昂 — Wikisource transcription · 二曰上昂：頭向外留六分…
// https://zh.wikisource.org/wiki/營造法式/第四卷#:~:text=%E4%BA%8C%E6%9B%B0%E4%B8%8A%E6%98%82%EF%BC%9A%E9%A0%AD%E5%90%91%E5%A4%96%E7%95%99%E5%85%AD%E5%88%86
// 四庫全書本 · 卷四 — Parallel wording · 二曰上昂頭向外留六分其…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷04#:~:text=%E4%BA%8C%E6%9B%B0%E4%B8%8A%E6%98%82%E9%A0%AD%E5%90%91%E5%A4%96%E7%95%99%E5%85%AD%E5%88%86%E5%85%B6
// CADAL 06051724 · Scan p. 26 — Sloping arms and heads in a corner set. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=26
