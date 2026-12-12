// 殿閣照壁額 · Screen lintel
// 營造法式 卷七 · 殿閣照壁版
// height = 80 cun. Twelve-chi span. Plain stock without carved details or joints.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  height=80; // cun
  k=height/10; // count of chi
  cube([120, .4*k, .7*k]);
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷七 · 殿閣照壁版 — Wikisource transcription · 額：長隨間廣。每高一尺…
// https://zh.wikisource.org/wiki/營造法式/第七卷#:~:text=%E9%A1%8D%EF%BC%9A%E9%95%B7%E9%9A%A8%E9%96%93%E5%BB%A3%E3%80%82%E6%AF%8F%E9%AB%98%E4%B8%80%E5%B0%BA
// 四庫全書本 · 卷七 — Parallel wording · 額長隨間廣每髙一尺則廣…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷07#:~:text=%E9%A1%8D%E9%95%B7%E9%9A%A8%E9%96%93%E5%BB%A3%E6%AF%8F%E9%AB%99%E4%B8%80%E5%B0%BA%E5%89%87%E5%BB%A3
