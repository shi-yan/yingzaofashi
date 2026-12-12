// 露籬立旌 · Fence post
// 營造法式 卷六 · 露籬
// height = 80 cun. Buried length omitted. Plain stock without carved details or joints.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  height=80; // cun
  k=height/10; // count of chi
  cube([.4*k, .25*k, height]);
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷六 · 露籬 — Wikisource transcription · 立旌：長視高。（每間廣…
// https://zh.wikisource.org/wiki/營造法式/第六卷#:~:text=%E7%AB%8B%E6%97%8C%EF%BC%9A%E9%95%B7%E8%A6%96%E9%AB%98%E3%80%82%EF%BC%88%E6%AF%8F%E9%96%93%E5%BB%A3
// 四庫全書本 · 卷六 — Parallel wording · 立旌長視髙〈每間廣一尺…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷06#:~:text=%E7%AB%8B%E6%97%8C%E9%95%B7%E8%A6%96%E9%AB%99%E3%80%88%E6%AF%8F%E9%96%93%E5%BB%A3%E4%B8%80%E5%B0%BA
