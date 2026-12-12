// 蜀柱 • Ridge post
// 營造法式 卷五 · 侏儒柱 | Section
// Diameter in modular fen. Length is illustrative. No end cuts or installation tilt.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  diameter = 22.5;
  length = 75;
  cylinder(d=diameter,h=length,$fn=64);
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷五 · 侏儒柱 — Wikisource transcription · 造蜀柱之製：於平樑上…
// https://zh.wikisource.org/wiki/營造法式/第五卷#:~:text=%E9%80%A0%E8%9C%80%E6%9F%B1%E4%B9%8B%E8%A3%BD%EF%BC%9A%E6%96%BC%E5%B9%B3%E6%A8%91%E4%B8%8A
// 四庫全書本 · 卷五 — Parallel wording · 造蜀柱之制於平梁上長隨…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷05#:~:text=%E9%80%A0%E8%9C%80%E6%9F%B1%E4%B9%8B%E5%88%B6%E6%96%BC%E5%B9%B3%E6%A2%81%E4%B8%8A%E9%95%B7%E9%9A%A8
// CADAL 06051724 · Scan p. 10 — Braces and short posts beneath the ridge. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=10
