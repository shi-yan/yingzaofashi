// 替木（單枓） • Bearing timber · single block
// 營造法式 卷五 · 柎 | Profile
// Three facets remove 4 fen at each end. The gable extension is excluded.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  length = 96;
  height = 12;
  width = 10;
  facets = 3;
  run = 4;
  rise = 4;
  a = length/2;
  function end_point(i) = [a-(facets-i)*run, rise*pow(i/facets,2)];
  difference() {
    rotate([90,0,0]) linear_extrude(height=width,center=true)
      polygon(concat([for(i=[facets:-1:0]) [-end_point(i)[0],end_point(i)[1]]],
        [for(i=[0:facets]) end_point(i)], [[a,height],[-a,height]]));
  }
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷五 · 柎 — Wikisource transcription · 單枓上用者，其長九十六…
// https://zh.wikisource.org/wiki/營造法式/第五卷#:~:text=%E5%96%AE%E6%9E%93%E4%B8%8A%E7%94%A8%E8%80%85%EF%BC%8C%E5%85%B6%E9%95%B7%E4%B9%9D%E5%8D%81%E5%85%AD
// 四庫全書本 · 卷五 — Parallel wording · 單枓上用者其長九十六分…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷05#:~:text=%E5%96%AE%E6%9E%93%E4%B8%8A%E7%94%A8%E8%80%85%E5%85%B6%E9%95%B7%E4%B9%9D%E5%8D%81%E5%85%AD%E5%88%86
// CADAL 06051724 · Scan p. 5 — Shaping of the bearing timber end. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=5
// NTUT · 24-1 — 造替木之制 · Related teaching model. No mesh was copied or measured.
// https://tjhsieh.github.io/yingzaofashi/webgl1/stl_24-1.html
