// 重台鉤闌望柱 · Double-tier newel
// 營造法式 卷八 · 鉤闌
// height = 40 cun. Lotus finial not carved. Plain stock without carved details or joints.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  height=40; // cun
  k=height/10; // count of chi
  cube([1.8*k, 1.8*k, 12*k]);
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷八 · 鉤闌 — Wikisource transcription · 重台鉤闌：望柱：長視高…
// https://zh.wikisource.org/wiki/營造法式/第八卷#:~:text=%E9%87%8D%E5%8F%B0%E9%89%A4%E9%97%8C%EF%BC%9A%E6%9C%9B%E6%9F%B1%EF%BC%9A%E9%95%B7%E8%A6%96%E9%AB%98
// 四庫全書本 · 卷八 — Parallel wording · 望柱長視髙每髙一尺則加二寸…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷08#:~:text=%E6%9C%9B%E6%9F%B1%E9%95%B7%E8%A6%96%E9%AB%99%E6%AF%8F%E9%AB%99%E4%B8%80%E5%B0%BA%E5%89%87%E5%8A%A0%E4%BA%8C%E5%AF%B8
// CADAL 06051724 · Scan p. 109 — Double-tier railing with sculpted posts and supports. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=109
