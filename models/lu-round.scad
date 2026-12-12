// 圜枓 • Round base block
// 營造法式 卷四 · 枓 | Study
// The splayed base uses a quadratic approximation. Small internal ear returns are omitted. Slot width is 10 fen.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  length = 36;
  width = 36;
  height = 20;
  splay = 8;
  ear = 8;
  module slice(t) {
    inset = splay*(1-t*t)/2;
    translate([0,0,t*splay]) cylinder(d=length-2*inset,h=0.01,$fn=64);
  }
  difference() {
    union() {
      for (i=[0:7]) hull(){ slice(i/8); slice((i+1)/8); }
      translate([0,0,splay]) cylinder(d=length,h=height-splay,$fn=64);
    }
    translate([-length,-5,height-ear]) cube([2*length,10,ear+1]);
    translate([-5,-width,height-ear]) cube([10,2*width,ear+1]);
  }
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷四 · 枓 — Wikisource transcription · 如造圜枓，則面徑三十六…
// https://zh.wikisource.org/wiki/營造法式/第四卷#:~:text=%E5%A6%82%E9%80%A0%E5%9C%9C%E6%9E%93%EF%BC%8C%E5%89%87%E9%9D%A2%E5%BE%91%E4%B8%89%E5%8D%81%E5%85%AD
// 四庫全書本 · 卷四 — Parallel wording · 如造圜枓則面徑三十六分…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷04#:~:text=%E5%A6%82%E9%80%A0%E5%9C%9C%E6%9E%93%E5%89%87%E9%9D%A2%E5%BE%91%E4%B8%89%E5%8D%81%E5%85%AD%E5%88%86
// CADAL 06051724 · Scan p. 28 — Different block openings, ear shapes and bases. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=28
