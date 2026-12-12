// 華栱（兩卷頭） • Double-ended projecting arm
// 營造法式 卷四 · 栱 | Study
// 4 facets of 4 fen at each end. A 20 × 5 underside seat and two 1-fen cheek cuts receive a crossing arm. Facet slopes, curved recess profiles and seat lengths are interpreted.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  length = 72;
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
// 卷四 · 栱 — Wikisource transcription · 兩卷頭者，其長七十二分…
// https://zh.wikisource.org/wiki/營造法式/第四卷#:~:text=%E5%85%A9%E5%8D%B7%E9%A0%AD%E8%80%85%EF%BC%8C%E5%85%B6%E9%95%B7%E4%B8%83%E5%8D%81%E4%BA%8C%E5%88%86
// 四庫全書本 · 卷四 — Parallel wording · 兩卷頭者其長七十二分…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷04#:~:text=%E5%85%A9%E5%8D%B7%E9%A0%AD%E8%80%85%E5%85%B6%E9%95%B7%E4%B8%83%E5%8D%81%E4%BA%8C%E5%88%86
// CADAL 06051724 · Scan p. 18 — Projecting arms and spacer. The recess is curved. The sine profile and exact seat lengths are inferred. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=18
// NTUT · 02-1-1 — 華栱(兩卷頭) · Related teaching model. No mesh was copied or measured.
// https://tjhsieh.github.io/yingzaofashi/webgl1/stl_02-1-1.html
