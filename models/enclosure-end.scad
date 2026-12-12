// 義子 · 馬銜木 · End stile
// 營造法式 卷八 · 義子
// Five-chi reference dimensions. Where needed, the example span is ten chi. Profile and joint details excluded.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  height=50;
  bay=100;
  assert(height>=20 && height<=70);
  d=(height-50)/10;
  cube([3.5+.4*d,2+.2*d,height]);
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷八 · 義子 — Wikisource transcription · 馬銜木：（破瓣同欞…
// https://zh.wikisource.org/wiki/營造法式/第八卷#:~:text=%E9%A6%AC%E9%8A%9C%E6%9C%A8%EF%BC%9A%EF%BC%88%E7%A0%B4%E7%93%A3%E5%90%8C%E6%AC%9E
// 四庫全書本 · 卷八 — Parallel wording · 馬銜木〈破瓣同櫺〉長隨…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷08#:~:text=%E9%A6%AC%E9%8A%9C%E6%9C%A8%E3%80%88%E7%A0%B4%E7%93%A3%E5%90%8C%E6%AB%BA%E3%80%89%E9%95%B7%E9%9A%A8
// CADAL 06051724 · Scan p. 112 — Rails, uprights and lower ornaments. The plain slat option comes from the text. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=112
