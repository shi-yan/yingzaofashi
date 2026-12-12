// 牌麵 · Tapered sign face
// 營造法式 卷八 · 牌
// Face thickness assumed. Border and inscription excluded.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  length=50;
  thickness=1;
  k=length/10;
  rotate([90,0,0]) linear_extrude(thickness)
  polygon([[-4.05*k,0],[4.05*k,0],[4*k,length],[-4*k,length]]);
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷八 · 牌 — Wikisource transcription · 牌麵：每長一尺，則廣八…
// https://zh.wikisource.org/wiki/營造法式/第八卷#:~:text=%E7%89%8C%E9%BA%B5%EF%BC%9A%E6%AF%8F%E9%95%B7%E4%B8%80%E5%B0%BA%EF%BC%8C%E5%89%87%E5%BB%A3%E5%85%AB
// 四庫全書本 · 卷八 — Parallel wording · 牌面每長一尺則廣八寸其…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷08#:~:text=%E7%89%8C%E9%9D%A2%E6%AF%8F%E9%95%B7%E4%B8%80%E5%B0%BA%E5%89%87%E5%BB%A3%E5%85%AB%E5%AF%B8%E5%85%B6
// CADAL 06051724 · Scan p. 114 — Sign outline. Carving and frame are excluded. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=114
