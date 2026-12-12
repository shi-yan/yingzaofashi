// 殿閣柱 • Palace column
// 營造法式 卷五 · 柱 | Section
// Diameter in modular fen. Length is illustrative. No end cuts or installation tilt.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  diameter = 42;
  length = 210;
  cylinder(d=diameter,h=length,$fn=64);
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷五 · 柱 — Wikisource transcription · 若殿閣即徑兩材兩契至三…
// https://zh.wikisource.org/wiki/營造法式/第五卷#:~:text=%E8%8B%A5%E6%AE%BF%E9%96%A3%E5%8D%B3%E5%BE%91%E5%85%A9%E6%9D%90%E5%85%A9%E5%A5%91%E8%87%B3%E4%B8%89
// 四庫全書本 · 卷五 — Parallel wording · 若殿閣即徑兩材兩栔至三…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷05#:~:text=%E8%8B%A5%E6%AE%BF%E9%96%A3%E5%8D%B3%E5%BE%91%E5%85%A9%E6%9D%90%E5%85%A9%E6%A0%94%E8%87%B3%E4%B8%89
// CADAL 06051724 · Scan p. 8 — Straight and tapered posts. Only the stock or taper is modeled. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=8
