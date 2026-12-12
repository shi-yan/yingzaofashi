// 角柱（11間） • Corner post · 11 bays
// 營造法式 卷五 · 柱 | Study
// Based on a 180-fen center post. Rise is 10 cun. The head leans 1% across the front and 0.8% in depth. Straight cylindrical stock. Head joints excluded.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  center=180;
  rise_cun=10;
  height=center+rise_cun*cun/fen;
  multmatrix([[1,0,.01,0],[0,1,.008,0],[0,0,1,0],[0,0,0,1]])
    cylinder(d=36,h=height,$fn=64);
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷五 · 柱 — Wikisource transcription · 十一間生高一尺，九間生…
// https://zh.wikisource.org/wiki/營造法式/第五卷#:~:text=%E5%8D%81%E4%B8%80%E9%96%93%E7%94%9F%E9%AB%98%E4%B8%80%E5%B0%BA%EF%BC%8C%E4%B9%9D%E9%96%93%E7%94%9F
// 四庫全書本 · 卷五 — Parallel wording · 十一間生髙一尺九間生髙…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷05#:~:text=%E5%8D%81%E4%B8%80%E9%96%93%E7%94%9F%E9%AB%99%E4%B8%80%E5%B0%BA%E4%B9%9D%E9%96%93%E7%94%9F%E9%AB%99
// CADAL 06051724 · Scan p. 8 — Straight and tapered posts. Only the stock or taper is modeled. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=8
// NTUT · 21 — 用柱之制 角柱生起之制 · Related teaching model. No mesh was copied or measured.
// https://tjhsieh.github.io/yingzaofashi/webgl1/stl_21.html
