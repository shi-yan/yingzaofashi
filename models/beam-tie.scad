// 順栿串 • Transverse tie
// 營造法式 卷五 · 侏儒柱 | Section
// Section in modular fen. Where a range is given, one example is shown. Span and end joints depend on the building. Uncut stock only.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  length = 140;
  width = 10;
  height = 21;
  cube([length,width,height]);
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷五 · 侏儒柱 — Wikisource transcription · 凡順栿串，並出柱作丁頭…
// https://zh.wikisource.org/wiki/營造法式/第五卷#:~:text=%E5%87%A1%E9%A0%86%E6%A0%BF%E4%B8%B2%EF%BC%8C%E4%B8%A6%E5%87%BA%E6%9F%B1%E4%BD%9C%E4%B8%81%E9%A0%AD
// 四庫全書本 · 卷五 — Parallel wording · 凡順栿串並出柱作丁頭栱…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷05#:~:text=%E5%87%A1%E9%A0%86%E6%A0%BF%E4%B8%B2%E4%B8%A6%E5%87%BA%E6%9F%B1%E4%BD%9C%E4%B8%81%E9%A0%AD%E6%A0%B1
// CADAL 06051724 · Scan p. 10 — Braces and short posts beneath the ridge. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=10
