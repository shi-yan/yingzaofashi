// 平盤枓 • Flat bearing block
// 營造法式 卷四 · 枓 | Study
// The splayed base uses a quadratic approximation. This variant has no ears.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  length = 16;
  width = 16;
  height = 6;
  splay = 4;
  ear = 0;
  module slice(t) {
    inset = splay*(1-t*t)/2;
    translate([0,0,t*splay]) linear_extrude(0.01) square([length-2*inset,width-2*inset],center=true);
  }
  difference() {
    union() {
      for (i=[0:7]) hull(){ slice(i/8); slice((i+1)/8); }
      translate([0,0,splay]) linear_extrude(height-splay) square([length,width],center=true);
    }
  }
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷四 · 枓 — Wikisource transcription · 平盤枓，其高六分…
// https://zh.wikisource.org/wiki/營造法式/第四卷#:~:text=%E5%B9%B3%E7%9B%A4%E6%9E%93%EF%BC%8C%E5%85%B6%E9%AB%98%E5%85%AD%E5%88%86
// 四庫全書本 · 卷四 — Parallel wording · 平盤枓其髙六分…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷04#:~:text=%E5%B9%B3%E7%9B%A4%E6%9E%93%E5%85%B6%E9%AB%99%E5%85%AD%E5%88%86
// CADAL 06051724 · Scan p. 28 — Different block openings, ear shapes and bases. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=28
// NTUT · 03-3-2 — 齊心枓(平坐出頭木用，十字開口順耳) · Related teaching model. No mesh was copied or measured. The index reuses this URL for two variants.
// https://tjhsieh.github.io/yingzaofashi/webgl1/stl_03-3-2.html
