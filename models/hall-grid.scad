// 堂閣格子桯 · Hall partition stile
// 營造法式 卷七 · 堂閣內截間格子
// height = 100 cun.  Plain stock without carved details or joints.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  height=100; // cun
  k=height/10; // count of chi
  cube([.5*k, .37*k, height]);
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷七 · 堂閣內截間格子 — Wikisource transcription · 桯：長視高，（卯在內…
// https://zh.wikisource.org/wiki/營造法式/第七卷#:~:text=%E6%A1%AF%EF%BC%9A%E9%95%B7%E8%A6%96%E9%AB%98%EF%BC%8C%EF%BC%88%E5%8D%AF%E5%9C%A8%E5%85%A7
// 四庫全書本 · 卷七 — Parallel wording · 桯長視髙〈卯在內〉廣五…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷07#:~:text=%E6%A1%AF%E9%95%B7%E8%A6%96%E9%AB%99%E3%80%88%E5%8D%AF%E5%9C%A8%E5%85%A7%E3%80%89%E5%BB%A3%E4%BA%94
// CADAL 06051724 · Scan p. 86 — Interior partition composition. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=86
