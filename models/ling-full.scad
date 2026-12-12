// 令栱（足材） • Crowning arm · full depth
// 營造法式 卷四 · 栱 | Study
// 5 facets of 4 fen at each end. The central top slot is 8 fen wide and 10 deep. Facet slopes, curved recess profiles and seat lengths are interpreted.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  length = 72;
  height = 21;
  width = 10;
  facets = 5;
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
    translate([-4,-6,height-10]) cube([8,12,11]);
  }
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷四 · 栱 — Wikisource transcription · 裏跳騎栿，則用足材…
// https://zh.wikisource.org/wiki/營造法式/第四卷#:~:text=%E8%A3%8F%E8%B7%B3%E9%A8%8E%E6%A0%BF%EF%BC%8C%E5%89%87%E7%94%A8%E8%B6%B3%E6%9D%90
// 四庫全書本 · 卷四 — Parallel wording · 裏跳騎栿則用足材…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷04#:~:text=%E8%A3%8F%E8%B7%B3%E9%A8%8E%E6%A0%BF%E5%89%87%E7%94%A8%E8%B6%B3%E6%9D%90
// CADAL 06051724 · Scan p. 21 — Crowning-arm outlines. Mortise and facet variants differ. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=21
