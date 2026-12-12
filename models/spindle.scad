// 梭柱 • Tapered column
// 營造法式 卷五 · 柱 | Study
// Illustrative 42-fen column with a 24-fen top bearing. Upper third tapers in stages.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  height=210;
  rotate_extrude($fn=72) polygon([[0,0],[21,0],[21,height*2/3],[20.5,height*7/9],[19,height*8/9],[16,height-4],[12,height],[0,height]]);
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷五 · 柱 — Wikisource transcription · 凡殺梭柱之法，隨柱之長…
// https://zh.wikisource.org/wiki/營造法式/第五卷#:~:text=%E5%87%A1%E6%AE%BA%E6%A2%AD%E6%9F%B1%E4%B9%8B%E6%B3%95%EF%BC%8C%E9%9A%A8%E6%9F%B1%E4%B9%8B%E9%95%B7
// 四庫全書本 · 卷五 — Parallel wording · 凡殺梭柱之法隨柱之長分…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷05#:~:text=%E5%87%A1%E6%AE%BA%E6%A2%AD%E6%9F%B1%E4%B9%8B%E6%B3%95%E9%9A%A8%E6%9F%B1%E4%B9%8B%E9%95%B7%E5%88%86
// CADAL 06051724 · Scan p. 8 — Straight and tapered posts. Only the stock or taper is modeled. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=8
// NTUT · 20-3 — 殺梭柱之制 · Related teaching model. No mesh was copied or measured.
// https://tjhsieh.github.io/yingzaofashi/webgl1/stl_20-3.html
