// 肘版（10尺門） · Door pivot board · 10 chi
// 營造法式 卷六 · 版門
// height = 100 cun. Pivot projections excluded. Plain stock without carved details or joints.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  height=100; // cun
  k=height/10; // count of chi
  cube([min(15,k), 0.3*k, height]);
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷六 · 版門 — Wikisource transcription · 肘版：長視門高。（別留…
// https://zh.wikisource.org/wiki/營造法式/第六卷#:~:text=%E8%82%98%E7%89%88%EF%BC%9A%E9%95%B7%E8%A6%96%E9%96%80%E9%AB%98%E3%80%82%EF%BC%88%E5%88%A5%E7%95%99
// 四庫全書本 · 卷六 — Parallel wording · 肘版長視門髙〈别留出上…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷06#:~:text=%E8%82%98%E7%89%88%E9%95%B7%E8%A6%96%E9%96%80%E9%AB%99%E3%80%88%E5%88%AB%E7%95%99%E5%87%BA%E4%B8%8A
// 功限 · Volume 20 — Paired-door components and height bands.
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷20#:~:text=%E9%9B%99%E6%89%87%E7%89%88%E9%96%80%E4%B8%80%E9%96%93%E5%85%A9%E6%89%87
// CADAL 06051724 · Scan p. 70 — Inside of a paired plank door, with horizontal battens. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=70
