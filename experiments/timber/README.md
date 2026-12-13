# Qing and Japanese timber studies

See the [Qing gap review](QING-GAPS.md) for reference dimensions, fixes and remaining limits.

Run `node experiments/timber/build.mjs` from the repository to generate two self-contained, orbitable files in `experiments/timber/out/`. Drag to rotate and scroll to zoom. No Studio UI or deployed bundle changes. The build takes the camera, OrbitControls, WebGL renderer and lighting from Studio and uses the existing pavilion materials and grain. Rebuild after editing sources.

Run `node experiments/timber/render.mjs` for screenshots, JSON mesh inventories and GLB exports. This optional check needs playwright-core (tested with the locally installed copy) and Chrome (set CHROME for a different executable). It checks finite dimensions and transforms, column counts, selected span relationships and GLB mesh counts. It does not test structural fit.

| Local file or query | Study |
| --- | --- |
| qing.html | Square pavilion, 10 chi between columns |
| qing.html?span=13&lift=1.2 | Wider plan and raised corners |
| nagare.html | One-bay sanctuary, 6 shaku between columns |
| nagare.html?span=7&porch=.75&az=90&elevation=3 | Longer entrance roof, side view |
| Either file with ?plain&az=42&elevation=10 | Matched viewing direction and timber treatment, independently fitted |
| Either file with ?frame&plain | Remove roof skin and trim, retain rafters |

Span ranges of 9–14 chi and 5–8 shaku, corner lift and porch fractions are experiment settings. GLB uses an illustrative 0.30 m per local unit. JSON gives native units, mesh-local bounding extents, origin and quaternion. Curved pieces may embed coordinates in the geometry. Surface patches, repeated trim and segments of bent members count separately. These are scene inventories, not fabrication lists.

## Evidence and interpretation

- [Qing Ministry of Works, 工程做法, volume 22, 四角攢尖方亭](https://www.shidianguji.com/zh/book/JZ001/chapter/1l6pccxcmrmdr). At 10 chi, the model uses a column height of 8, diameter 0.7, tie length 11.4, eave purlin length 12.1, eave projection 2.4 and rafter diameter 0.21. At 13 the purlin becomes 15.73 and the eave 3.12. Dimensions are nominal, excluding hidden tenons. The selected pavilion uses corner beams and purlins. No generic palace bracket set was introduced. The smooth roof interpolation, corner sweep, king-post support, painted decoration, tile pattern, finial and platform are interpretations.
- [Yamagishi, 2013, note 11, p. 221](https://www.jstage.jst.go.jp/article/aija/78/683/78_213/_pdf#page=9) reports the Shinpen Hinagata 一間社流作 main post diameter and clear height as 0.10 and 0.60 of the bay. A 6-shaku span gives 0.6 and 3.6. At 7 they become 0.7 and 4.2. The porch moves independently and changes the front roof run. [JAANUS, Nagare-zukuri](https://www.aisf.or.jp/~jaanus/deta/nOri/nagarezukuri.htm) describes the extended front roof over the steps. The depth, stair and veranda details, simplified brackets, gable, finish, roof curvature and framing are design studies.
- Original procedural meshes. No source plates or survey meshes are embedded. Neither model reconstructs concealed joinery or validates load paths. Extra sizes exercise the generators and have not been validated against a second historical building. The different functions of pavilion and shrine also influence their silhouettes.

## Second Qing study · 九檁單檐廡殿

Open `out/hall.html` or append `?set` for one intermediate bracket, `?bay` for the central bay, `?frame&plain` for the structure, or `?cun=3&center=6` for another module and pitch count. Run `node experiments/timber/render.mjs hall` to regenerate the captures and mesh exports for this study alone.

- [Volume 1](https://www.shidianguji.com/book/JZ001/chapter/1l6pcc0ho8sv7) gives the baseline module of 2.5 cun, 11-module spacing, 7 pitches in the center and 6 in the adjacent bay. This example repeats 6 at each end. The plan is 85.25 by 44 chi, with a 5.5 chi gallery and 7.5 chi projected eaves. The second test uses a 3 cun module and 6 center pitches, giving a 19.8 chi central bay and five intermediate sets. That variant exercises the generator only.
- [Volume 28](https://www.shidianguji.com/book/JZ001/chapter/1l6pcd335gumn) supplies nominal member dimensions. [Volume 29](https://www.shidianguji.com/book/JZ001/chapter/1l6pcd59bpn37) describes the courses of 單翹重昂平身科. The study represents the three projecting steps with simplified profiles and seated blocks. It omits concealed cuts and some tie and seat details. The column variant substitutes a beam. A diagonal set reaches the intersection of the eave lines at each hip corner. Its specialized joints remain approximate.
- The golden tile finish, ridge ornaments, platform, screens, roof interpolation, beam seats and interior supports are illustrative. The frame view also hides rafters and screens. This is a silhouette and assembly study, not a verified historical or structural model.

## Qing in Studio and Timber Atlas

The bundled pages share the generators in this directory. Select Qing, then a preset. Use the framing selector to switch between a hall or pavilion, minor works, a flower gate and an eight-purlin curved roof. Select Hexagon in the hall footprint control to switch to a pyramidal roof, or choose the double-eave hexagon preset. Eave tiers and storeys are independent. On a circular plan the post count controls the support grid.

| Family | Basis | Limits |
| --- | --- | --- |
| Halls | Volume 1 provides a nine-purlin hip example. The hall generator adapts it for five, seven, nine and eleven purlins. | Grids, gables, storeys, galleries, other roof forms and bracket combinations include extrapolations. |
| Eight-purlin curved roof | [Volume 8](https://www.shidianguji.com/book/7483498839458971659/chapter/1kvwjd6a4rodl) gives a 12-chi central bay, 20-chi body, 4.5-chi verandas and two crown purlins. | Crown interpolation, member ends and adjustable proportions are modeled. |
| Flower gate | [Volume 21](https://www.shidianguji.com/book/JZ001/chapter/1l6pccwr9tk4j) informs post proportions. | Pendants, door motion and roof profiles are visual studies. |
| Pavilions | Volume 22 and [volume 23](https://www.shidianguji.com/zh/book/JZ001/chapter/1l6pccxcnf5e7) inform square and circular framing. | Polygonal layouts use radial extrapolation. Hidden king-post length, extra tiers, corner cuts and post-count variants need further evidence. |
| Minor works | Volumes [24](https://www.shidianguji.com/zh/book/JZ001/chapter/1l6pccy850un6), [25](https://www.shidianguji.com/zh/book/JZ001/chapter/1l6pcczq3olys), [26](https://www.shidianguji.com/zh/book/JZ001/chapter/1l6pcd0eb1kbn) and [27](https://www.shidianguji.com/zh/book/JZ001/chapter/1l6pcd1ivj6sj) guide the seven-, six-, five- and four-purlin sections. | Bay spacing is regular. Joinery, porch details, windows, wall envelopes and finishes remain approximate. |
| Other examples | The [contents](https://www.shidianguji.com/book/JZ001/chapter/1l6pcbymea5gj) identify passage, storage and tower families. | These presets combine shared frames. Gallery returns, arches and pierced bases are illustrative. Full corner buildings, tower access and specialized framing remain unresolved. |

### Gallery options

The Garden gallery preset combines square green posts, bench railings on both sides and hanging lattice. Straight and L-shaped links also support round posts, outer seats only and a plain open treatment. The return uses a four-post bay with a diagonal beam. That layout and the colours are design interpretations.

The related [內庭工程做法](https://www.shidianguji.com/zh/book/JZ002/chapter/1l6pcahuy0tmo) lists square post work and labour for gallery bench railings. The [Palace Museum description of 聳秀亭](https://www.dpm.org.cn/explore/building/236457.html) describes paired hanging lattice and bench railings and gives seat dimensions. We use 1.55 chi to the seat top, a 0.65-chi width and a 0.2-chi board. The fretwork adapts to the clear bay. These references supplement the main manual.

### Where the hall wall meets the roof

[Volume 1](https://www.shidianguji.com/book/JZ001/chapter/1l6pcc0ho8sv7) describes the inner post, projecting beam and ceiling packing board separately. At the example's 2.5-cun module the veranda is 5.5 chi deep and the projection is 2.25 chi. With the half-rise rule the text gives 3.87 chi of rise and 2.12 chi of projecting beam height. The inner eave tie takes 1 chi, leaving 0.75 chi for 天花墊板. The inner eave packing board 老檐墊板 is a different piece, four modules high and one module thick. The generator reproduces the two truncated rises at the reference dimensions. It adapts the opening, corner and tier layouts, omits concealed tenons and uses a simplified beam head. On shallow variants it omits a packing board if there is no clearance.

The [masonry section](https://www.shidianguji.com/zh/book/JZ001/chapter/1l6pcdtna9pnn) distinguishes ordinary walls terminating under ties from 封護檐墻, which has its own height calculation. The latter is not a general rule for screen walls. The rafter blocking and the continuous surface representing 望板 are separate from the ceiling assembly.

In Atlas, **Explore the joint** opens an independent bracket assembly. Change its position, module or projection and separate the courses. Return to building parts to restore the Studio configuration. The bench uses 1–6 cun in half-cun steps. Compact pavilions size their brackets from the geometry of the opening.

The source labels apply to the dimension or relationship in the note. Documented means a stated rule or dimension. Derived means a calculation using the reference. Reconstructed means an inferred arrangement. Illustrative marks a visual choice. A citation to a family does not verify every timber. The manual gives one representative drawing per family and counts by local bounding size. Cut numbers distinguish different local meshes with equal bounding dimensions.

SCAD and STL download the selected local part geometry at the display conversion of 300 mm per chi. SCAD wraps the triangulated surface in a scalable polyhedron. The open-surface warning uses edge counts only. These exports and PDF steps are for study. Neither complete joinery nor fabrication tolerances have been checked.

Run from the project root with Chrome installed. Set CHROME to override its executable path.

```sh
node assets/scripts/studio-bundle.mjs
node assets/scripts/bundle.mjs
node assets/scripts/stage-pages.mjs
node experiments/timber/check-qing.mjs
node experiments/timber/check-section.mjs
node experiments/timber/check-ui.mjs
```

## Three Japanese experiments

Build with `node experiments/timber/build.mjs`. Run `node experiments/timber/render.mjs japan` for these three studies, or omit the final argument to check all six experiments. Each file in `out/` is an independent local WebGL viewer. Use the default view to orbit or append a query after the filename. The browser tests capture both column layouts for each type and verify expected member counts and the default GLB mesh count. The files in `out/` are generated locally and excluded from Git.

| Viewer | Alternate layout | Isolate a feature |
| --- | --- | --- |
| shoin.html | ?rooms=2&open=0 | ?roomsView&az=15&elevation=58 |
| wayo.html | ?pairs=3&az=4&elevation=6 | ?frame&az=32&elevation=22 |
| minka.html | ?bays=5&pitch=46 | ?roomsView&az=15&elevation=58 |

All three accept `?frame` for an exposed structure, `?span=7` for a nominal seven-shaku bay and `?plain` for unpainted timber. Room views hide posts and overhead members to reveal the plan. The viewer retains the application’s orbit controls, timber texture, lights and renderer. No Studio controls or production catalog entries are added.

### Evidence and interpretation

- **Shoin-inspired reception wing**. [JAANUS, shoin-zukuri](https://aisf.or.jp/~jaanus/deta/sOri2/shoinzukuri.htm) describes square posts, tatami, sliding partitions, alcove and staggered shelves. This study uses a row of two to four rooms, a perimeter veranda and a hip-and-gable roof. The nominal 6.3-shaku grid yields 37.8 shaku across six bays or 25.2 across four. The floor grid changes from 24 to 16 mats. The alcove is shown over the grid. No mat cutting schedule or historical room plan is implied. The open fraction moves one leaf over its neighbor.
- **Wayō-inspired hall**. The [demitsudo description](https://www.aisf.or.jp/~jaanus/deta/d/demitsudo.htm) informs the crossed arms and shared center block. A three-bay depth and paired bays flanking the central doors give 16 perimeter bracket positions at five bays and 20 at seven. The hipped roof, vermilion finish, screens, ridge and post spacing are illustrative. Interior framing is simplified and the hidden roof and corner joints are unresolved.
- **Gasshō farmhouse**. [JAANUS, gasshō-zukuri](https://www.aisf.or.jp/~jaanus/deta/g/gasshouzukuri.htm) describes the paired sasu, reed roof, 45–60 degree pitches and ridge battens. [Japan's Cultural Heritage Online](https://bunka.nii.ac.jp/docs/special_content/detailed_explanation/4_shirakawago_gokayamanogasshozukurishuraku.pdf) situates the type in Shirakawa-go and Gokayama. The six-bay farm has seven pairs of sasu, the five-bay version has six. Roof rise above the wall plate equals half the frame depth times the tangent of pitch. The first two bays stay earthen as the timber floor grows. The joinery, lashings, hearth, attic openings and thatch are schematic.

These original procedural forms explore appearance and dependencies. They have no imported site scans or source illustrations. Their proportions, room layouts and secondary supports remain design choices except where specified above. Browser checks do not establish historical accuracy, concealed joinery, load paths or complete parts suitable for the Atlas.

## Studio paint and evidence

Under Painted, select a ground for Song or a gilded or ink treatment for Qing. Original palette disables the procedural ornament. Each model packs matching face patterns into one shared canvas texture. Border sizes follow the selected Song grade. The Qing single-ang oil figure is a per-set material allowance, separate from the drawing. The vectors and display colours are interpretations.

The evidence overlay classifies claims about dimensions or form. It does not grade paint or verify joints. See [the audit](AUDIT.md) for primary texts, numerical checks and the chapter review queue. Edit the review map in `assets/data/chapter-audit.json` and rerun the generator named in the report. With Chrome and playwright-core available, run `node experiments/timber/check-paint.mjs` after rebuilding Pavilion.html. Set `CHROME` to change the browser executable.

## Qing building sequence

Open **Building sequence** in Studio. The viewer and PDF share the same interpretive order. Bracket assemblies follow a single corner where possible and advance together at the columns and between posts. Part cards count all locations, including those outside the close-up. A roof tier is independent of the storey count.

Run `node experiments/timber/check-assembly.mjs` to check preset and projection variants. The test compares each sequence against the normal model by member name, size and quantity, checks that every mesh appears once and exercises backwards navigation. This verifies internal consistency. Historical construction order and temporary supports remain unverified.
