// 截間屏風桯 · Screen stile
// 營造法式 卷六 · 照壁屏風骨
// height = 100 cun.  Plain stock without carved details or joints.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  height=100; // cun
  k=height/10; // count of chi
  cube([.4*k, .16*k, height]);
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷六 · 照壁屏風骨 — Wikisource transcription · 截間屏風骨：桯：長視高…
// https://zh.wikisource.org/wiki/營造法式/第六卷#:~:text=%E6%88%AA%E9%96%93%E5%B1%8F%E9%A2%A8%E9%AA%A8%EF%BC%9A%E6%A1%AF%EF%BC%9A%E9%95%B7%E8%A6%96%E9%AB%98
// 四庫全書本 · 卷六 — Parallel wording · 桯長視髙其廣四分厚一分六釐…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷06#:~:text=%E6%A1%AF%E9%95%B7%E8%A6%96%E9%AB%99%E5%85%B6%E5%BB%A3%E5%9B%9B%E5%88%86%E5%8E%9A%E4%B8%80%E5%88%86%E5%85%AD%E9%87%90
