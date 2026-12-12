// 小栱頭 • Short arm tip
// 營造法式 卷四 · 栱 | Study
// 23 fen from center with three 3-fen facets. Only the projecting half is shown.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  width = 10;
  rotate([90,0,0]) linear_extrude(height=width)
    polygon([[0,0],[14,0],[17,1],[20,4],[23,9],[23,15],[0,15]]);
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷四 · 栱 — Wikisource transcription · 小栱頭從心出，其長二十…
// https://zh.wikisource.org/wiki/營造法式/第四卷#:~:text=%E5%B0%8F%E6%A0%B1%E9%A0%AD%E5%BE%9E%E5%BF%83%E5%87%BA%EF%BC%8C%E5%85%B6%E9%95%B7%E4%BA%8C%E5%8D%81
// 四庫全書本 · 卷四 — Parallel wording · 小栱頭從心出其長二十三…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷04#:~:text=%E5%B0%8F%E6%A0%B1%E9%A0%AD%E5%BE%9E%E5%BF%83%E5%87%BA%E5%85%B6%E9%95%B7%E4%BA%8C%E5%8D%81%E4%B8%89
// CADAL 06051724 · Scan p. 23 — Short arm beside the melon-seed arm. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=23
