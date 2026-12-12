// 橫鈐 · Horizontal partition rail
// 營造法式 卷六 · 隔截橫鈐立旌
// bay = 100 cun.  Plain stock without carved details or joints.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  bay=100; // cun
  k=bay/10; // count of chi
  cube([bay, .25*k, .35*k]);
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷六 · 隔截橫鈐立旌 — Wikisource transcription · 橫鈐：長同額，廣厚並同…
// https://zh.wikisource.org/wiki/營造法式/第六卷#:~:text=%E6%A9%AB%E9%88%90%EF%BC%9A%E9%95%B7%E5%90%8C%E9%A1%8D%EF%BC%8C%E5%BB%A3%E5%8E%9A%E4%B8%A6%E5%90%8C
// 四庫全書本 · 卷六 — Parallel wording · 横鈐長同額廣厚並同立旌…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷06#:~:text=%E6%A8%AA%E9%88%90%E9%95%B7%E5%90%8C%E9%A1%8D%E5%BB%A3%E5%8E%9A%E4%B8%A6%E5%90%8C%E7%AB%8B%E6%97%8C
