// 破子欞 · Triangular window bar
// 營造法式 卷六 · 破子欞窗
// Six-chi window. The bar has a 2 to 1 triangular section. End tenons omitted.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  height=60;
  k=height/10;
  linear_extrude(height=9.8*k) polygon([[0,0],[.56*k,0],[.28*k,.28*k]]);
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷六 · 破子欞窗 — Wikisource transcription · 破子欞：每窗高一尺，則…
// https://zh.wikisource.org/wiki/營造法式/第六卷#:~:text=%E7%A0%B4%E5%AD%90%E6%AC%9E%EF%BC%9A%E6%AF%8F%E7%AA%97%E9%AB%98%E4%B8%80%E5%B0%BA%EF%BC%8C%E5%89%87
// 四庫全書本 · 卷六 — Parallel wording · 破子櫺每窓髙一尺則長九…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷06#:~:text=%E7%A0%B4%E5%AD%90%E6%AB%BA%E6%AF%8F%E7%AA%93%E9%AB%99%E4%B8%80%E5%B0%BA%E5%89%87%E9%95%B7%E4%B9%9D
// 功限 · Volume 20 — A five-chi example. The model uses six chi.
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷20#:~:text=%E7%A0%B4%E5%AD%90%E6%AB%BA%E7%89%95%E4%B8%80%E5%9D%90
