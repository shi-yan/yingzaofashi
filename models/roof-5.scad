// 舉折（10椽） • Palace roof · 10 rafter spans
// 營造法式 卷五 · 舉折 | Layout
// Section diagram, not a timber. Equal bays with a total depth of 300 cun. Rise is one third of depth. Each successive purlin drops below the line to the eave by half the last correction. Ribbon thickness is illustrative.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  depth=300*cun/fen;
  rise=depth/3;
  steps=5;
  function z(i)= i==0 ? rise : i==steps ? 0 :
    z(i-1)*(steps-i)/(steps-i+1)-rise/10/pow(2,i-1);
  line=[for(i=[-steps:steps]) [i*depth/(2*steps),z(abs(i))]];
  rotate([90,0,0]) linear_extrude(height=12)
    polygon(concat(line,[for(i=[2*steps:-1:0]) line[i]-[0,8]]));
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷五 · 舉折 — Wikisource transcription · 折屋之法：以舉高尺丈每…
// https://zh.wikisource.org/wiki/營造法式/第五卷#:~:text=%E6%8A%98%E5%B1%8B%E4%B9%8B%E6%B3%95%EF%BC%9A%E4%BB%A5%E8%88%89%E9%AB%98%E5%B0%BA%E4%B8%88%E6%AF%8F
// 四庫全書本 · 卷五 — Parallel wording · 折屋之法以舉髙尺丈每尺…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷05#:~:text=%E6%8A%98%E5%B1%8B%E4%B9%8B%E6%B3%95%E4%BB%A5%E8%88%89%E9%AB%99%E5%B0%BA%E4%B8%88%E6%AF%8F%E5%B0%BA
// 卷五 · 舉屋之法 — Palace ridge rise uses one third of the total depth.
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷05#:~:text=%E8%88%89%E5%B1%8B%E4%B9%8B%E6%B3%95
// CADAL 06051724 · Scan p. 48 — Roof section for visual context. The calculation uses volume 5. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=48
// NTUT · 26 — 舉折之制 · Related teaching model. No mesh was copied or measured.
// https://tjhsieh.github.io/yingzaofashi/webgl1/stl_26.html
