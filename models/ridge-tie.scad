// 順脊串 • Ridge post tie
// 營造法式 卷五 · 侏儒柱 | Section
// Section in modular fen. Where a range is given, one example is shown. Span and end joints depend on the building. Uncut stock only.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  length = 180;
  width = 10;
  height = 15;
  cube([length,width,height]);
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷五 · 侏儒柱 — Wikisource transcription · 安順脊串。廣厚如材，或…
// https://zh.wikisource.org/wiki/營造法式/第五卷#:~:text=%E5%AE%89%E9%A0%86%E8%84%8A%E4%B8%B2%E3%80%82%E5%BB%A3%E5%8E%9A%E5%A6%82%E6%9D%90%EF%BC%8C%E6%88%96
// 四庫全書本 · 卷五 — Parallel wording · 安順脊串廣厚如材或加三…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷05#:~:text=%E5%AE%89%E9%A0%86%E8%84%8A%E4%B8%B2%E5%BB%A3%E5%8E%9A%E5%A6%82%E6%9D%90%E6%88%96%E5%8A%A0%E4%B8%89
// CADAL 06051724 · Scan p. 10 — Braces and short posts beneath the ridge. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=10
