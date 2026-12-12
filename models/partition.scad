// 槏柱 · Partition post
// 營造法式 卷六 · 截間版帳
// bay = 100 cun. Height assumed at eight chi. Plain stock without carved details or joints.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  bay=100; // cun
  k=bay/10; // count of chi
  cube([.4*k, .4*k, 80]);
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷六 · 截間版帳 — Wikisource transcription · 槏柱：長視高。每間廣一…
// https://zh.wikisource.org/wiki/營造法式/第六卷#:~:text=%E6%A7%8F%E6%9F%B1%EF%BC%9A%E9%95%B7%E8%A6%96%E9%AB%98%E3%80%82%E6%AF%8F%E9%96%93%E5%BB%A3%E4%B8%80
// 四庫全書本 · 卷六 — Parallel wording · 槏柱長視髙每間廣一尺則…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷06#:~:text=%E6%A7%8F%E6%9F%B1%E9%95%B7%E8%A6%96%E9%AB%99%E6%AF%8F%E9%96%93%E5%BB%A3%E4%B8%80%E5%B0%BA%E5%89%87
