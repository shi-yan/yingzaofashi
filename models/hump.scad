// 駝峰 • Camelback support
// 營造法式 卷五 · 樑 | Study
// Length twice the assumed height. Shoulder shape is illustrative.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  width = 15;
  rotate([90,0,0]) linear_extrude(height=width)
    polygon([[0,0],[40,0],[40,6],[34,9],[29,17],[26,20],[14,20],[11,17],[6,9],[0,6]]);
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷五 · 樑 — Wikisource transcription · 用駝峰。其駝峰長加高一…
// https://zh.wikisource.org/wiki/營造法式/第五卷#:~:text=%E7%94%A8%E9%A7%9D%E5%B3%B0%E3%80%82%E5%85%B6%E9%A7%9D%E5%B3%B0%E9%95%B7%E5%8A%A0%E9%AB%98%E4%B8%80
// 四庫全書本 · 卷五 — Parallel wording · 用駝峯其駝峯長加髙一倍…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷05#:~:text=%E7%94%A8%E9%A7%9D%E5%B3%AF%E5%85%B6%E9%A7%9D%E5%B3%AF%E9%95%B7%E5%8A%A0%E9%AB%99%E4%B8%80%E5%80%8D
// CADAL 06051724 · Scan p. 6 — Beam silhouettes and seats in section. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=6
