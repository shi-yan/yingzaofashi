// 竹網木貼 · Screen batten
// 營造法式 卷七 · 護殿閣簷竹網木貼
// bay = 100 cun. Fixed section. Plain stock without carved details or joints.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  bay=100; // cun
  k=bay/10; // count of chi
  cube([bay, 0.6, 2]);
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷七 · 護殿閣簷竹網木貼 — Wikisource transcription · 竹雀眼網上下木貼之製…
// https://zh.wikisource.org/wiki/營造法式/第七卷#:~:text=%E7%AB%B9%E9%9B%80%E7%9C%BC%E7%B6%B2%E4%B8%8A%E4%B8%8B%E6%9C%A8%E8%B2%BC%E4%B9%8B%E8%A3%BD
// 四庫全書本 · 卷七 — Parallel wording · 竹雀眼網上下木貼之制長…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷07#:~:text=%E7%AB%B9%E9%9B%80%E7%9C%BC%E7%B6%B2%E4%B8%8A%E4%B8%8B%E6%9C%A8%E8%B2%BC%E4%B9%8B%E5%88%B6%E9%95%B7
