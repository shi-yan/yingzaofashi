// 斗栱（首跳） • First projection · joint study
// 營造法式 卷四 · 總鋪作次序 | Assembly
// Nine pieces at nominal fit. Both arms start 12 fen above the base. The 8-fen waist enters the wall arm. Bearing centers at ±25 and ±30 fen are interpreted. The outer blocks overhang their seats by 1 fen per end. Upper ties, projecting heads and ear returns are omitted.
// One exported unit = one cun (寸). Set cun to your conversion factor.
cun = 1;
fen = 0.4 * cun;
module part() {
  module lu() {
    length = 32;
    width = 32;
    height = 20;
    splay = 8;
    ear = 8;
    module slice(t) {
      inset = splay*(1-t*t)/2;
      translate([0,0,t*splay]) linear_extrude(0.01) square([length-2*inset,width-2*inset],center=true);
    }
    difference() {
      union() {
        for (i=[0:7]) hull(){ slice(i/8); slice((i+1)/8); }
        translate([0,0,splay]) linear_extrude(height-splay) square([length,width],center=true);
      }
      translate([-length,-5,height-ear]) cube([2*length,10,ear+1]);
      translate([-5,-width,height-ear]) cube([10,2*width,ear+1]);
    }
  }
  
  module nidao() {
    length = 62;
    height = 15;
    width = 10;
    facets = 4;
    run = 3.5;
    rise = 9;
    a = length/2;
    function end_point(i) = [a-(facets-i)*run, rise*pow(i/facets,2)];
    difference() {
      rotate([90,0,0]) linear_extrude(height=width,center=true)
        polygon(concat([for(i=[facets:-1:0]) [-end_point(i)[0],end_point(i)[1]]],
          [for(i=[0:facets]) end_point(i)], [[a,height],[-a,height]]));
      for(side=[0,1]) mirror([side,0,0])
        rotate([90,0,0]) linear_extrude(height=width+2,center=true)
          polygon(concat([[8,height+1]], [for(i=[0:16])
            [8+(a-20)*i/16,height-0-3*sin(180*i/16)]],
            [[a-12,height+1]]));
      translate([-4,-6,height-10]) cube([8,12,11]);
    }
  }
  
  module hua() {
    length = 72;
    height = 21;
    width = 10;
    facets = 4;
    run = 4;
    rise = 9;
    a = length/2;
    function end_point(i) = [a-(facets-i)*run, rise*pow(i/facets,2)];
    difference() {
      rotate([90,0,0]) linear_extrude(height=width,center=true)
        polygon(concat([for(i=[facets:-1:0]) [-end_point(i)[0],end_point(i)[1]]],
          [for(i=[0:facets]) end_point(i)], [[a,height],[-a,height]]));
      for(side=[0,1]) mirror([side,0,0])
        rotate([90,0,0]) linear_extrude(height=width+2,center=true)
          polygon(concat([[8,height+1]], [for(i=[0:16])
            [8+(a-20)*i/16,height-6-3*sin(180*i/16)]],
            [[a-12,height+1]]));
      translate([-10,-6,-1]) cube([20,12,6]);
      for(y=[-6,4]) translate([-5,y,5]) cube([10,2,10]);
    }
  }
  
  module san() {
    length = 16;
    width = 14;
    height = 10;
    splay = 4;
    ear = 4;
    module slice(t) {
      inset = splay*(1-t*t)/2;
      translate([0,0,t*splay]) linear_extrude(0.01) square([length-2*inset,width-2*inset],center=true);
    }
    difference() {
      union() {
        for (i=[0:7]) hull(){ slice(i/8); slice((i+1)/8); }
        translate([0,0,splay]) linear_extrude(height-splay) square([length,width],center=true);
      }
      translate([-5,-width,height-ear]) cube([10,2*width,ear+1]);
    }
  }
  
  module jiao() {
    length = 18;
    width = 16;
    height = 10;
    splay = 4;
    ear = 4;
    module slice(t) {
      inset = splay*(1-t*t)/2;
      translate([0,0,t*splay]) linear_extrude(0.01) square([length-2*inset,width-2*inset],center=true);
    }
    difference() {
      union() {
        for (i=[0:7]) hull(){ slice(i/8); slice((i+1)/8); }
        translate([0,0,splay]) linear_extrude(height-splay) square([length,width],center=true);
      }
      translate([-length,-5,height-ear]) cube([2*length,10,ear+1]);
      translate([-5,-width,height-ear]) cube([10,2*width,ear+1]);
    }
  }
  
  module ling() {
    length = 72;
    height = 15;
    width = 10;
    facets = 5;
    run = 4;
    rise = 9;
    a = length/2;
    function end_point(i) = [a-(facets-i)*run, rise*pow(i/facets,2)];
    difference() {
      rotate([90,0,0]) linear_extrude(height=width,center=true)
        polygon(concat([for(i=[facets:-1:0]) [-end_point(i)[0],end_point(i)[1]]],
          [for(i=[0:facets]) end_point(i)], [[a,height],[-a,height]]));
      for(side=[0,1]) mirror([side,0,0])
        rotate([90,0,0]) linear_extrude(height=width+2,center=true)
          polygon(concat([[8,height+1]], [for(i=[0:16])
            [8+(a-20)*i/16,height-0-3*sin(180*i/16)]],
            [[a-12,height+1]]));
      translate([-4,-6,height-10]) cube([8,12,11]);
    }
  }
  
  // Increase gap to separate the layers in fen.
  gap = 0;
  translate([0,0,0+0*gap]) rotate([0,0,0]) lu();
  translate([0,0,12+1*gap]) rotate([0,0,90]) nidao();
  translate([0,0,12+2*gap]) rotate([0,0,0]) hua();
  translate([0,-25,27+3*gap]) rotate([0,0,0]) san();
  translate([-30,0,33+3*gap]) rotate([0,0,0]) jiao();
  translate([-30,0,39+4*gap]) rotate([0,0,90]) ling();
  translate([0,25,27+3*gap]) rotate([0,0,0]) san();
  translate([30,0,33+3*gap]) rotate([0,0,0]) jiao();
  translate([30,0,39+4*gap]) rotate([0,0,90]) ling();
}
scale([fen,fen,fen]) part();

// Reference links (source passages and comparisons)
// 卷四 · 總鋪作次序 — Wikisource transcription · 凡鋪作自柱頭上櫨枓口內…
// https://zh.wikisource.org/wiki/營造法式/第四卷#:~:text=%E5%87%A1%E9%8B%AA%E4%BD%9C%E8%87%AA%E6%9F%B1%E9%A0%AD%E4%B8%8A%E6%AB%A8%E6%9E%93%E5%8F%A3%E5%85%A7
// 四庫全書本 · 卷四 — Parallel wording · 凡鋪作自柱頭上櫨枓口内…
// https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷04#:~:text=%E5%87%A1%E9%8B%AA%E4%BD%9C%E8%87%AA%E6%9F%B1%E9%A0%AD%E4%B8%8A%E6%AB%A8%E6%9E%93%E5%8F%A3%E5%86%85
// Component · 櫨枓（柱頭） — Column-head block
// https://zh.wikisource.org/wiki/營造法式/第四卷#:~:text=%E4%B8%80%E6%9B%B0%E6%AB%A8%E6%9E%93%EF%BC%9A%E6%96%BD%E4%B9%8B%E6%96%BC%E6%9F%B1%E9%A0%AD
// Component · 泥道栱 — Wall-line arm
// https://zh.wikisource.org/wiki/營造法式/第四卷#:~:text=%E4%BA%8C%E6%9B%B0%E6%B3%A5%E9%81%93%E6%A0%B1%EF%BC%9A%E5%85%B6%E9%95%B7%E5%85%AD%E5%8D%81%E4%BA%8C
// Component · 華栱（兩卷頭） — Double-ended projecting arm
// https://zh.wikisource.org/wiki/營造法式/第四卷#:~:text=%E5%85%A9%E5%8D%B7%E9%A0%AD%E8%80%85%EF%BC%8C%E5%85%B6%E9%95%B7%E4%B8%83%E5%8D%81%E4%BA%8C%E5%88%86
// Component · 散枓 — Arm-end block
// https://zh.wikisource.org/wiki/營造法式/第四卷#:~:text=%E5%9B%9B%E6%9B%B0%E6%95%A3%E6%9E%93%EF%BC%9A%E3%80%88%EF%BC%88%E4%BA%A6%E8%AC%82%E4%B9%8B%E5%B0%8F
// Component · 交互枓（四耳） — Cross-slot block
// https://zh.wikisource.org/wiki/營造法式/第四卷#:~:text=%E4%BA%8C%E6%9B%B0%E4%BA%A4%E4%BA%92%E6%9E%93%EF%BC%9A%E3%80%88%EF%BC%88%E4%BA%A6%E8%AC%82%E4%B9%8B
// Component · 令栱 — Crowning arm
// https://zh.wikisource.org/wiki/營造法式/第四卷#:~:text=%E5%9B%9B%E6%9B%B0%E4%BB%A4%E6%A0%B1%EF%BC%9A%E3%80%88%EF%BC%88%E6%88%96%E8%AC%82%E4%B9%8B%E5%96%AE
// CADAL 06051724 · Scan p. 22 — Crossing of the two arms. The model seats them together but omits some joint details. Visual comparison only.
// https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu?page=22
