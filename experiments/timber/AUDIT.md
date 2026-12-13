# Timber model audit

This checks selected reference examples and local citation coverage. An entry with a citation can still have incorrect geometry. No chapter is counted as complete.

Regenerate from the project root with `node assets/scripts/audit-traditions.mjs > experiments/timber/AUDIT.md`. Run `node experiments/timber/check-qing.mjs` separately for geometric checks.

## Reference checks

| Result | Example | Observation |
|---|---|---|
| Pass | [Song IV](https://zh.wikisource.org/zh-hant/營造法式/第四卷) grade 1, Studio and Atlas width × thickness in cun | Expected 9 × 6 × 9 × 6, measured 9 × 6 × 9 × 6 |
| Pass | [Song IV](https://zh.wikisource.org/zh-hant/營造法式/第四卷) grade 2, Studio and Atlas width × thickness in cun | Expected 8.25 × 5.5 × 8.25 × 5.5, measured 8.25 × 5.5 × 8.25 × 5.5 |
| Pass | [Song IV](https://zh.wikisource.org/zh-hant/營造法式/第四卷) grade 3, Studio and Atlas width × thickness in cun | Expected 7.5 × 5 × 7.5 × 5, measured 7.5 × 5 × 7.5 × 5 |
| Pass | [Song IV](https://zh.wikisource.org/zh-hant/營造法式/第四卷) grade 4, Studio and Atlas width × thickness in cun | Expected 7.2 × 4.8 × 7.2 × 4.8, measured 7.2 × 4.8 × 7.2 × 4.8 |
| Pass | [Song IV](https://zh.wikisource.org/zh-hant/營造法式/第四卷) grade 5, Studio and Atlas width × thickness in cun | Expected 6.6 × 4.3999999999999995 × 6.6 × 4.3999999999999995, measured 6.6 × 4.4 × 6.6 × 4.4 |
| Pass | [Song IV](https://zh.wikisource.org/zh-hant/營造法式/第四卷) grade 6, Studio and Atlas width × thickness in cun | Expected 6 × 4 × 6 × 4, measured 6 × 4 × 6 × 4 |
| Pass | [Song IV](https://zh.wikisource.org/zh-hant/營造法式/第四卷) grade 7, Studio and Atlas width × thickness in cun | Expected 5.25 × 3.5 × 5.25 × 3.5, measured 5.25 × 3.5 × 5.25 × 3.5 |
| Pass | [Song IV](https://zh.wikisource.org/zh-hant/營造法式/第四卷) grade 8, Studio and Atlas width × thickness in cun | Expected 4.5 × 3 × 4.5 × 3, measured 4.5 × 3 × 4.5 × 3 |
| Pass | [Song XIV](https://zh.wikisource.org/zh-hant/營造法式/第十四卷) grade 1 beam and arm borders and clear bands in chi | Expected 0.12 × 0.08 × 0.06 × 0.04, measured 0.12 × 0.08 × 0.06 × 0.04 |
| Pass | [Song XIV](https://zh.wikisource.org/zh-hant/營造法式/第十四卷) grade 2 beam and arm borders and clear bands in chi | Expected 0.11000000000000001 × 0.07333333333333333 × 0.05500000000000001 × 0.03666666666666667, measured 0.11 × 0.07333 × 0.055 × 0.03667 |
| Pass | [Song XIV](https://zh.wikisource.org/zh-hant/營造法式/第十四卷) grade 3 beam and arm borders and clear bands in chi | Expected 0.1 × 0.06666666666666667 × 0.05 × 0.03333333333333333, measured 0.1 × 0.06667 × 0.05 × 0.03333 |
| Pass | [Song XIV](https://zh.wikisource.org/zh-hant/營造法式/第十四卷) grade 4 beam and arm borders and clear bands in chi | Expected 0.096 × 0.064 × 0.048 × 0.032, measured 0.096 × 0.064 × 0.048 × 0.032 |
| Pass | [Song XIV](https://zh.wikisource.org/zh-hant/營造法式/第十四卷) grade 5 beam and arm borders and clear bands in chi | Expected 0.088 × 0.058666666666666666 × 0.044 × 0.029333333333333333, measured 0.088 × 0.05867 × 0.044 × 0.02933 |
| Pass | [Song XIV](https://zh.wikisource.org/zh-hant/營造法式/第十四卷) grade 6 beam and arm borders and clear bands in chi | Expected 0.08 × 0.05333333333333334 × 0.04 × 0.02666666666666667, measured 0.08 × 0.05333 × 0.04 × 0.02667 |
| Pass | [Song XIV](https://zh.wikisource.org/zh-hant/營造法式/第十四卷) grade 7 beam and arm borders and clear bands in chi | Expected 0.06999999999999999 × 0.04666666666666666 × 0.034999999999999996 × 0.02333333333333333, measured 0.07 × 0.04667 × 0.035 × 0.02333 |
| Pass | [Song XIV](https://zh.wikisource.org/zh-hant/營造法式/第十四卷) grade 8 beam and arm borders and clear bands in chi | Expected 0.06 × 0.04 × 0.03 × 0.02, measured 0.06 × 0.04 × 0.03 × 0.02 |
| Pass | [Qing 59](https://www.shidianguji.com/zh/book/JZ001/chapter/1l6pcecnq6jvs) 單昂 貼金油 in qian per set at 1, 2½, 5 and 6 cun | Expected 1.08 × 6.78 × 27.2 × 39.06, measured 1.08 × 6.78 × 27.2 × 39.06 |
| Pass | Qing gilding schedule exclusions | No extrapolation to other assemblies, ink finishes or intermediate sizes |
| Pass | Song Atlas paired passage keys | 214 entries, missing none |
| Pass | [Qing 1](https://www.shidianguji.com/book/JZ001/chapter/1l6pcc0ho8sv7) clear eave shaft height × diameter in chi | Expected 14.2 × 1.5, measured 14.2 × 1.5 |
| Pass | [Qing 1](https://www.shidianguji.com/book/JZ001/chapter/1l6pcc0ho8sv7) central bay 大額枋 in chi | Expected 17.75 × 1.5 × 1.3, measured 17.75 × 1.5 × 1.3 |
| Pass | [Qing 1](https://www.shidianguji.com/book/JZ001/chapter/1l6pcc0ho8sv7) central bay 小額枋 in chi | Expected 17.75 × 1 × 0.8, measured 17.75 × 1 × 0.8 |
| Pass | [Qing 1](https://www.shidianguji.com/book/JZ001/chapter/1l6pcc0ho8sv7) central bay 由額墊板 in chi | Expected 17.75 × 0.5 × 0.25, measured 17.75 × 0.5 × 0.25 |
| Pass | [Qing 1](https://www.shidianguji.com/book/JZ001/chapter/1l6pcc0ho8sv7) central bay 平板枋 in chi | Expected 19.25 × 0.5 × 0.75, measured 19.25 × 0.5 × 0.75 |
| Pass | [Qing 29](https://www.shidianguji.com/book/JZ001/chapter/1l6pcd59bpn37) 十八斗 and 廂拱 per 單翹重昂平身科 | Expected 6 × 2, measured 6 × 2 |
| Pass | [Qing 1](https://www.shidianguji.com/book/JZ001/chapter/1l6pcc0ho8sv7) inner column height and ceiling board height × thickness in chi | Expected 21.37 × 0.75 × 0.25, measured 21.37 × 0.75 × 0.25 |
| Pass | [Qing 28](https://www.shidianguji.com/book/JZ001/chapter/1l6pcd335gumn) 平身科 block length × depth × height in doukou | Expected 3 × 3 × 2, measured 3 × 3 × 2 |
| Pass | [Qing 28](https://www.shidianguji.com/book/JZ001/chapter/1l6pcd335hjwv) 柱頭科 block length × depth × height in doukou | Expected 4 × 3 × 2, measured 4 × 3 × 2 |
| Pass | [Qing 22](https://www.shidianguji.com/book/JZ001/chapter/1l6pccxcmrmdr) 抹角梁 length × height × thickness in chi | Expected 7.29 × 1.08 × 0.9, measured 7.29 × 1.08 × 0.9 |
| Pass | [Qing 22](https://www.shidianguji.com/book/JZ001/chapter/1l6pccxcmrmdr) 交金墩 length × height × thickness in chi | Expected 2.1 × 0.4 × 0.7, measured 2.1 × 0.4 × 0.7 |
| Pass | [Qing 22](https://www.shidianguji.com/book/JZ001/chapter/1l6pccxcmrmdr) 花梁頭 length × height × thickness in chi | Expected 2.94 × 0.9 × 0.9, measured 2.94 × 0.9 × 0.9 |
| Pass | [Qing 22](https://www.shidianguji.com/book/JZ001/chapter/1l6pccxcmrmdr) 枕頭木 length × height × thickness in chi | Expected 2.29 × 0.52 × 0.21, measured 2.29 × 0.52 × 0.21 |
| Pass | [Qing 22](https://www.shidianguji.com/book/JZ001/chapter/1l6pccxcmrmdr) 瓦口 projected span × section height × thickness in chi | Expected 14.8 × 0.1 × 0.05, measured 14.8 × 0.1 × 0.05 |
| Pass | [Qing 22](https://www.shidianguji.com/book/JZ001/chapter/1l6pccxcmrmdr) eave post height × diameter in chi | Expected 8 × 0.7, measured 8 × 0.7 |
| Pass | [Qing 8](https://www.shidianguji.com/book/7483498839458971659/chapter/1kvwjd6a4rodl) eave post height × diameter in chi | Expected 9.6 × 0.84, measured 9.6 × 0.84 |
| Pass | [Qing 23](https://www.shidianguji.com/zh/book/JZ001/chapter/1l6pccxcnf5e7) long and short beam lengths in chi | Expected 8.71 × 5, measured 8.71 × 5 |

36 checks, 0 failures. Grade 7 follows the stated section dimensions. The Atlas notes a conflicting gloss.

## Known gaps outside those checks

- [Song XIV](https://zh.wikisource.org/zh-hant/營造法式/第十四卷) supplies border ratios and colour combinations. The flowers, layout on cut faces and display swatches are interpretations.
- [Qing 59](https://www.shidianguji.com/zh/book/JZ001/chapter/1l6pcecnq6jvs) supplies single-ang bracket quantities. [Court manual VII](https://www.shidianguji.com/zh/book/JZ002/chapter/1l6pcau43a2w8) also lists painted beam work. The scrolling designs, placement on other frames and RGB values remain illustrative.
- [Qing 3](https://www.shidianguji.com/book/SDZJ0559/chapter/1kf9m79y8uq6i) describes raised corner rafters. The attached gallery cut follows modeled roof coverage. Historical bearing and water drainage remain unresolved.

## Chapter review map

This is a manually maintained index of review priorities by volume. Only the examples above are tested against pinned numbers. D = selected documented rule, R = reconstruction, I = illustrative, ? = unreviewed, — = outside this check. These labels do not certify a whole chapter.

### [Song contents](https://zh.wikisource.org/zh-hant/營造法式)

| Volumes | Scope | Parts | Dimensions | Assembly | Appearance | Next review |
|---|---|---|---|---|---|---|
| 1–2 | Terminology | ? | — | — | — | Resolve aliases against the Atlas |
| 3 | Groundwork and stone | I | ? | ? | ? | Check base profiles |
| 4–5 | Structural timber | D | D | R | I | Test joints beyond grade sections |
| 6–11 | Joinery and fittings | R | R | R | I | Trace doors, lattice and rails to plates |
| 12 | Carving | ? | ? | ? | ? | Inventory carved ornament |
| 13 | Tiling and plaster | I | R | R | I | Check courses and wall build-up |
| 14 | Polychromy | D | D | — | R | Check additional schemes and member placement |
| 15 | Brickwork | ? | ? | ? | ? | Review bonds and gauges |
| 16–25 | Labour | — | — | — | — | Labour accounting outside Studio |
| 26–28 | Materials and nails | ? | ? | ? | ? | Compare material quantities separately |
| 29 | General and stone plates | ? | ? | ? | ? | Locate measured matches |
| 30–31 | Timber plates | ? | ? | ? | ? | Compare exploded assemblies plate by plate |
| 32 | Fittings plates | ? | ? | ? | ? | Check opening patterns |
| 33–34 | Paint plates | ? | ? | ? | I | Trace individual motifs to plates |

### [Qing contents](https://www.shidianguji.com/book/JZ001/chapter/1l6pcbymea5gj)

| Volumes | Scope | Parts | Dimensions | Assembly | Appearance | Next review |
|---|---|---|---|---|---|---|
| 1 | Hall | D | D | R | I | Check all supports and enclosure heights |
| 2–3 | Gables and corners | R | R | R | I | Review corner bearings and valleys |
| 4–6 | Upper floors and returns | ? | ? | ? | ? | Compare floor framing and turns |
| 7 | Nine purlins | ? | ? | ? | ? | Separate from volume 1 |
| 8 | Eight purlins | D | D | R | I | Check remaining beam sizes |
| 9–13 | Other frames and passages | ? | ? | ? | ? | Establish reference grids |
| 14–18 | Storeyed buildings | ? | ? | ? | ? | Verify each floor transition |
| 19–20 | Storehouses | ? | ? | ? | ? | Identify missing members |
| 21 | Gate | D | R | R | I | Check door joinery |
| 22–23 | Square and round pavilions | D | D | R | I | Test roof seating and apex framing |
| 24–27 | Minor works | D | R | R | I | Verify each purlin arrangement |
| 28–29 | Bracket assemblies | D | D | R | I | Expand checks beyond base blocks |
| 30–40 | Bracket size tables | ? | ? | ? | ? | Cross-check all eleven modules |
| 41 | Fittings | ? | ? | ? | ? | Check screens against measured bays |
| 42–47 | Stone, tile, arches and earth | ? | ? | ? | ? | Verify masonry and tile courses |
| 48–55 | Material allowances | — | — | — | — | Compare quantities separately |
| 56–58 | Oils and painting | ? | ? | ? | ? | Review surface preparation and beam schedules |
| 59 | Bracket painting | D | — | — | R | Extend single-ang schedule to other sets |
| 60 | Papering | ? | ? | ? | ? | Inventory finishes |
| 61–74 | Labour | — | — | — | — | Labour accounting outside Studio |


## Qing evidence by preset

Each row counts distinct part names per layer. Labels describe individual claims, not complete members.

| Preset | Documented | Derived | Reconstructed | Illustrative |
|---|---:|---:|---:|---:|
| enclosedHexagon | 0 | 6 | 62 | 8 |
| imperial | 8 | 21 | 60 | 3 |
| hexagon | 0 | 6 | 55 | 8 |
| octagon | 0 | 6 | 54 | 3 |
| mainTower | 8 | 21 | 72 | 8 |
| pavilion | 0 | 5 | 23 | 3 |
| square | 8 | 21 | 57 | 3 |
| residence | 0 | 6 | 32 | 2 |
| minor | 0 | 2 | 27 | 0 |
| curved | 0 | 2 | 23 | 0 |
| front | 0 | 2 | 29 | 0 |
| doublePorch | 0 | 2 | 29 | 0 |
| eight | 0 | 2 | 27 | 0 |
| gate | 0 | 2 | 16 | 1 |
| passage | 0 | 2 | 31 | 4 |
| wing | 0 | 2 | 35 | 4 |
| gardenWalk | 0 | 3 | 37 | 4 |
| storehouse | 0 | 2 | 33 | 2 |
| round | 0 | 4 | 20 | 3 |
| gateTower | 8 | 20 | 44 | 5 |
| lookout | 8 | 21 | 63 | 6 |
| vault | 0 | 2 | 31 | 2 |
| tower | 8 | 21 | 73 | 8 |

## Review queue

Qing part names with reconstructed or illustrative claims, ordered by number of affected presets.

- 連檐 (23 presets, e.g. enclosedHexagon, imperial)
- 筒瓦 (23 presets, e.g. enclosedHexagon, imperial)
- 台明 (23 presets, e.g. enclosedHexagon, imperial)
- 柱礎 (23 presets, e.g. enclosedHexagon, imperial)
- 瓦當 (23 presets, e.g. enclosedHexagon, imperial)
- 踏步 (22 presets, e.g. enclosedHexagon, imperial)
- 檐枋 (18 presets, e.g. enclosedHexagon, hexagon)
- 邊梃 (18 presets, e.g. enclosedHexagon, imperial)
- 抹頭 (18 presets, e.g. enclosedHexagon, imperial)
- 隔扇 (18 presets, e.g. enclosedHexagon, imperial)
- 裙板 (18 presets, e.g. enclosedHexagon, imperial)
- 窗紙 (18 presets, e.g. enclosedHexagon, imperial)
- 欞 (18 presets, e.g. enclosedHexagon, imperial)
- 椽 (18 presets, e.g. imperial, mainTower)
- 瓦面 (18 presets, e.g. imperial, mainTower)
- 柱箍 (17 presets, e.g. enclosedHexagon, imperial)
- 彩畫 (17 presets, e.g. enclosedHexagon, imperial)
- 山牆 (17 presets, e.g. imperial, mainTower)
- 瓜柱 (16 presets, e.g. imperial, mainTower)
- 博風板 (16 presets, e.g. mainTower, residence)
- 脊桁 (15 presets, e.g. imperial, mainTower)
- 正脊 (15 presets, e.g. imperial, mainTower)
- 椽頭 (14 presets, e.g. enclosedHexagon, imperial)
- 望板 (14 presets, e.g. enclosedHexagon, imperial)
- 三架梁 (14 presets, e.g. imperial, mainTower)
- 檐桁 (13 presets, e.g. enclosedHexagon, hexagon)
- 檻牆 (13 presets, e.g. enclosedHexagon, mainTower)
- 平板枋 (12 presets, e.g. enclosedHexagon, imperial)
- 正心枋 (12 presets, e.g. enclosedHexagon, imperial)
- 金桁 (12 presets, e.g. enclosedHexagon, hexagon)
- 金柱 (12 presets, e.g. imperial, mainTower)
- 山尖 (12 presets, e.g. residence, minor)
- 垂脊 (11 presets, e.g. enclosedHexagon, imperial)
- 墊拱板 (9 presets, e.g. enclosedHexagon, imperial)
- 挑檐枋 (9 presets, e.g. enclosedHexagon, imperial)
- 挑檐桁 (9 presets, e.g. enclosedHexagon, imperial)
- 頭昂 (9 presets, e.g. enclosedHexagon, imperial)
- 二昂 (9 presets, e.g. enclosedHexagon, imperial)
- 螞蚱頭 (9 presets, e.g. enclosedHexagon, imperial)
- 撐頭木 (9 presets, e.g. enclosedHexagon, imperial)
- 桁碗 (9 presets, e.g. enclosedHexagon, imperial)
- 桁 (9 presets, e.g. imperial, mainTower)
- 墊板 (9 presets, e.g. pavilion, minor)
- 大斗 (8 presets, e.g. enclosedHexagon, imperial)
- 單翹 (8 presets, e.g. enclosedHexagon, imperial)
- 十八斗 (8 presets, e.g. enclosedHexagon, imperial)
- 正心瓜拱 (8 presets, e.g. enclosedHexagon, imperial)
- 槽升 (8 presets, e.g. enclosedHexagon, imperial)
- 正心萬拱 (8 presets, e.g. enclosedHexagon, imperial)
- 單才瓜拱 (8 presets, e.g. enclosedHexagon, imperial)
- 三才升 (8 presets, e.g. enclosedHexagon, imperial)
- 單才萬拱 (8 presets, e.g. enclosedHexagon, imperial)
- 廂拱 (8 presets, e.g. enclosedHexagon, imperial)
- 脊筒 (8 presets, e.g. imperial, mainTower)
- 正吻 (8 presets, e.g. imperial, mainTower)
- 檐椽 (7 presets, e.g. enclosedHexagon, hexagon)
- 五架梁 (7 presets, e.g. imperial, mainTower)
- 角梁 (7 presets, e.g. imperial, mainTower)
- 由戧 (6 presets, e.g. enclosedHexagon, hexagon)
- 雷公柱 (6 presets, e.g. enclosedHexagon, hexagon)
- 寶頂 (6 presets, e.g. enclosedHexagon, hexagon)
- 桃尖梁 (6 presets, e.g. imperial, mainTower)
- 山花 (6 presets, e.g. mainTower, passage)
- 脊瓜柱 (6 presets, e.g. minor, front)
- 金枋 (5 presets, e.g. enclosedHexagon, hexagon)
- 老角梁 (5 presets, e.g. enclosedHexagon, hexagon)
- 飛檐椽 (5 presets, e.g. enclosedHexagon, hexagon)
- 腦椽 (5 presets, e.g. enclosedHexagon, hexagon)
- 瓦釘 (5 presets, e.g. enclosedHexagon, hexagon)
- 山面桁 (5 presets, e.g. imperial, mainTower)
- 脊飾 (5 presets, e.g. imperial, mainTower)
- 抱頭梁 (5 presets, e.g. front, doublePorch)
- 檐廊短柱 (4 presets, e.g. enclosedHexagon, hexagon)
- 腰檐桁 (4 presets, e.g. enclosedHexagon, hexagon)
- 腰檐角梁 (4 presets, e.g. enclosedHexagon, hexagon)
- 腰檐 (4 presets, e.g. enclosedHexagon, hexagon)
- 檐廊 (4 presets, e.g. enclosedHexagon, hexagon)
- 仔角梁 (4 presets, e.g. enclosedHexagon, hexagon)
- 檐柱 (3 presets, e.g. enclosedHexagon, hexagon)
- 抹角梁 (3 presets, e.g. enclosedHexagon, hexagon)
- 承梁 (3 presets, e.g. enclosedHexagon, hexagon)
- 交金墩 (3 presets, e.g. enclosedHexagon, hexagon)
- 七架梁 (3 presets, e.g. imperial, storehouse)
- 戧脊 (3 presets, e.g. mainTower, lookout)
- 廊柱 (3 presets, e.g. passage, wing)
- 雀替 (3 presets, e.g. passage, wing)
- 廊梁 (3 presets, e.g. passage, wing)
- 廊枋 (3 presets, e.g. passage, wing)
- 廊椽 (3 presets, e.g. passage, wing)
- 溝瓦 (3 presets, e.g. passage, wing)
- 下檐柱 (2 presets, e.g. mainTower, tower)
- 承重梁 (2 presets, e.g. mainTower, tower)
- 樓板 (2 presets, e.g. mainTower, tower)
- 梯梁 (2 presets, e.g. mainTower, tower)
- 樓梯 (2 presets, e.g. mainTower, tower)
- 望柱 (2 presets, e.g. mainTower, tower)
- 欄杆 (2 presets, e.g. mainTower, tower)
- 花梁頭 (2 presets, e.g. pavilion, round)
- 墩台 (2 presets, e.g. gateTower, lookout)
- 壓頂 (2 presets, e.g. gateTower, lookout)
- 月梁 (1 presets, e.g. curved)
- 六架梁 (1 presets, e.g. eight)
- 四架梁 (1 presets, e.g. eight)
- 穿插枋 (1 presets, e.g. gate)
- 蓮瓣 (1 presets, e.g. gate)
- 脊額枋 (1 presets, e.g. gate)
- 門扇 (1 presets, e.g. gate)
- 門軸 (1 presets, e.g. gate)
- 坐凳欄杆 (1 presets, e.g. gardenWalk)
- 倒掛楣子 (1 presets, e.g. gardenWalk)
- 九架梁 (1 presets, e.g. storehouse)
- 圓枋 (1 presets, e.g. round)
- 圓桁 (1 presets, e.g. round)
- 太平梁 (1 presets, e.g. round)
- 拱券 (1 presets, e.g. gateTower)
- 窗間牆 (1 presets, e.g. lookout)

### Song Atlas gaps recorded by the catalog

- **材 · Timber modules** — Spacer lengths and grade-specific usage variants
- **栱 · Bracket arms** — 角栱、蝦須栱、鴛鴦交手栱、切幾頭、列栱 and jump reductions
- **飛昂 · Cantilever arms** — 琴面昂、角昂、由昂、挑斡、鞾楔 and angled seats
- **爵頭 · Projecting heads** — Corner and extended heads, concealed joints
- **枓 · Bearing blocks** — 騎昂交互枓、訛角枓、連珠枓 and ear returns
- **總鋪作次序 · Bracket assembly** — 四至八鋪作、計心、偷心、影栱 and assembly sequences. Tie sections are assumed.
- **平坐 · Balcony framing** — 叉柱造、纏柱造、deck assembly. Post and beam sections and cap width assumed.
- **樑 · Beams** — 丁栿、抹角栿、隱襯角栿、壓槽方、敦㮇 and span, stack and carving variants
- **闌額 · Lintels & ties** — Joint details and alternate lintel sizes. Secondary widths inferred.
- **柱 · Columns** — Intermediate post rises, post-head seats and diameter ranges
- **陽馬 · Hip beams** — Compound hip cuts and roof intersections
- **侏儒柱 · Short posts & braces** — 合㭼、丁華抹頦栱、矮柱 and brace joints
- **棟 · Purlins** — 牛脊槫 diameter, 夾際柱子、出際 and end connections
- **摶風版 · Bargeboards** — 搭掌 joints and raking cuts
- **柎 · Bearing timbers** — Site-specific gable and continuous lengths
- **椽 · Rafters** — 短椽、雁腳釘 and corner distribution
- **檐 · Eaves** — 鷰頷版, flying-rafter cuts and corner curvature
- **舉折 · Roof geometry** — Unequal bays, tiled halls, galleries and pyramidal roof rules
- **版門 · Plank doors** — Remaining components, joint cuts and decorative profiles
- **烏頭門 · Openwork gates** — Remaining components, joint cuts and decorative profiles
- **軟門 · Paneled doors** — Remaining components, joint cuts and decorative profiles
- **破子欞窗 · Split-bar windows** — Remaining components, joint cuts and decorative profiles
- **睒電窗 · Curved-bar windows** — Remaining components, joint cuts and decorative profiles
- **版欞窗 · Flat-bar windows** — Remaining components, joint cuts and decorative profiles
- **截間版帳 · Board partitions** — Remaining components, joint cuts and decorative profiles
- **照壁屏風骨 · Screen frames** — Remaining components, joint cuts and decorative profiles
- **隔截橫鈐立旌 · Partition rails** — Remaining components, joint cuts and decorative profiles
- **露籬 · Open fences** — Remaining components, joint cuts and decorative profiles
- **版引簷 · Board awnings** — Remaining components, joint cuts and decorative profiles
- **水槽 · Gutters** — Remaining components, joint cuts and decorative profiles
- **井屋子 · Well houses** — Remaining components, joint cuts and decorative profiles
- **地棚 · Raised floors** — Remaining components, joint cuts and decorative profiles
- **格子門 · Lattice doors** — Remaining components, joint cuts and decorative profiles
- **闌檻鉤窗 · Hook windows** — Remaining components, joint cuts and decorative profiles
- **殿內截間格子 · Palace partitions** — Remaining components, joint cuts and decorative profiles
- **堂閣內截間格子 · Hall partitions** — Remaining components, joint cuts and decorative profiles
- **殿閣照壁版 · Palace screens** — Remaining components, joint cuts and decorative profiles
- **障日版 · Sun screens** — Remaining components, joint cuts and decorative profiles
- **廊屋照壁版 · Gallery screens** — Remaining components, joint cuts and decorative profiles
- **胡梯 · Stairs** — Remaining components, joint cuts and decorative profiles
- **垂魚惹草 · Gable pendants** — Remaining components, joint cuts and decorative profiles
- **栱眼壁版 · Bracket infill** — Exact perimeter depends on the two facing bracket ends and their grooves. No carved infill assumed.
- **裹栿版 · Beam cladding** — Thickness basis, corner seams, carving and interpretation of the listed beam envelopes
- **擗簾竿 · Curtain rods** — Remaining components, joint cuts and decorative profiles
- **護殿閣簷竹網木貼 · Net battens** — Remaining components, joint cuts and decorative profiles
- **平棋 · Ceiling panels** — Remaining components, joint cuts and decorative profiles
- **鬥八藻井 · Octagonal caissons** — Remaining components, joint cuts and decorative profiles
- **小鬥八藻井 · Small caissons** — Remaining components, joint cuts and decorative profiles
- **拒馬義子 · Juma yizi** — Historical record only
- **義子 · Interior railing** — Ornamental profiles, mortises and the exact spacing at the ends of the bay
- **鉤闌 · Balustrades** — Remaining components, joint cuts and decorative profiles
- **棵籠子 · Tree enclosures** — Remaining components, joint cuts and decorative profiles
- **井亭子 · Well pavilions** — Remaining components, joint cuts and decorative profiles
- **牌 · Signboards** — Remaining components, joint cuts and decorative profiles
- **佛道帳 · Shrines** — Remaining components, joint cuts and decorative profiles
- **牙腳帳 · Aproned shrines** — Remaining components, joint cuts and decorative profiles
- **九脊小帳 · Nine-ridge shrines** — Remaining components, joint cuts and decorative profiles
- **壁帳 · Wall shrines** — Remaining components, joint cuts and decorative profiles
- **轉輪經藏 · Rotating repositories** — Remaining components, joint cuts and decorative profiles
- **壁藏 · Wall repositories** — Remaining components, joint cuts and decorative profiles
