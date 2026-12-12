// 牛脊槫 • Auxiliary rafter purlin
// 營造法式 卷五 · 棟 | Section
// Diameter in modular fen. Length is illustrative. No end cuts or installation tilt.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  diameter = 21;
  length = 180;
  rotate([0,90,0]) cylinder(d=diameter,h=length,$fn=64);
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷五 · 棟 — Wikisource transcription · 牛脊槫，安於草栿之上…
// https://zh.wikisource.org/wiki/營造法式/第五卷#:~:text=%E7%89%9B%E8%84%8A%E6%A7%AB%EF%BC%8C%E5%AE%89%E6%96%BC%E8%8D%89%E6%A0%BF%E4%B9%8B%E4%B8%8A
// 四庫全書本 · 卷五 — Parallel wording · 牛脊槫安於草栿之上至角…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷05#:~:text=%E7%89%9B%E8%84%8A%E6%A7%AB%E5%AE%89%E6%96%BC%E8%8D%89%E6%A0%BF%E4%B9%8B%E4%B8%8A%E8%87%B3%E8%A7%92
// CADAL 06051724 · Scan p. 30 — Purlin joints. Most specimens here show uncut sections. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=30
