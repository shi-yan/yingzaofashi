// 華頭子 • Cantilever support tip
// 營造法式 卷四 · 飛昂 | Study
// 9 fen projection with two facets. Rise and back length are assumed.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  width = 10;
  rotate([90,0,0]) linear_extrude(height=width)
    polygon([[-12,0],[1,0],[5,2],[9,7],[9,10],[-12,15]]);
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷四 · 飛昂 — Wikisource transcription · 華頭子自枓口外長九分…
// https://zh.wikisource.org/wiki/營造法式/第四卷#:~:text=%E8%8F%AF%E9%A0%AD%E5%AD%90%E8%87%AA%E6%9E%93%E5%8F%A3%E5%A4%96%E9%95%B7%E4%B9%9D%E5%88%86
// 四庫全書本 · 卷四 — Parallel wording · 華頭子自枓口外長九分將…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷04#:~:text=%E8%8F%AF%E9%A0%AD%E5%AD%90%E8%87%AA%E6%9E%93%E5%8F%A3%E5%A4%96%E9%95%B7%E4%B9%9D%E5%88%86%E5%B0%87
// CADAL 06051724 · Scan p. 26 — Sloping arms and heads in a corner set. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=26
// NTUT · 04-1 — 下昂卷殺 造耍頭 華頭子 · Related teaching model. No mesh was copied or measured.
// https://tjhsieh.github.io/yingzaofashi/webgl1/stl_04-1.html
