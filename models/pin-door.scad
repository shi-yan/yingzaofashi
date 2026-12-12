// 門簪 · Door pin
// 營造法式 卷六 · 版門
// The head occupies 0.45 cun per chi. The remaining shank keeps the middle third of its height.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  height=100;
  k=height/10;
  scale([k,k,k]) union(){
    cube([.45,.4,.4]);
    translate([.45,0,.4/3]) cube([1.35,.4,.4/3]);
  }
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷六 · 版門 — Wikisource transcription · 門簪：長一寸八分，方四…
// https://zh.wikisource.org/wiki/營造法式/第六卷#:~:text=%E9%96%80%E7%B0%AA%EF%BC%9A%E9%95%B7%E4%B8%80%E5%AF%B8%E5%85%AB%E5%88%86%EF%BC%8C%E6%96%B9%E5%9B%9B
// 四庫全書本 · 卷六 — Parallel wording · 門簮長一寸八分方四分頭…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷06#:~:text=%E9%96%80%E7%B0%AE%E9%95%B7%E4%B8%80%E5%AF%B8%E5%85%AB%E5%88%86%E6%96%B9%E5%9B%9B%E5%88%86%E9%A0%AD
// 功限 · Volume 20 — Paired-door components and height bands.
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷20#:~:text=%E9%9B%99%E6%89%87%E7%89%88%E9%96%80%E4%B8%80%E9%96%93%E5%85%A9%E6%89%87
// CADAL 06051724 · Scan p. 70 — Inside of a paired plank door, with horizontal battens. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=70
