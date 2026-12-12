// 闌額（無補間） • Lintel without intermediate sets
// 營造法式 卷五 · 闌額 | Section
// Section in modular fen. Where a range is given, one example is shown. Span and end joints depend on the building. Uncut stock only.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  length = 180;
  width = 15;
  height = 30;
  cube([length,width,height]);
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷五 · 闌額 — Wikisource transcription · 不用補間鋪作，即厚取廣…
// https://zh.wikisource.org/wiki/營造法式/第五卷#:~:text=%E4%B8%8D%E7%94%A8%E8%A3%9C%E9%96%93%E9%8B%AA%E4%BD%9C%EF%BC%8C%E5%8D%B3%E5%8E%9A%E5%8F%96%E5%BB%A3
// 四庫全書本 · 卷五 — Parallel wording · 不用補間鋪作即厚取廣之…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷05#:~:text=%E4%B8%8D%E7%94%A8%E8%A3%9C%E9%96%93%E9%8B%AA%E4%BD%9C%E5%8D%B3%E5%8E%9A%E5%8F%96%E5%BB%A3%E4%B9%8B
// CADAL 06051724 · Scan p. 7 — Shoulder reduction at the post. The taper is approximated only in the shaped specimen. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=7
