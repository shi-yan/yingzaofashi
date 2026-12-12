// 條桱（方格） · Square-grid muntin
// 營造法式 卷七 · 格子門
// height = 100 cun. Span assumed at 24 cun. Plain stock without carved details or joints.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  height=100; // cun
  k=height/10; // count of chi
  cube([0.1*k, .08*k, 24]);
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷七 · 格子門 — Wikisource transcription · 其條桱皆廣一分，厚八厘…
// https://zh.wikisource.org/wiki/營造法式/第七卷#:~:text=%E5%85%B6%E6%A2%9D%E6%A1%B1%E7%9A%86%E5%BB%A3%E4%B8%80%E5%88%86%EF%BC%8C%E5%8E%9A%E5%85%AB%E5%8E%98
// 四庫全書本 · 卷七 — Parallel wording · 其條桱皆廣一分厚八釐…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷07#:~:text=%E5%85%B6%E6%A2%9D%E6%A1%B1%E7%9A%86%E5%BB%A3%E4%B8%80%E5%88%86%E5%8E%9A%E5%85%AB%E9%87%90
// 功限 · Volume 21 — Four leaves in a 110-cun bay with a 100-cun height. This is the double-waist example.
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷21#:~:text=%E5%9B%9B%E7%9B%B4%E6%96%B9%E6%A0%BC%E7%9C%BC%E6%A0%BC%E5%AD%90%E9%96%80%E4%B8%80%E9%96%93%E5%9B%9B%E6%89%87
// CADAL 06051724 · Scan p. 82 — Square openings, paired waist rails and a decorative center band. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=82
