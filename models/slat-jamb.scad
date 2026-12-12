// 版欞窗立頰 · Window jamb
// 營造法式 卷六 · 版欞窗
// height = 50 cun.  Plain stock without carved details or joints.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  height=50; // cun
  k=height/10; // count of chi
  cube([k, 2+.15*(k-5), height]);
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷六 · 版欞窗 — Wikisource transcription · 立頰：長視窗之高，廣同…
// https://zh.wikisource.org/wiki/營造法式/第六卷#:~:text=%E7%AB%8B%E9%A0%B0%EF%BC%9A%E9%95%B7%E8%A6%96%E7%AA%97%E4%B9%8B%E9%AB%98%EF%BC%8C%E5%BB%A3%E5%90%8C
// 四庫全書本 · 卷六 — Parallel wording · 立頰長視窓之髙廣同串…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷06#:~:text=%E7%AB%8B%E9%A0%B0%E9%95%B7%E8%A6%96%E7%AA%93%E4%B9%8B%E9%AB%99%E5%BB%A3%E5%90%8C%E4%B8%B2
// 功限 · Volume 20 — Five-chi window in a ten-chi bay.
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷20#:~:text=%E7%89%88%E6%AB%BA%E7%89%95%E4%B8%80%E5%9D%90
