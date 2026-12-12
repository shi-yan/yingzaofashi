// 插昂 • Inserted cantilever
// 營造法式 卷四 · 飛昂 | Study
// 15 × 10 fen stock. Slope, tail length and tip profile are illustrative. Curved carving and joints are omitted.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  length = 46;
  tip = 2;
  rotate([0,25,0]) { 
  width = 10;
  rotate([90,0,0]) linear_extrude(height=width)
    polygon([[0,0],[length,0],[length,tip],[length-23,15],[0,15]]);}
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷四 · 飛昂 — Wikisource transcription · 四鋪作用插昂，即其長斜…
// https://zh.wikisource.org/wiki/營造法式/第四卷#:~:text=%E5%9B%9B%E9%8B%AA%E4%BD%9C%E7%94%A8%E6%8F%92%E6%98%82%EF%BC%8C%E5%8D%B3%E5%85%B6%E9%95%B7%E6%96%9C
// 四庫全書本 · 卷四 — Parallel wording · 四鋪作用插昂即其長斜隨…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷04#:~:text=%E5%9B%9B%E9%8B%AA%E4%BD%9C%E7%94%A8%E6%8F%92%E6%98%82%E5%8D%B3%E5%85%B6%E9%95%B7%E6%96%9C%E9%9A%A8
// CADAL 06051724 · Scan p. 26 — Sloping arms and heads in a corner set. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=26
