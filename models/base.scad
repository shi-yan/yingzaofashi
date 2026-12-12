// 柱下櫍 • Column foot pad
// 營造法式 卷五 · 柱 | Profile
// For a 36-fen column. Base projects 3 fen all round. Lower 3 fen are vertical.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  d=36;
  $fn=64;
  cylinder(h=3,d=d+6);
  translate([0,0,3]) cylinder(h=7,d1=d+6,d2=d);
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷五 · 柱 — Wikisource transcription · 凡造柱下櫍，徑周各出三…
// https://zh.wikisource.org/wiki/營造法式/第五卷#:~:text=%E5%87%A1%E9%80%A0%E6%9F%B1%E4%B8%8B%E6%AB%8D%EF%BC%8C%E5%BE%91%E5%91%A8%E5%90%84%E5%87%BA%E4%B8%89
// 四庫全書本 · 卷五 — Parallel wording · 凡造柱下櫍徑周各出柱三…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷05#:~:text=%E5%87%A1%E9%80%A0%E6%9F%B1%E4%B8%8B%E6%AB%8D%E5%BE%91%E5%91%A8%E5%90%84%E5%87%BA%E6%9F%B1%E4%B8%89
// CADAL 06051724 · Scan p. 8 — Straight and tapered posts. Only the stock or taper is modeled. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=8
