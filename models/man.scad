// 慢栱 • Long upper arm
// 營造法式 卷四 · 栱 | Study
// 4 facets of 3 fen at each end. The central top slot is 8 fen wide and 10 deep. Facet slopes, curved recess profiles and seat lengths are interpreted.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  length = 92;
  height = 15;
  width = 10;
  facets = 4;
  run = 3;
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
          [8+(a-20)*i/16,height-0-3*sin(180*i/16)]],
          [[a-12,height+1]]));
    translate([-4,-6,height-10]) cube([8,12,11]);
  }
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷四 · 栱 — Wikisource transcription · 五曰慢栱：〈（或謂之腎…
// https://zh.wikisource.org/wiki/營造法式/第四卷#:~:text=%E4%BA%94%E6%9B%B0%E6%85%A2%E6%A0%B1%EF%BC%9A%E3%80%88%EF%BC%88%E6%88%96%E8%AC%82%E4%B9%8B%E8%85%8E
// 四庫全書本 · 卷四 — Parallel wording · 五曰慢栱〈或謂之腎栱…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷04#:~:text=%E4%BA%94%E6%9B%B0%E6%85%A2%E6%A0%B1%E3%80%88%E6%88%96%E8%AC%82%E4%B9%8B%E8%85%8E%E6%A0%B1
// CADAL 06051724 · Scan p. 20 — Long arms with different joints. Curvature is approximated. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=20
// NTUT · 02-5 — 慢栱 · Related teaching model. No mesh was copied or measured.
// https://tjhsieh.github.io/yingzaofashi/webgl1/stl_02-5.html
