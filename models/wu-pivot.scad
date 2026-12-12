// 烏頭門肘 · Gate pivot stile
// 營造法式 卷六 · 烏頭門
// height = 100 cun.  Plain stock without carved details or joints.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  height=100; // cun
  k=height/10; // count of chi
  cube([.5*k, .33*k, height]);
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷六 · 烏頭門 — Wikisource transcription · 肘：長視高。每門高一尺…
// https://zh.wikisource.org/wiki/營造法式/第六卷#:~:text=%E8%82%98%EF%BC%9A%E9%95%B7%E8%A6%96%E9%AB%98%E3%80%82%E6%AF%8F%E9%96%80%E9%AB%98%E4%B8%80%E5%B0%BA
// 四庫全書本 · 卷六 — Parallel wording · 肘長視髙每門髙一尺廣五…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷06#:~:text=%E8%82%98%E9%95%B7%E8%A6%96%E9%AB%99%E6%AF%8F%E9%96%80%E9%AB%99%E4%B8%80%E5%B0%BA%E5%BB%A3%E4%BA%94
// 功限 · Volume 20 — Paired gate and double waist.
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷20#:~:text=%E7%83%8F%E9%A0%AD%E9%96%80%E4%B8%80%E5%9D%90%E9%9B%99%E6%89%87
// CADAL 06051724 · Scan p. 71 — Open upper and paneled lower gate registers. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=71
