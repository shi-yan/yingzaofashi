// 角柱（5間） • Corner post · 5 bays
// 營造法式 卷五 · 柱 | Study
// Based on a 180-fen center post. Rise is 4 cun. The head leans 1% across the front and 0.8% in depth. Straight cylindrical stock. Head joints excluded.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  center=180;
  rise_cun=4;
  height=center+rise_cun*cun/fen;
  multmatrix([[1,0,.01,0],[0,1,.008,0],[0,0,1,0],[0,0,0,1]])
    cylinder(d=36,h=height,$fn=64);
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷五 · 柱 — Wikisource transcription · 五間生高四寸，三間生高…
// https://zh.wikisource.org/wiki/營造法式/第五卷#:~:text=%E4%BA%94%E9%96%93%E7%94%9F%E9%AB%98%E5%9B%9B%E5%AF%B8%EF%BC%8C%E4%B8%89%E9%96%93%E7%94%9F%E9%AB%98
// 四庫全書本 · 卷五 — Parallel wording · 五間生髙四寸三間生髙二…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷05#:~:text=%E4%BA%94%E9%96%93%E7%94%9F%E9%AB%99%E5%9B%9B%E5%AF%B8%E4%B8%89%E9%96%93%E7%94%9F%E9%AB%99%E4%BA%8C
// CADAL 06051724 · Scan p. 8 — Straight and tapered posts. Only the stock or taper is modeled. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=8
// NTUT · 21 — 用柱之制 角柱生起之制 · Related teaching model. No mesh was copied or measured.
// https://tjhsieh.github.io/yingzaofashi/webgl1/stl_21.html
