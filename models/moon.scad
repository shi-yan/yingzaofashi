// 月樑 • Moon beam
// 營造法式 卷五 · 樑 | Study
// 42 fen depth and 25 fen soffit width. Symmetric study of a shaped beam with a 6-fen rise. Shoulder carving and joints pending.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  width = 25;
  rotate([90,0,0]) linear_extrude(height=width)
    polygon([[0,0],[38,0],[68,4],[98,5],[120,6],[142,5],[172,4],[202,0],[240,0],[240,21],[230,28],[220,33],[210,37],[200,40],[190,41.5],[180,42],[60,42],[50,41.5],[40,40],[30,37],[20,33],[10,28],[0,21]]);
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷五 · 樑 — Wikisource transcription · 造月樑之製：明栿其廣四…
// https://zh.wikisource.org/wiki/營造法式/第五卷#:~:text=%E9%80%A0%E6%9C%88%E6%A8%91%E4%B9%8B%E8%A3%BD%EF%BC%9A%E6%98%8E%E6%A0%BF%E5%85%B6%E5%BB%A3%E5%9B%9B
// 四庫全書本 · 卷五 — Parallel wording · 造月梁之制明栿其廣四十…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷05#:~:text=%E9%80%A0%E6%9C%88%E6%A2%81%E4%B9%8B%E5%88%B6%E6%98%8E%E6%A0%BF%E5%85%B6%E5%BB%A3%E5%9B%9B%E5%8D%81
// CADAL 06051724 · Scan p. 6 — Beam silhouettes and seats in section. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=6
