// 壁帳柱 · Wall shrine post
// 營造法式 卷十 · 壁帳
// bay = 100 cun. Illustrative bay and height. Plain stock without carved details or joints.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  bay=100; // cun
  k=bay/10; // count of chi
  cube([.38*k, .38*k, 140]);
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷十 · 壁帳 — Wikisource transcription · 帳柱：長視高。每間廣一…
// https://zh.wikisource.org/wiki/營造法式/第十卷#:~:text=%E5%B8%B3%E6%9F%B1%EF%BC%9A%E9%95%B7%E8%A6%96%E9%AB%98%E3%80%82%E6%AF%8F%E9%96%93%E5%BB%A3%E4%B8%80
// 四庫全書本 · 卷十 — Parallel wording · 帳柱見視髙…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷10#:~:text=%E5%B8%B3%E6%9F%B1%E8%A6%8B%E8%A6%96%E9%AB%99
// 功限 · Volume 22 — The work example is 110 × 150 cun. The sample uses another bay.
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷22#:~:text=%E5%A3%81%E5%B8%B3%E4%B8%80%E9%96%93
