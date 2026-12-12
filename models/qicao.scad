// 騎槽檐栱 • Spanning eaves arm
// 營造法式 卷四 · 栱 | Study
// 4 facets of 4 fen at each end. A 20 × 5 underside seat and two 1-fen cheek cuts receive a crossing arm. Facet slopes, curved recess profiles and seat lengths are interpreted. Length assumes one extra 30-fen step.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  length = 102;
  height = 21;
  width = 10;
  facets = 4;
  run = 4;
  rise = 9;
  a = length/2;
  function end_point(i) = [a-(facets-i)*run, rise*pow(i/facets,2)];
  difference() {
    rotate([90,0,0]) linear_extrude(height=width,center=true)
      polygon(concat([for(i=[facets:-1:0]) [-end_point(i)[0],end_point(i)[1]]],
        [for(i=[0:facets]) end_point(i)], [[a,height],[-a,height]]));
    for(side=[0,1]) mirror([side,0,0])
      rotate([90,0,0]) linear_extrude(height=width+2,center=true)
        polygon(concat([[8,height+1]], [for(i=[0:16])
          [8+(a-20)*i/16,height-6-3*sin(180*i/16)]],
          [[a-12,height+1]]));
    translate([-10,-6,-1]) cube([20,12,6]);
    for(y=[-6,4]) translate([-5,y,5]) cube([10,2,10]);
  }
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷四 · 栱 — Wikisource transcription · 騎槽檐栱，皆隨所出之跳…
// https://zh.wikisource.org/wiki/營造法式/第四卷#:~:text=%E9%A8%8E%E6%A7%BD%E6%AA%90%E6%A0%B1%EF%BC%8C%E7%9A%86%E9%9A%A8%E6%89%80%E5%87%BA%E4%B9%8B%E8%B7%B3
// 四庫全書本 · 卷四 — Parallel wording · 騎槽擔栱皆隨所出之跳加…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷04#:~:text=%E9%A8%8E%E6%A7%BD%E6%93%94%E6%A0%B1%E7%9A%86%E9%9A%A8%E6%89%80%E5%87%BA%E4%B9%8B%E8%B7%B3%E5%8A%A0
// CADAL 06051724 · Scan p. 4 — Five arm profiles and the faceted cuts at the tips. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=4
// NTUT · 02-1-2 — 華栱(騎槽檐栱) · Related teaching model. No mesh was copied or measured.
// https://tjhsieh.github.io/yingzaofashi/webgl1/stl_02-1-2.html
