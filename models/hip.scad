// 大角樑 • Main hip beam
// 營造法式 卷五 · 陽馬 | Study
// 30 × 20 fen stock. Assumed span and bevel run.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  width = 20;
  rotate([90,0,0]) linear_extrude(height=width)
    polygon([[0,0],[160,0],[180,20],[180,30],[0,30]]);
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷五 · 陽馬 — Wikisource transcription · 大角樑其廣二十八分至加…
// https://zh.wikisource.org/wiki/營造法式/第五卷#:~:text=%E5%A4%A7%E8%A7%92%E6%A8%91%E5%85%B6%E5%BB%A3%E4%BA%8C%E5%8D%81%E5%85%AB%E5%88%86%E8%87%B3%E5%8A%A0
// 四庫全書本 · 卷五 — Parallel wording · 大角梁其廣二十八分至加…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷05#:~:text=%E5%A4%A7%E8%A7%92%E6%A2%81%E5%85%B6%E5%BB%A3%E4%BA%8C%E5%8D%81%E5%85%AB%E5%88%86%E8%87%B3%E5%8A%A0
// CADAL 06051724 · Scan p. 9 — Hip members in side view. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=9
// NTUT · 22-1 — 造角樑之制 · Related teaching model. No mesh was copied or measured.
// https://tjhsieh.github.io/yingzaofashi/webgl1/stl_22-1.html
