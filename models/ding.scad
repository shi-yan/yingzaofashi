// 丁頭栱 • Stub bracket arm
// 營造法式 卷四 · 栱 | Study
// 33 fen body with an additional 5-fen tenon. Tenon section and end bevels are provisional.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  width = 10;
  rotate([90,0,0]) linear_extrude(height=width)
    polygon([[-5,4],[0,4],[0,0],[17,0],[21,0.6],[25,2],[29,5],[33,9],[33,15],[0,15],[0,11],[-5,11]]);
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷四 · 栱 — Wikisource transcription · 若丁頭栱，其長三十三分…
// https://zh.wikisource.org/wiki/營造法式/第四卷#:~:text=%E8%8B%A5%E4%B8%81%E9%A0%AD%E6%A0%B1%EF%BC%8C%E5%85%B6%E9%95%B7%E4%B8%89%E5%8D%81%E4%B8%89%E5%88%86
// 四庫全書本 · 卷四 — Parallel wording · 若丁頭栱其長三十三分出…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷04#:~:text=%E8%8B%A5%E4%B8%81%E9%A0%AD%E6%A0%B1%E5%85%B6%E9%95%B7%E4%B8%89%E5%8D%81%E4%B8%89%E5%88%86%E5%87%BA
// CADAL 06051724 · Scan p. 4 — Five arm profiles and the faceted cuts at the tips. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=4
// NTUT · 02-1-3 — 華栱(丁頭栱) · Related teaching model. No mesh was copied or measured.
// https://tjhsieh.github.io/yingzaofashi/webgl1/stl_02-1-3.html
