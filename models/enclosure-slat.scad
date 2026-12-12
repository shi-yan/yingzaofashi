// 義子 · 欞子（方直） · Plain railing slat
// 營造法式 卷八 · 義子
// Five-chi reference dimensions. Where needed, the example span is ten chi. Profile and joint details excluded.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  height=50;
  bay=100;
  assert(height>=20 && height<=70);
  d=(height-50)/10;
  cube([2+.2*d,1.2+.1*d,44+9*d]);
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷八 · 義子 — Wikisource transcription · 方直笏頭。（義子首於上…
// https://zh.wikisource.org/wiki/營造法式/第八卷#:~:text=%E6%96%B9%E7%9B%B4%E7%AC%8F%E9%A0%AD%E3%80%82%EF%BC%88%E7%BE%A9%E5%AD%90%E9%A6%96%E6%96%BC%E4%B8%8A
// 四庫全書本 · 卷八 — Parallel wording · 方直笏頭〈義子首於上串…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷08#:~:text=%E6%96%B9%E7%9B%B4%E7%AC%8F%E9%A0%AD%E3%80%88%E7%BE%A9%E5%AD%90%E9%A6%96%E6%96%BC%E4%B8%8A%E4%B8%B2
// CADAL 06051724 · Scan p. 112 — Rails, uprights and lower ornaments. The plain slat option comes from the text. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=112
