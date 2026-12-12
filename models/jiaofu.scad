// 交栿枓 • Beam bearing block
// 營造法式 卷四 · 枓 | Study
// The splayed base uses a quadratic approximation. Slot and lower tiers are inferred.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  length = 24;
  width = 18;
  height = 12;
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
    translate([-5,-width,height-ear]) cube([10,2*width,ear+1]);
  }
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷四 · 枓 — Wikisource transcription · 交栿枓，於梁栿頭橫用之…
// https://zh.wikisource.org/wiki/營造法式/第四卷#:~:text=%E4%BA%A4%E6%A0%BF%E6%9E%93%EF%BC%8C%E6%96%BC%E6%A2%81%E6%A0%BF%E9%A0%AD%E6%A9%AB%E7%94%A8%E4%B9%8B
// 四庫全書本 · 卷四 — Parallel wording · 交栿枓於梁栿頭横用之如…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷04#:~:text=%E4%BA%A4%E6%A0%BF%E6%9E%93%E6%96%BC%E6%A2%81%E6%A0%BF%E9%A0%AD%E6%A8%AA%E7%94%A8%E4%B9%8B%E5%A6%82
// CADAL 06051724 · Scan p. 28 — Different block openings, ear shapes and bases. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=28
// NTUT · 03-2-3 — 交互枓(屋內梁栿下用者，謂之交栿枓) · Related teaching model. No mesh was copied or measured.
// https://tjhsieh.github.io/yingzaofashi/webgl1/stl_03-2-3.html
