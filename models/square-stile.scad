// 四直方格桯 · Square-lattice stile
// 營造法式 卷七 · 格子門
// height = 100 cun.  Plain stock without carved details or joints.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  height=100; // cun
  k=height/10; // count of chi
  cube([.3*k, .25*k, height]);
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷七 · 格子門 — Wikisource transcription · 桯：長視高，廣三分，厚…
// https://zh.wikisource.org/wiki/營造法式/第七卷#:~:text=%E6%A1%AF%EF%BC%9A%E9%95%B7%E8%A6%96%E9%AB%98%EF%BC%8C%E5%BB%A3%E4%B8%89%E5%88%86%EF%BC%8C%E5%8E%9A
// 四庫全書本 · 卷七 — Parallel wording · 桯長視髙廣三分厚二分五…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷07#:~:text=%E6%A1%AF%E9%95%B7%E8%A6%96%E9%AB%99%E5%BB%A3%E4%B8%89%E5%88%86%E5%8E%9A%E4%BA%8C%E5%88%86%E4%BA%94
// 功限 · Volume 21 — Four leaves in a 110-cun bay with a 100-cun height. This is the double-waist example.
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷21#:~:text=%E5%9B%9B%E7%9B%B4%E6%96%B9%E6%A0%BC%E7%9C%BC%E6%A0%BC%E5%AD%90%E9%96%80%E4%B8%80%E9%96%93%E5%9B%9B%E6%89%87
// CADAL 06051724 · Scan p. 82 — Square openings, paired waist rails and a decorative center band. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=82
