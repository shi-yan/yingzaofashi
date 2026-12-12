// 版欞 · Flat window bar
// 營造法式 卷六 · 版欞窗
// height = 50 cun.  Plain stock without carved details or joints.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  height=50; // cun
  k=height/10; // count of chi
  cube([2, 0.7, 8.7*k]);
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷六 · 版欞窗 — Wikisource transcription · 版欞：每窗高一尺則長八…
// https://zh.wikisource.org/wiki/營造法式/第六卷#:~:text=%E7%89%88%E6%AC%9E%EF%BC%9A%E6%AF%8F%E7%AA%97%E9%AB%98%E4%B8%80%E5%B0%BA%E5%89%87%E9%95%B7%E5%85%AB
// 四庫全書本 · 卷六 — Parallel wording · 版櫺每窓髙一尺則長八寸…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷06#:~:text=%E7%89%88%E6%AB%BA%E6%AF%8F%E7%AA%93%E9%AB%99%E4%B8%80%E5%B0%BA%E5%89%87%E9%95%B7%E5%85%AB%E5%AF%B8
// 功限 · Volume 20 — Five-chi window in a ten-chi bay.
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷20#:~:text=%E7%89%88%E6%AB%BA%E7%89%95%E4%B8%80%E5%9D%90
