// 鉤窗子桯 · Window subframe stile
// 營造法式 卷七 · 闌檻鉤窗
// height = 60 cun.  Plain stock without carved details or joints.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  height=60; // cun
  k=height/10; // count of chi
  cube([.3*k, .14*k, height]);
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷七 · 闌檻鉤窗 — Wikisource transcription · 子桯：長視窗高，廣隨逐…
// https://zh.wikisource.org/wiki/營造法式/第七卷#:~:text=%E5%AD%90%E6%A1%AF%EF%BC%9A%E9%95%B7%E8%A6%96%E7%AA%97%E9%AB%98%EF%BC%8C%E5%BB%A3%E9%9A%A8%E9%80%90
// 四庫全書本 · 卷七 — Parallel wording · 子桯長視窓髙廣隨逐扇之…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷07#:~:text=%E5%AD%90%E6%A1%AF%E9%95%B7%E8%A6%96%E7%AA%93%E9%AB%99%E5%BB%A3%E9%9A%A8%E9%80%90%E6%89%87%E4%B9%8B
// CADAL 06051724 · Scan p. 85 — Three window leaves above the railing. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=85
