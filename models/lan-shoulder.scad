// 闌額（卷殺） • Lintel · tapered shoulders
// 營造法式 卷五 · 闌額 | Study
// 180 fen between centers. Four 8-fen facets reduce a 20-fen thickness to 10 at the ends. Flat tenon length and facet slopes assumed.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  span=180;
  tenon=10;
  function edge(i)=[span/2-tenon-i*8,10-5*pow(1-i/4,2)];
  quarter=concat([[span/2,5]],[for(i=[0:4])edge(i)]);
  linear_extrude(height=30) polygon(concat(quarter,
   [for(i=[5:-1:0]) [-quarter[i].x,quarter[i].y]],
   [for(p=quarter) -p],
   [for(i=[5:-1:0]) [quarter[i].x,-quarter[i].y]]));
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷五 · 闌額 — Wikisource transcription · 兩肩用中以四瓣卷殺，每…
// https://zh.wikisource.org/wiki/營造法式/第五卷#:~:text=%E5%85%A9%E8%82%A9%E7%94%A8%E4%B8%AD%E4%BB%A5%E5%9B%9B%E7%93%A3%E5%8D%B7%E6%AE%BA%EF%BC%8C%E6%AF%8F
// 四庫全書本 · 卷五 — Parallel wording · 兩肩各以四瓣卷殺每瓣長八分…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷05#:~:text=%E5%85%A9%E8%82%A9%E5%90%84%E4%BB%A5%E5%9B%9B%E7%93%A3%E5%8D%B7%E6%AE%BA%E6%AF%8F%E7%93%A3%E9%95%B7%E5%85%AB%E5%88%86
// CADAL 06051724 · Scan p. 7 — Shoulder reduction at the post. The taper is approximated only in the shaped specimen. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=7
// NTUT · 20-1-1 — 造闌額之制 · Related teaching model. No mesh was copied or measured.
// https://tjhsieh.github.io/yingzaofashi/webgl1/stl_20-1-1.html
