// 交互枓（四耳） • Cross-slot block
// 營造法式 卷四 · 枓 | Study
// The splayed base uses a quadratic approximation. Small internal ear returns are omitted. Slot width is 10 fen.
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
    translate([-5,-width,height-ear]) cube([10,2*width,ear+1]);
  }
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷四 · 枓 — Wikisource transcription · 二曰交互枓：〈（亦謂之…
// https://zh.wikisource.org/wiki/營造法式/第四卷#:~:text=%E4%BA%8C%E6%9B%B0%E4%BA%A4%E4%BA%92%E6%9E%93%EF%BC%9A%E3%80%88%EF%BC%88%E4%BA%A6%E8%AC%82%E4%B9%8B
// 四庫全書本 · 卷四 — Parallel wording · 二曰交互枓〈亦謂之長開…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷04#:~:text=%E4%BA%8C%E6%9B%B0%E4%BA%A4%E4%BA%92%E6%9E%93%E3%80%88%E4%BA%A6%E8%AC%82%E4%B9%8B%E9%95%B7%E9%96%8B
// CADAL 06051724 · Scan p. 28 — Different block openings, ear shapes and bases. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=28
// NTUT · 03-2-1 — 交互枓(華栱出跳上用，十字開口四耳) · Related teaching model. No mesh was copied or measured.
// https://tjhsieh.github.io/yingzaofashi/webgl1/stl_03-2-1.html
