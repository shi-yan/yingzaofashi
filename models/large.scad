// 大連檐（飛魁） • Main eaves fascia
// 營造法式 卷五 · 檐 | Section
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
// 卷五 · 檐 — Wikisource transcription · 凡飛魁，（又謂之大連檐…
// https://zh.wikisource.org/wiki/營造法式/第五卷#:~:text=%E5%87%A1%E9%A3%9B%E9%AD%81%EF%BC%8C%EF%BC%88%E5%8F%88%E8%AC%82%E4%B9%8B%E5%A4%A7%E9%80%A3%E6%AA%90
// 四庫全書本 · 卷五 — Parallel wording · 凡飛魁〈又謂之大連檐…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷05#:~:text=%E5%87%A1%E9%A3%9B%E9%AD%81%E3%80%88%E5%8F%88%E8%AC%82%E4%B9%8B%E5%A4%A7%E9%80%A3%E6%AA%90
// CADAL 06051724 · Scan p. 9 — Eaves and hip junction in profile. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=9
// NTUT · 25-1 — 飛子 大連檐 小連檐  鷰頷版 · Related teaching model. No mesh was copied or measured.
// https://tjhsieh.github.io/yingzaofashi/webgl1/stl_25-1.html
