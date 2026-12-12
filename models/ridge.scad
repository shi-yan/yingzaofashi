// 殿閣槫 • Palace purlin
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
// 卷五 · 棟 — Wikisource transcription · 若殿閣槫徑一材一契，或…
// https://zh.wikisource.org/wiki/營造法式/第五卷#:~:text=%E8%8B%A5%E6%AE%BF%E9%96%A3%E6%A7%AB%E5%BE%91%E4%B8%80%E6%9D%90%E4%B8%80%E5%A5%91%EF%BC%8C%E6%88%96
// 四庫全書本 · 卷五 — Parallel wording · 若殿閣槫徑一材一栔或加…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷05#:~:text=%E8%8B%A5%E6%AE%BF%E9%96%A3%E6%A7%AB%E5%BE%91%E4%B8%80%E6%9D%90%E4%B8%80%E6%A0%94%E6%88%96%E5%8A%A0
// CADAL 06051724 · Scan p. 30 — Purlin joints. Most specimens here show uncut sections. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=30
