// 華栱（裏跳減二） • Inner arm · shortened by 2
// 營造法式 卷四 · 栱 | Study
// 4 facets of 4 fen at each end. A 20 × 5 underside seat and two 1-fen cheek cuts receive a crossing arm. Facet slopes, curved recess profiles and seat lengths are interpreted.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  length = 70;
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
// 卷四 · 栱 — Wikisource transcription · 裏跳減長二分。七鋪作以…
// https://zh.wikisource.org/wiki/營造法式/第四卷#:~:text=%E8%A3%8F%E8%B7%B3%E6%B8%9B%E9%95%B7%E4%BA%8C%E5%88%86%E3%80%82%E4%B8%83%E9%8B%AA%E4%BD%9C%E4%BB%A5
// 四庫全書本 · 卷四 — Parallel wording · 裏跳減長二分七鋪作以上…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷04#:~:text=%E8%A3%8F%E8%B7%B3%E6%B8%9B%E9%95%B7%E4%BA%8C%E5%88%86%E4%B8%83%E9%8B%AA%E4%BD%9C%E4%BB%A5%E4%B8%8A
// CADAL 06051724 · Scan p. 18 — Projecting arms and spacer. The recess is curved. The sine profile and exact seat lengths are inferred. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=18
