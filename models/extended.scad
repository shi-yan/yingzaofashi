// 替木（出際） • Gable bearing timber
// 營造法式 卷五 · 柎 | Study
// Sample length of 126 fen with the gable end left square.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  width = 10;
  rotate([90,0,0]) linear_extrude(height=width)
    polygon([[0,4],[4,1.8],[8,.45],[12,0],[126,0],[126,12],[0,12]]);
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷五 · 柎 — Wikisource transcription · 若至出際，長與槫齊…
// https://zh.wikisource.org/wiki/營造法式/第五卷#:~:text=%E8%8B%A5%E8%87%B3%E5%87%BA%E9%9A%9B%EF%BC%8C%E9%95%B7%E8%88%87%E6%A7%AB%E9%BD%8A
// 四庫全書本 · 卷五 — Parallel wording · 若至出際長與槫齊〈隨槫…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷05#:~:text=%E8%8B%A5%E8%87%B3%E5%87%BA%E9%9A%9B%E9%95%B7%E8%88%87%E6%A7%AB%E9%BD%8A%E3%80%88%E9%9A%A8%E6%A7%AB
// CADAL 06051724 · Scan p. 5 — Shaping of the bearing timber end. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=5
