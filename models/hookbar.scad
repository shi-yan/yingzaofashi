// 鉤窗條桱 · Window muntin
// 營造法式 卷七 · 闌檻鉤窗
// height = 60 cun. Illustrative length. Plain stock without carved details or joints.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  height=60; // cun
  k=height/10; // count of chi
  cube([.14*k, .12*k, 40]);
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷七 · 闌檻鉤窗 — Wikisource transcription · 條桱：廣一分四厘，厚一…
// https://zh.wikisource.org/wiki/營造法式/第七卷#:~:text=%E6%A2%9D%E6%A1%B1%EF%BC%9A%E5%BB%A3%E4%B8%80%E5%88%86%E5%9B%9B%E5%8E%98%EF%BC%8C%E5%8E%9A%E4%B8%80
// 四庫全書本 · 卷七 — Parallel wording · 條桱廣一分四釐厚一分二…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷07#:~:text=%E6%A2%9D%E6%A1%B1%E5%BB%A3%E4%B8%80%E5%88%86%E5%9B%9B%E9%87%90%E5%8E%9A%E4%B8%80%E5%88%86%E4%BA%8C
// CADAL 06051724 · Scan p. 85 — Three window leaves above the railing. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=85
