// 鬥八藻井（輪廓） · Caisson · three tiers
// 營造法式 卷八 · 鬥八藻井
// Three unconnected envelopes. Clear openings measured across flats, following volume 21. The walls are schematic. Bracket supports, ceilings and ornament omitted.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  wall=2;
  module ring(d,h,sides){
   rotate([0,0,180/sides]) difference(){
     cylinder(d=(d+2*wall)/cos(180/sides),h=h,$fn=sides);
     translate([0,0,-1]) cylinder(d=d/cos(180/sides),h=h+2,$fn=sides);
   }
  }
  ring(80,16,4);
  translate([0,0,16]) ring(64,22,8);
  translate([0,0,38]) ring(42,15,8);
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷八 · 鬥八藻井 — Wikisource transcription · 造鬥八藻井之製：共高五…
// https://zh.wikisource.org/wiki/營造法式/第八卷#:~:text=%E9%80%A0%E9%AC%A5%E5%85%AB%E8%97%BB%E4%BA%95%E4%B9%8B%E8%A3%BD%EF%BC%9A%E5%85%B1%E9%AB%98%E4%BA%94
// 四庫全書本 · 卷八 — Parallel wording · 造鬭八藻井之制共髙五尺…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷08#:~:text=%E9%80%A0%E9%AC%AD%E5%85%AB%E8%97%BB%E4%BA%95%E4%B9%8B%E5%88%B6%E5%85%B1%E9%AB%99%E4%BA%94%E5%B0%BA
// 功限 · Volume 21 — 80, 64 and 42 cun are inside dimensions. The tiers rise 16, 22 and 15 cun.
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷21#:~:text=%E4%B8%8B%E9%AC%AD%E5%9B%9B%E6%96%B9%E4%BA%95%E5%86%85%E6%96%B9%E5%85%AB%E5%B0%BA
