// 睒電窗欞子（三曲） · Curved window bar · 3 bends
// 營造法式 卷六 · 睒電窗
// One bend is interpreted as half a cosine wave. The board is 2 cun across in a 2.7-cun envelope. The drawing suggests smooth curves without defining radii.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  height=30;
  length=height*.87;
  bends=3;
  function x(i)=.35*cos(i*180*bends/32);
  rotate([90,0,0]) linear_extrude(.7)
  polygon(concat([for(i=[0:32])[x(i),length*i/32]],[for(i=[32:-1:0])[2+x(i),length*i/32]]));
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷六 · 睒電窗 — Wikisource transcription · 凡睒電窗刻作四曲或三曲…
// https://zh.wikisource.org/wiki/營造法式/第六卷#:~:text=%E5%87%A1%E7%9D%92%E9%9B%BB%E7%AA%97%E5%88%BB%E4%BD%9C%E5%9B%9B%E6%9B%B2%E6%88%96%E4%B8%89%E6%9B%B2
// 四庫全書本 · 卷六 — Parallel wording · 凡睒電窓刻作四曲或三曲…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷06#:~:text=%E5%87%A1%E7%9D%92%E9%9B%BB%E7%AA%93%E5%88%BB%E4%BD%9C%E5%9B%9B%E6%9B%B2%E6%88%96%E4%B8%89%E6%9B%B2
// CADAL 06051724 · Scan p. 75 — Curved window bars. The wave is a schematic approximation. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=75
