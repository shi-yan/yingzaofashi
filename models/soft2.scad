// 軟門桯 · Panel door stile
// 營造法式 卷六 · 軟門
// height = 100 cun. End projections omitted. Plain stock without carved details or joints.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  height=100; // cun
  k=height/10; // count of chi
  cube([.28*k, .28*k, height]);
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷六 · 軟門 — Wikisource transcription · 桯：長同上，（上下各出…
// https://zh.wikisource.org/wiki/營造法式/第六卷#:~:text=%E6%A1%AF%EF%BC%9A%E9%95%B7%E5%90%8C%E4%B8%8A%EF%BC%8C%EF%BC%88%E4%B8%8A%E4%B8%8B%E5%90%84%E5%87%BA
// 四庫全書本 · 卷六 — Parallel wording · 桯長同上〈上下各出二分…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷06#:~:text=%E6%A1%AF%E9%95%B7%E5%90%8C%E4%B8%8A%E3%80%88%E4%B8%8A%E4%B8%8B%E5%90%84%E5%87%BA%E4%BA%8C%E5%88%86
// 功限 · Volume 20 — Panel-door construction alternatives.
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷20#:~:text=%E8%BB%9F%E9%96%80%E4%B8%80%E5%90%88%E4%B8%8A%E4%B8%8B%E5%86%85%E5%A4%96
// CADAL 06051724 · Scan p. 72 — Paneled door frame. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=72
