// 交互枓（兩耳） • Single-slot block
// 營造法式 卷四 · 枓 | Study
// The splayed base uses a quadratic approximation. Slot width is 10 fen.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  length = 18;
  width = 16;
  height = 10;
  splay = 4;
  ear = 4;
  module slice(t) {
    inset = splay*(1-t*t)/2;
    translate([0,0,t*splay]) linear_extrude(0.01) square([length-2*inset,width-2*inset],center=true);
  }
  difference() {
    union() {
      for (i=[0:7]) hull(){ slice(i/8); slice((i+1)/8); }
      translate([0,0,splay]) linear_extrude(height-splay) square([length,width],center=true);
    }
    translate([-length,-5,height-ear]) cube([2*length,10,ear+1]);
  }
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷四 · 枓 — Wikisource transcription · 施之於替木下者，順身開…
// https://zh.wikisource.org/wiki/營造法式/第四卷#:~:text=%E6%96%BD%E4%B9%8B%E6%96%BC%E6%9B%BF%E6%9C%A8%E4%B8%8B%E8%80%85%EF%BC%8C%E9%A0%86%E8%BA%AB%E9%96%8B
// 四庫全書本 · 卷四 — Parallel wording · 施之于替木下者順身開口…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷04#:~:text=%E6%96%BD%E4%B9%8B%E4%BA%8E%E6%9B%BF%E6%9C%A8%E4%B8%8B%E8%80%85%E9%A0%86%E8%BA%AB%E9%96%8B%E5%8F%A3
// CADAL 06051724 · Scan p. 28 — Different block openings, ear shapes and bases. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=28
// NTUT · 03-2-2 — 交互枓(施於替木下者，順身開口兩耳) · Related teaching model. No mesh was copied or measured.
// https://tjhsieh.github.io/yingzaofashi/webgl1/stl_03-2-2.html
