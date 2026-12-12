// 惹草版 · Floral blank
// 營造法式 卷七 · 垂魚惹草
// length = 50 cun.  Plain stock without carved details or joints.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  length=50; // cun
  k=length/10; // count of chi
  cube([7*k, .25*k, length]);
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷七 · 垂魚惹草 — Wikisource transcription · 惹草版：每長一尺則廣七…
// https://zh.wikisource.org/wiki/營造法式/第七卷#:~:text=%E6%83%B9%E8%8D%89%E7%89%88%EF%BC%9A%E6%AF%8F%E9%95%B7%E4%B8%80%E5%B0%BA%E5%89%87%E5%BB%A3%E4%B8%83
// 四庫全書本 · 卷七 — Parallel wording · 惹草版每長一尺則廣七寸…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷07#:~:text=%E6%83%B9%E8%8D%89%E7%89%88%E6%AF%8F%E9%95%B7%E4%B8%80%E5%B0%BA%E5%89%87%E5%BB%A3%E4%B8%83%E5%AF%B8
// CADAL 06051724 · Scan p. 89 — Gable ornament outlines. The model is the uncarved stock. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=89
