// 殿內格子桯 · Palace partition stile
// 營造法式 卷七 · 殿內截間格子
// height = 150 cun. Sample grid height. Plain stock without carved details or joints.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  height=150; // cun
  k=height/10; // count of chi
  cube([.35*k, .16*k, 90]);
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷七 · 殿內截間格子 — Wikisource transcription · 上下桯：長視格眼之高…
// https://zh.wikisource.org/wiki/營造法式/第七卷#:~:text=%E4%B8%8A%E4%B8%8B%E6%A1%AF%EF%BC%9A%E9%95%B7%E8%A6%96%E6%A0%BC%E7%9C%BC%E4%B9%8B%E9%AB%98
// 四庫全書本 · 卷七 — Parallel wording · 上子桯長視格眼之髙…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷07#:~:text=%E4%B8%8A%E5%AD%90%E6%A1%AF%E9%95%B7%E8%A6%96%E6%A0%BC%E7%9C%BC%E4%B9%8B%E9%AB%99
// CADAL 06051724 · Scan p. 88 — Full partition context. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=88
