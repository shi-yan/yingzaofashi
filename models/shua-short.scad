// 耍頭（單材） • Single-depth tie head
// 營造法式 卷四 · 爵頭 | Section
// Concealed head terminating at the center. Sample length. Half joint is illustrative.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  length = 30;
  width = 10;
  height = 15;
  cube([length,width,height]);
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷四 · 爵頭 — Wikisource transcription · 或有不出耍頭者，皆於裹…
// https://zh.wikisource.org/wiki/營造法式/第四卷#:~:text=%E6%88%96%E6%9C%89%E4%B8%8D%E5%87%BA%E8%80%8D%E9%A0%AD%E8%80%85%EF%BC%8C%E7%9A%86%E6%96%BC%E8%A3%B9
// 四庫全書本 · 卷四 — Parallel wording · 或有不出耍頭者皆於裏外…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷04#:~:text=%E6%88%96%E6%9C%89%E4%B8%8D%E5%87%BA%E8%80%8D%E9%A0%AD%E8%80%85%E7%9A%86%E6%96%BC%E8%A3%8F%E5%A4%96
// CADAL 06051724 · Scan p. 27 — Head carving and intersections. The model omits the small grooves. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=27
