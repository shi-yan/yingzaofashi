// 耍頭（爵頭） • Projecting tie head
// 營造法式 卷四 · 爵頭 | Study
// 25 fen from center. Side chamfers, tooth grooves and concealed joint need study.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  width = 10;
  rotate([90,0,0]) linear_extrude(height=width)
    polygon([[-20,0],[20,0],[25,2],[25,13],[20,15],[0,21],[-20,21]]);
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷四 · 爵頭 — Wikisource transcription · 造耍頭之製：用足材，自…
// https://zh.wikisource.org/wiki/營造法式/第四卷#:~:text=%E9%80%A0%E8%80%8D%E9%A0%AD%E4%B9%8B%E8%A3%BD%EF%BC%9A%E7%94%A8%E8%B6%B3%E6%9D%90%EF%BC%8C%E8%87%AA
// 四庫全書本 · 卷四 — Parallel wording · 造耍頭之制用足材自枓心…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷04#:~:text=%E9%80%A0%E8%80%8D%E9%A0%AD%E4%B9%8B%E5%88%B6%E7%94%A8%E8%B6%B3%E6%9D%90%E8%87%AA%E6%9E%93%E5%BF%83
// CADAL 06051724 · Scan p. 27 — Head carving and intersections. The model omits the small grooves. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=27
// NTUT · 04-1 — 下昂卷殺 造耍頭 華頭子 · Related teaching model. No mesh was copied or measured.
// https://tjhsieh.github.io/yingzaofashi/webgl1/stl_04-1.html
