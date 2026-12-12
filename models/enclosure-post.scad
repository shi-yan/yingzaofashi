// 義子 · 望柱 · Railing post
// 營造法式 卷八 · 義子
// Five-chi reference dimensions. Where needed, the example span is ten chi. Profile and joint details excluded.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  height=50;
  bay=100;
  assert(height>=20 && height<=70);
  d=(height-50)/10;
  cube([4+.4*d,4+.4*d,56+11*d]);
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷八 · 義子 — Wikisource transcription · 望柱：如義子高五尺，即…
// https://zh.wikisource.org/wiki/營造法式/第八卷#:~:text=%E6%9C%9B%E6%9F%B1%EF%BC%9A%E5%A6%82%E7%BE%A9%E5%AD%90%E9%AB%98%E4%BA%94%E5%B0%BA%EF%BC%8C%E5%8D%B3
// 四庫全書本 · 卷八 — Parallel wording · 望柱如義子髙五尺即長五…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷08#:~:text=%E6%9C%9B%E6%9F%B1%E5%A6%82%E7%BE%A9%E5%AD%90%E9%AB%99%E4%BA%94%E5%B0%BA%E5%8D%B3%E9%95%B7%E4%BA%94
// CADAL 06051724 · Scan p. 112 — Rails, uprights and lower ornaments. The plain slat option comes from the text. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=112
