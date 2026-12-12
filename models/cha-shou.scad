// 叉手 • Ridge brace
// 營造法式 卷五 · 侏儒柱 | Section
// Section in modular fen. Where a range is given, one example is shown. Span and end joints depend on the building. Uncut stock only.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  length = 110;
  width = 7;
  height = 21;
  cube([length,width,height]);
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷五 · 侏儒柱 — Wikisource transcription · 造叉手之製：若殿閣廣一…
// https://zh.wikisource.org/wiki/營造法式/第五卷#:~:text=%E9%80%A0%E5%8F%89%E6%89%8B%E4%B9%8B%E8%A3%BD%EF%BC%9A%E8%8B%A5%E6%AE%BF%E9%96%A3%E5%BB%A3%E4%B8%80
// 四庫全書本 · 卷五 — Parallel wording · 造义手之制若殿閣廣一材…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷05#:~:text=%E9%80%A0%E4%B9%89%E6%89%8B%E4%B9%8B%E5%88%B6%E8%8B%A5%E6%AE%BF%E9%96%A3%E5%BB%A3%E4%B8%80%E6%9D%90
// CADAL 06051724 · Scan p. 10 — Braces and short posts beneath the ridge. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=10
// NTUT · 23 — 造蜀柱之制 造叉手之制 槫縫襻間之制 出際之制 · Related teaching model. No mesh was copied or measured.
// https://tjhsieh.github.io/yingzaofashi/webgl1/stl_23.html
