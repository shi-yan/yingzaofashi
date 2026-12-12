// 義子 · 欞子（透下串） · Through-rail slat
// 營造法式 卷八 · 義子
// Five-chi reference dimensions. Where needed, the example span is ten chi. Profile and joint details excluded.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  height=50;
  bay=100;
  assert(height>=20 && height<=70);
  d=(height-50)/10;
  cube([2+.2*d,1.2+.1*d,45+9*d]);
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷八 · 義子 — Wikisource transcription · 透下串者長四尺五寸。每…
// https://zh.wikisource.org/wiki/營造法式/第八卷#:~:text=%E9%80%8F%E4%B8%8B%E4%B8%B2%E8%80%85%E9%95%B7%E5%9B%9B%E5%B0%BA%E4%BA%94%E5%AF%B8%E3%80%82%E6%AF%8F
// 四庫全書本 · 卷八 — Parallel wording · 透下串者長四尺五寸每間…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷08#:~:text=%E9%80%8F%E4%B8%8B%E4%B8%B2%E8%80%85%E9%95%B7%E5%9B%9B%E5%B0%BA%E4%BA%94%E5%AF%B8%E6%AF%8F%E9%96%93
// CADAL 06051724 · Scan p. 112 — Rails, uprights and lower ornaments. The plain slat option comes from the text. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=112
