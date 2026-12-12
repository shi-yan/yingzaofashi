// 齊心枓（四耳） • Cross-slot center block
// 營造法式 卷四 · 枓 | Study
// The splayed base uses a quadratic approximation. Small internal ear returns are omitted. Slot width is 10 fen.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  length = 16;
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
// 卷四 · 枓 — Wikisource transcription · 平坐出頭木之下，則十字…
// https://zh.wikisource.org/wiki/營造法式/第四卷#:~:text=%E5%B9%B3%E5%9D%90%E5%87%BA%E9%A0%AD%E6%9C%A8%E4%B9%8B%E4%B8%8B%EF%BC%8C%E5%89%87%E5%8D%81%E5%AD%97
// 四庫全書本 · 卷四 — Parallel wording · 平坐出頭木之下則十字開…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷04#:~:text=%E5%B9%B3%E5%9D%90%E5%87%BA%E9%A0%AD%E6%9C%A8%E4%B9%8B%E4%B8%8B%E5%89%87%E5%8D%81%E5%AD%97%E9%96%8B
// CADAL 06051724 · Scan p. 28 — Different block openings, ear shapes and bases. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=28
// NTUT · 03-3-2 — 齊心枓(平坐出頭木用，十字開口順耳) · Related teaching model. No mesh was copied or measured.
// https://tjhsieh.github.io/yingzaofashi/webgl1/stl_03-3-2.html
