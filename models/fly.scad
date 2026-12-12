// 飛子 • Flying rafter
// 營造法式 卷五 · 檐 | Study
// 8 × 7 fen for a 10-fen rafter. Approximate three-facet nose. Side bevels and tail splice omitted.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  width = 7;
  rotate([90,0,0]) linear_extrude(height=width)
    polygon([[0,0],[69.2,0],[75.6,0.5],[82,1.6],[90,3.2],[90,8],[0,8]]);
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷五 · 檐 — Wikisource transcription · 凡飛子，如椽徑十分，則…
// https://zh.wikisource.org/wiki/營造法式/第五卷#:~:text=%E5%87%A1%E9%A3%9B%E5%AD%90%EF%BC%8C%E5%A6%82%E6%A4%BD%E5%BE%91%E5%8D%81%E5%88%86%EF%BC%8C%E5%89%87
// 四庫全書本 · 卷五 — Parallel wording · 凡飛子如椽徑十分則廣八…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷05#:~:text=%E5%87%A1%E9%A3%9B%E5%AD%90%E5%A6%82%E6%A4%BD%E5%BE%91%E5%8D%81%E5%88%86%E5%89%87%E5%BB%A3%E5%85%AB
// CADAL 06051724 · Scan p. 9 — Eaves and hip junction in profile. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=9
// NTUT · 25-1 — 飛子 大連檐 小連檐  鷰頷版 · Related teaching model. No mesh was copied or measured.
// https://tjhsieh.github.io/yingzaofashi/webgl1/stl_25-1.html
