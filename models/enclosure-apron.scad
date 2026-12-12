// 義子 · 地霞 · Lower apron blank
// 營造法式 卷八 · 義子
// Five-chi reference dimensions. Where needed, the example span is ten chi. Profile and joint details excluded.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  height=50;
  bay=100;
  assert(height>=20 && height<=70);
  d=(height-50)/10;
  cube([15+3*d,1.2+.2*d,5+d]);
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷八 · 義子 — Wikisource transcription · 地霞：長一尺五寸，廣五…
// https://zh.wikisource.org/wiki/營造法式/第八卷#:~:text=%E5%9C%B0%E9%9C%9E%EF%BC%9A%E9%95%B7%E4%B8%80%E5%B0%BA%E4%BA%94%E5%AF%B8%EF%BC%8C%E5%BB%A3%E4%BA%94
// 四庫全書本 · 卷八 — Parallel wording · 地霞長一尺五寸廣五寸厚…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷08#:~:text=%E5%9C%B0%E9%9C%9E%E9%95%B7%E4%B8%80%E5%B0%BA%E4%BA%94%E5%AF%B8%E5%BB%A3%E4%BA%94%E5%AF%B8%E5%8E%9A
// CADAL 06051724 · Scan p. 112 — Rails, uprights and lower ornaments. The plain slat option comes from the text. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=112
