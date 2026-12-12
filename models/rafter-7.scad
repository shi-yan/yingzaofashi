// 椽（徑7分） • Rafter · 7 fen
// 營造法式 卷五 · 椽 | Section
// Diameter in modular fen. Length is illustrative. No end cuts or installation tilt.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  diameter = 7;
  length = 120;
  rotate([0,90,0]) cylinder(d=diameter,h=length,$fn=64);
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷五 · 椽 — Wikisource transcription · 廳堂，椽徑七分至八分…
// https://zh.wikisource.org/wiki/營造法式/第五卷#:~:text=%E5%BB%B3%E5%A0%82%EF%BC%8C%E6%A4%BD%E5%BE%91%E4%B8%83%E5%88%86%E8%87%B3%E5%85%AB%E5%88%86
// 四庫全書本 · 卷五 — Parallel wording · 㕔堂椽徑七分至八分餘屋…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷05#:~:text=%E3%95%94%E5%A0%82%E6%A4%BD%E5%BE%91%E4%B8%83%E5%88%86%E8%87%B3%E5%85%AB%E5%88%86%E9%A4%98%E5%B1%8B
// CADAL 06051724 · Scan p. 15 — Rafter position in a roof section. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=15
