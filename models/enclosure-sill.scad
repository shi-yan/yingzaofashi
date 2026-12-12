// 義子 · 地栿 · Railing sill
// 營造法式 卷八 · 義子
// Five-chi reference dimensions. Where needed, the example span is ten chi. Profile and joint details excluded.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  height=50;
  bay=100;
  assert(height>=20 && height<=70);
  d=(height-50)/10;
  cube([bay,4.5+.5*d,6+.6*d]);
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷八 · 義子 — Wikisource transcription · 地栿：皆連梯混，或側麵…
// https://zh.wikisource.org/wiki/營造法式/第八卷#:~:text=%E5%9C%B0%E6%A0%BF%EF%BC%9A%E7%9A%86%E9%80%A3%E6%A2%AF%E6%B7%B7%EF%BC%8C%E6%88%96%E5%81%B4%E9%BA%B5
// 四庫全書本 · 卷八 — Parallel wording · 地栿皆連梯混或側面出線…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷08#:~:text=%E5%9C%B0%E6%A0%BF%E7%9A%86%E9%80%A3%E6%A2%AF%E6%B7%B7%E6%88%96%E5%81%B4%E9%9D%A2%E5%87%BA%E7%B7%9A
// CADAL 06051724 · Scan p. 112 — Rails, uprights and lower ornaments. The plain slat option comes from the text. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=112
