// 佛道帳車槽 · Shrine base rail
// 營造法式 卷九 · 佛道帳
// base height = 45 cun. Sample length. Plain stock without carved details or joints.
// Dimensions in cun. One chi equals ten cun.
cun=1;
module part(){
  base_height=45; // cun
  k=base_height/10; // count of chi
  cube([100, .8*k, k]);
}
scale([cun,cun,cun]) part();

// Reference links (source passages and comparisons)
// 卷九 · 佛道帳 — Wikisource transcription · 車槽：長同上，〈（每面…
// https://zh.wikisource.org/wiki/營造法式/第九卷#:~:text=%E8%BB%8A%E6%A7%BD%EF%BC%9A%E9%95%B7%E5%90%8C%E4%B8%8A%EF%BC%8C%E3%80%88%EF%BC%88%E6%AF%8F%E9%9D%A2
// 四庫全書本 · 卷九 — Parallel wording · 車槽長同上〈每面減三寸…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷09#:~:text=%E8%BB%8A%E6%A7%BD%E9%95%B7%E5%90%8C%E4%B8%8A%E3%80%88%E6%AF%8F%E9%9D%A2%E6%B8%9B%E4%B8%89%E5%AF%B8
// 功限 · Volume 22 — The 45-cun base governs these members.
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷22#:~:text=%E4%BD%9B%E9%81%93%E5%B8%B3%E4%B8%80%E5%9D%90
// CADAL 06051724 · Scan p. 116 — Shrine base context, without a dimensioned detail of this piece. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=116
