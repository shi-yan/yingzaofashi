// 昂栓 • Cantilever pin
// 營造法式 卷四 · 飛昂 | Section
// 4 × 2 fen section. Length depends on the stack.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  length = 4;
  width = 2;
  height = 35;
  cube([length,width,height]);
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷四 · 飛昂 — Wikisource transcription · 凡昂栓，廣四分至五分…
// https://zh.wikisource.org/wiki/營造法式/第四卷#:~:text=%E5%87%A1%E6%98%82%E6%A0%93%EF%BC%8C%E5%BB%A3%E5%9B%9B%E5%88%86%E8%87%B3%E4%BA%94%E5%88%86
// 四庫全書本 · 卷四 — Parallel wording · 凡昂栓廣四分至五分厚二…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷04#:~:text=%E5%87%A1%E6%98%82%E6%A0%93%E5%BB%A3%E5%9B%9B%E5%88%86%E8%87%B3%E4%BA%94%E5%88%86%E5%8E%9A%E4%BA%8C
// CADAL 06051724 · Scan p. 28 — Cantilever pin shown with a sloping arm. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=28
