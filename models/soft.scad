// 軟門肘 · Panel door pivot stile
// 營造法式 卷六 · 軟門
// height = 100 cun.  Plain stock without carved details or joints.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  height=100; // cun
  k=height/10; // count of chi
  cube([.5*k, .28*k, height]);
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷六 · 軟門 — Wikisource transcription · 攏桯內外用牙頭護縫軟門…
// https://zh.wikisource.org/wiki/營造法式/第六卷#:~:text=%E6%94%8F%E6%A1%AF%E5%85%A7%E5%A4%96%E7%94%A8%E7%89%99%E9%A0%AD%E8%AD%B7%E7%B8%AB%E8%BB%9F%E9%96%80
// 四庫全書本 · 卷六 — Parallel wording · 攏桯内外用牙頭䕶縫軟門…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷06#:~:text=%E6%94%8F%E6%A1%AF%E5%86%85%E5%A4%96%E7%94%A8%E7%89%99%E9%A0%AD%E4%95%B6%E7%B8%AB%E8%BB%9F%E9%96%80
// 功限 · Volume 20 — Panel-door construction alternatives.
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷20#:~:text=%E8%BB%9F%E9%96%80%E4%B8%80%E5%90%88%E4%B8%8A%E4%B8%8B%E5%86%85%E5%A4%96
// CADAL 06051724 · Scan p. 72 — Paneled door frame. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=72
