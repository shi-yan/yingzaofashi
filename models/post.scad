// 餘屋柱 • Minor building column
// 營造法式 卷五 · 柱 | Section
// Diameter in modular fen. Length is illustrative. No end cuts or installation tilt.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  diameter = 30;
  length = 150;
  cylinder(d=diameter,h=length,$fn=64);
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷五 · 柱 — Wikisource transcription · 餘屋即徑一材一契至兩材…
// https://zh.wikisource.org/wiki/營造法式/第五卷#:~:text=%E9%A4%98%E5%B1%8B%E5%8D%B3%E5%BE%91%E4%B8%80%E6%9D%90%E4%B8%80%E5%A5%91%E8%87%B3%E5%85%A9%E6%9D%90
// 四庫全書本 · 卷五 — Parallel wording · 餘屋即徑一材一栔至兩材…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷05#:~:text=%E9%A4%98%E5%B1%8B%E5%8D%B3%E5%BE%91%E4%B8%80%E6%9D%90%E4%B8%80%E6%A0%94%E8%87%B3%E5%85%A9%E6%9D%90
// CADAL 06051724 · Scan p. 8 — Straight and tapered posts. Only the stock or taper is modeled. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=8
