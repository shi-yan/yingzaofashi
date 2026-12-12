// 生頭木 • Eaves raising wedge
// 營造法式 卷五 · 棟 | Study
// One cai of stock. Rise and span depend on corner geometry.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  width = 10;
  rotate([90,0,0]) linear_extrude(height=width)
    polygon([[0,0],[180,0],[180,15],[120,7],[60,2]]);
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷五 · 棟 — Wikisource transcription · 安生頭木，廣厚並如材…
// https://zh.wikisource.org/wiki/營造法式/第五卷#:~:text=%E5%AE%89%E7%94%9F%E9%A0%AD%E6%9C%A8%EF%BC%8C%E5%BB%A3%E5%8E%9A%E4%B8%A6%E5%A6%82%E6%9D%90
// 四庫全書本 · 卷五 — Parallel wording · 安生頭木廣厚並如材長隨…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷05#:~:text=%E5%AE%89%E7%94%9F%E9%A0%AD%E6%9C%A8%E5%BB%A3%E5%8E%9A%E4%B8%A6%E5%A6%82%E6%9D%90%E9%95%B7%E9%9A%A8
// CADAL 06051724 · Scan p. 30 — Purlin joints. Most specimens here show uncut sections. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=30
