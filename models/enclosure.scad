// 義子（柱間） · Interior railing bay
// 營造法式 卷八 · 義子
// 27 slats in a 10-chi opening. Three longer slats are placed at the center and edges by assumption. Plain heads replace the decorated ones in the plate. Rails and slats are fused for display.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  height=50;
  bay=100;
  d=(height-50)/10;
  n=27+2*(bay-100)/10;
  assert(height>=20 && height<=70 && n==floor(n));
  w=2+.2*d;
  end=3.5+.4*d;
  spacing=(bay-2*end)/n;
  rail=3+.3*d;
  base=height-(44+9*d);
  for(x=[0,bay-end]) translate([x,0,0]) cube([end,2+.2*d,height]);
  for(i=[0:n-1]){
    through=i==0 || i==floor(n/2) || i==n-1;
    extra=through?1:0;
    translate([end+(i+.5)*spacing-w/2,.4+.05*d,base-extra])
      cube([w,1.2+.1*d,height-base+extra]);
  }
  for(z=[base-rail/2,height-.15*height-rail])
    translate([0,0,z]) cube([bay,2+.2*d,rail]);
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷八 · 義子 — Wikisource transcription · 造義子之製：高二尺至七…
// https://zh.wikisource.org/wiki/營造法式/第八卷#:~:text=%E9%80%A0%E7%BE%A9%E5%AD%90%E4%B9%8B%E8%A3%BD%EF%BC%9A%E9%AB%98%E4%BA%8C%E5%B0%BA%E8%87%B3%E4%B8%83
// 四庫全書本 · 卷八 — Parallel wording · 造義子之制髙二尺至七尺…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷08#:~:text=%E9%80%A0%E7%BE%A9%E5%AD%90%E4%B9%8B%E5%88%B6%E9%AB%99%E4%BA%8C%E5%B0%BA%E8%87%B3%E4%B8%83%E5%B0%BA
// CADAL 06051724 · Scan p. 112 — Rails, uprights and lower ornaments. The plain slat option comes from the text. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=112
