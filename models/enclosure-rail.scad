// 義子 · 上下串 · Horizontal railing rail
// 營造法式 卷八 · 義子
// Five-chi reference dimensions. Where needed, the example span is ten chi. Profile and joint details excluded.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  height=50;
  bay=100;
  assert(height>=20 && height<=70);
  d=(height-50)/10;
  cube([bay,2+.2*d,3+.3*d]);
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷八 · 義子 — Wikisource transcription · 上下串：其製度有三：一…
// https://zh.wikisource.org/wiki/營造法式/第八卷#:~:text=%E4%B8%8A%E4%B8%8B%E4%B8%B2%EF%BC%9A%E5%85%B6%E8%A3%BD%E5%BA%A6%E6%9C%89%E4%B8%89%EF%BC%9A%E4%B8%80
// 四庫全書本 · 卷八 — Parallel wording · 上下串其制度有三一曰側…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷08#:~:text=%E4%B8%8A%E4%B8%8B%E4%B8%B2%E5%85%B6%E5%88%B6%E5%BA%A6%E6%9C%89%E4%B8%89%E4%B8%80%E6%9B%B0%E5%81%B4
// CADAL 06051724 · Scan p. 112 — Rails, uprights and lower ornaments. The plain slat option comes from the text. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=112
