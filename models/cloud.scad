// 雲栱 · Cloud arm blank
// 營造法式 卷八 · 鉤闌
// height = 40 cun.  Plain stock without carved details or joints.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  height=40; // cun
  k=height/10; // count of chi
  cube([2.7*k, .8*k, 1.35*k]);
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷八 · 鉤闌 — Wikisource transcription · 雲栱：長二寸七分，廣減…
// https://zh.wikisource.org/wiki/營造法式/第八卷#:~:text=%E9%9B%B2%E6%A0%B1%EF%BC%9A%E9%95%B7%E4%BA%8C%E5%AF%B8%E4%B8%83%E5%88%86%EF%BC%8C%E5%BB%A3%E6%B8%9B
// 四庫全書本 · 卷八 — Parallel wording · 雲栱長二寸七分廣減長之…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷08#:~:text=%E9%9B%B2%E6%A0%B1%E9%95%B7%E4%BA%8C%E5%AF%B8%E4%B8%83%E5%88%86%E5%BB%A3%E6%B8%9B%E9%95%B7%E4%B9%8B
// CADAL 06051724 · Scan p. 109 — Double-tier railing with sculpted posts and supports. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=109
