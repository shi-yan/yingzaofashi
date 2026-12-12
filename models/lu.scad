// 櫨枓（柱頭） • Column-head block
// 營造法式 卷四 · 枓 | Study
// The splayed base uses a quadratic approximation. Small internal ear returns are omitted. Slot width is 10 fen.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  length = 32;
  width = 32;
  height = 20;
  splay = 8;
  ear = 8;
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
    translate([-5,-width,height-ear]) cube([10,2*width,ear+1]);
  }
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷四 · 枓 — Wikisource transcription · 一曰櫨枓：施之於柱頭…
// https://zh.wikisource.org/wiki/營造法式/第四卷#:~:text=%E4%B8%80%E6%9B%B0%E6%AB%A8%E6%9E%93%EF%BC%9A%E6%96%BD%E4%B9%8B%E6%96%BC%E6%9F%B1%E9%A0%AD
// 四庫全書本 · 卷四 — Parallel wording · 一曰櫨枓施之於柱頭其長…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷04#:~:text=%E4%B8%80%E6%9B%B0%E6%AB%A8%E6%9E%93%E6%96%BD%E4%B9%8B%E6%96%BC%E6%9F%B1%E9%A0%AD%E5%85%B6%E9%95%B7
// CADAL 06051724 · Scan p. 28 — Different block openings, ear shapes and bases. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=28
// NTUT · 03-1-1 — 柱頭用方櫨枓 · Related teaching model. No mesh was copied or measured.
// https://tjhsieh.github.io/yingzaofashi/webgl1/stl_03-1-1.html
