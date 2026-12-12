// 椽（徑10分） • Rafter · 10 fen
// 營造法式 卷五 · 椽 | Section
// Diameter in modular fen. Length is illustrative. No end cuts or installation tilt.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  diameter = 10;
  length = 120;
  rotate([0,90,0]) cylinder(d=diameter,h=length,$fn=64);
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷五 · 椽 — Wikisource transcription · 徑九分至十分。若廳堂…
// https://zh.wikisource.org/wiki/營造法式/第五卷#:~:text=%E5%BE%91%E4%B9%9D%E5%88%86%E8%87%B3%E5%8D%81%E5%88%86%E3%80%82%E8%8B%A5%E5%BB%B3%E5%A0%82
// 四庫全書本 · 卷五 — Parallel wording · 徑九分至十分若㕔堂椽徑…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷05#:~:text=%E5%BE%91%E4%B9%9D%E5%88%86%E8%87%B3%E5%8D%81%E5%88%86%E8%8B%A5%E3%95%94%E5%A0%82%E6%A4%BD%E5%BE%91
// CADAL 06051724 · Scan p. 15 — Rafter position in a roof section. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=15
