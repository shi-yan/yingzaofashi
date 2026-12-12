// 擗簾竿（方直） · Square curtain rod
// 營造法式 卷七 · 擗簾竿
// height = 100 cun.  Plain stock without carved details or joints.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  height=100; // cun
  k=height/10; // count of chi
  cube([.3*k, .3*k, height]);
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷七 · 擗簾竿 — Wikisource transcription · 擗簾竿：長視高。每高一…
// https://zh.wikisource.org/wiki/營造法式/第七卷#:~:text=%E6%93%97%E7%B0%BE%E7%AB%BF%EF%BC%9A%E9%95%B7%E8%A6%96%E9%AB%98%E3%80%82%E6%AF%8F%E9%AB%98%E4%B8%80
// 四庫全書本 · 卷七 — Parallel wording · 擗竿長視髙…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷07#:~:text=%E6%93%97%E7%AB%BF%E9%95%B7%E8%A6%96%E9%AB%99
