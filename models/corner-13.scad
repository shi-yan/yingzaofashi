// 角柱（13間） • Corner post · 13 bays
// 營造法式 卷五 · 柱 | Study
// Based on a 180-fen center post. Rise is 12 cun. The head leans 1% across the front and 0.8% in depth. Straight cylindrical stock. Head joints excluded.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  center=180;
  rise_cun=12;
  height=center+rise_cun*cun/fen;
  multmatrix([[1,0,.01,0],[0,1,.008,0],[0,0,1,0],[0,0,0,1]])
    cylinder(d=36,h=height,$fn=64);
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷五 · 柱 — Wikisource transcription · 十三間殿堂則角柱比平柱…
// https://zh.wikisource.org/wiki/營造法式/第五卷#:~:text=%E5%8D%81%E4%B8%89%E9%96%93%E6%AE%BF%E5%A0%82%E5%89%87%E8%A7%92%E6%9F%B1%E6%AF%94%E5%B9%B3%E6%9F%B1
// 四庫全書本 · 卷五 — Parallel wording · 十三間殿堂則角柱比平柱…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷05#:~:text=%E5%8D%81%E4%B8%89%E9%96%93%E6%AE%BF%E5%A0%82%E5%89%87%E8%A7%92%E6%9F%B1%E6%AF%94%E5%B9%B3%E6%9F%B1
// CADAL 06051724 · Scan p. 8 — Straight and tapered posts. Only the stock or taper is modeled. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=8
// NTUT · 21 — 用柱之制 角柱生起之制 · Related teaching model. No mesh was copied or measured.
// https://tjhsieh.github.io/yingzaofashi/webgl1/stl_21.html
