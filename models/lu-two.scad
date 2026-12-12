// 櫨枓（兩耳） • Two-ear base block
// 營造法式 卷四 · 枓 | Study
// The splayed base uses a quadratic approximation. Slot width is 10 fen.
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
  }
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷四 · 枓 — Wikisource transcription · 如不出跳，則順身開口…
// https://zh.wikisource.org/wiki/營造法式/第四卷#:~:text=%E5%A6%82%E4%B8%8D%E5%87%BA%E8%B7%B3%EF%BC%8C%E5%89%87%E9%A0%86%E8%BA%AB%E9%96%8B%E5%8F%A3
// 四庫全書本 · 卷四 — Parallel wording · 如不出跳則順身開口兩耳…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷04#:~:text=%E5%A6%82%E4%B8%8D%E5%87%BA%E8%B7%B3%E5%89%87%E9%A0%86%E8%BA%AB%E9%96%8B%E5%8F%A3%E5%85%A9%E8%80%B3
// CADAL 06051724 · Scan p. 28 — Different block openings, ear shapes and bases. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=28
// NTUT · 03-1-1 — 柱頭用方櫨枓 · Related teaching model. No mesh was copied or measured.
// https://tjhsieh.github.io/yingzaofashi/webgl1/stl_03-1-1.html
