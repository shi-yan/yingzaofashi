// 井亭柱 · Pavilion post
// 營造法式 卷八 · 井亭子
// height = 110 cun.  Plain stock without carved details or joints.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  height=110; // cun
  k=height/10; // count of chi
  cube([.4*k, .4*k, height]);
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷八 · 井亭子 — Wikisource transcription · 柱：長視高。每高一尺，則方四分…
// https://zh.wikisource.org/wiki/營造法式/第八卷#:~:text=%E6%9F%B1%EF%BC%9A%E9%95%B7%E8%A6%96%E9%AB%98%E3%80%82%E6%AF%8F%E9%AB%98%E4%B8%80%E5%B0%BA%EF%BC%8C%E5%89%87%E6%96%B9%E5%9B%9B%E5%88%86
// 四庫全書本 · 卷八 — Parallel wording · 柱長視髙每髙一尺則方四…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷08#:~:text=%E6%9F%B1%E9%95%B7%E8%A6%96%E9%AB%99%E6%AF%8F%E9%AB%99%E4%B8%80%E5%B0%BA%E5%89%87%E6%96%B9%E5%9B%9B
