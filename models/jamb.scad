// 立頰 · Door jamb
// 營造法式 卷六 · 版門
// height = 100 cun.  Plain stock without carved details or joints.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  height=100; // cun
  k=height/10; // count of chi
  cube([.7*k, .3*k, height]);
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷六 · 版門 — Wikisource transcription · 立頰：長同肘版，廣七分…
// https://zh.wikisource.org/wiki/營造法式/第六卷#:~:text=%E7%AB%8B%E9%A0%B0%EF%BC%9A%E9%95%B7%E5%90%8C%E8%82%98%E7%89%88%EF%BC%8C%E5%BB%A3%E4%B8%83%E5%88%86
// 四庫全書本 · 卷六 — Parallel wording · 立頰長同肘版廣七分厚同…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷06#:~:text=%E7%AB%8B%E9%A0%B0%E9%95%B7%E5%90%8C%E8%82%98%E7%89%88%E5%BB%A3%E4%B8%83%E5%88%86%E5%8E%9A%E5%90%8C
// 功限 · Volume 20 — Paired-door components and height bands.
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷20#:~:text=%E9%9B%99%E6%89%87%E7%89%88%E9%96%80%E4%B8%80%E9%96%93%E5%85%A9%E6%89%87
// CADAL 06051724 · Scan p. 70 — Inside of a paired plank door, with horizontal battens. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=70
