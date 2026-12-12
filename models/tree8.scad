// 八瓣棵籠柱 · Eight-sided enclosure upright
// 營造法式 卷八 · 棵籠子
// height = 50 cun.  Plain stock without carved details or joints.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  height=50; // cun
  k=height/10; // count of chi
  cube([.7*k, .5*k, height]);
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷八 · 棵籠子 — Wikisource transcription · 如六瓣或八瓣，即廣七分…
// https://zh.wikisource.org/wiki/營造法式/第八卷#:~:text=%E5%A6%82%E5%85%AD%E7%93%A3%E6%88%96%E5%85%AB%E7%93%A3%EF%BC%8C%E5%8D%B3%E5%BB%A3%E4%B8%83%E5%88%86
// 四庫全書本 · 卷八 — Parallel wording · 如六瓣或八瓣即廣七分厚…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷08#:~:text=%E5%A6%82%E5%85%AD%E7%93%A3%E6%88%96%E5%85%AB%E7%93%A3%E5%8D%B3%E5%BB%A3%E4%B8%83%E5%88%86%E5%8E%9A
