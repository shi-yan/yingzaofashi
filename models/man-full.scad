// 慢栱（足材） • Long upper arm · full depth
// 營造法式 卷四 · 栱 | Study
// 4 facets of 3 fen at each end. The central top slot is 8 fen wide and 10 deep. Facet slopes, curved recess profiles and seat lengths are interpreted.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  length = 92;
  height = 21;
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
          [8+(a-20)*i/16,height-6-3*sin(180*i/16)]],
          [[a-12,height+1]]));
    translate([-4,-6,height-10]) cube([8,12,11]);
  }
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷四 · 栱 — Wikisource transcription · 騎栿及到角則用足材…
// https://zh.wikisource.org/wiki/營造法式/第四卷#:~:text=%E9%A8%8E%E6%A0%BF%E5%8F%8A%E5%88%B0%E8%A7%92%E5%89%87%E7%94%A8%E8%B6%B3%E6%9D%90
// 四庫全書本 · 卷四 — Parallel wording · 騎栿及至角則用足材…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷04#:~:text=%E9%A8%8E%E6%A0%BF%E5%8F%8A%E8%87%B3%E8%A7%92%E5%89%87%E7%94%A8%E8%B6%B3%E6%9D%90
// CADAL 06051724 · Scan p. 20 — Long arms with different joints. Curvature is approximated. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=20
