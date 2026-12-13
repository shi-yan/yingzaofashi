# Qing pre-publication review

Reviewed the local development branch at `62f15fa` against selected passages of 《工程做法》. Dimensions below are in chi unless marked otherwise. The [chapter index](https://www.shidianguji.com/book/JZ001/chapter/1l6pcbymea5gj) establishes the subjects covered. This review samples worked examples. No completeness percentage is supported.

## Changes since the review

- The enclosed pavilion check now expects a sill wall. The Atlas joint viewer uses the active module and bracket position. The default hexagon opens at 1 cun. Both traditions start in perspective unless a saved view overrides it.
- The bill and part viewer separate different cuts at equal dimensions. The imperial 正心瓜拱 example now has 78 bay arms and 16 column arms with separate export names. This comparison uses local mesh geometry. Equivalent pieces with different triangulation may remain separate.
- The original short-eave collision and additional cases found in the expanded roof checks have been addressed. See the coverage and limitations below.
- Specific evidence takes precedence over the polygon fallback. The preset and manual identify extrapolations. See the [current audit](AUDIT.md) for selected numerical checks.
- The imperial reference now has a 14.2 chi eave shaft and 21.37 chi inner shaft. The four facade members below use individual bay lengths and the reference sections. These are modeled lengths without a complete schedule of tenon allowances.
- The square example uses the 7.29 chi diagonal and 2.1 × 0.4 × 0.7 support. The rear 十八斗 and 廂拱 are present in the three-projection bay set. Specialized column and corner recipes still need review.

### Volume 22 additions

For a 10 chi square garden pavilion, the [Volume 22 example](https://www.shidianguji.com/book/JZ001/chapter/1l6pccxcmrmdr) gives the following sizes. Both parts have their own Atlas entries and assembly steps.

| Part | Model | Evidence and limits |
|---|---|---|
| 枕頭木 | Eight wedges, each 2.29 long, 0.52 high and 0.21 wide | One step minus half the hip width. The high end faces the hip. The [Shanghai garden architecture article](https://lhsr.sh.gov.cn/jnylwh/20220607/a92d4787a3ab4740a75224dc218eb9de.html) describes a wedge on each of the two purlins at a corner. The interpolation through the wing is reconstructed. |
| 瓦口 | Four curved strips following the fascia, 0.10 high and 0.05 thick in section | The strip spans the full fascia including the wings. Its bounding height includes the upturn. Individual tile notches and fastening details remain schematic. |

The two additions are specific to the square pavilion. They do not establish the same dimensions for round or polygonal roofs. The visible king post now ends under the finial skirt. Its shoulder, seating and the hidden tenon are interpretive.

### Roof clearance checks

Run `node experiments/timber/check-qing.mjs`. The [mesh probe](roof-clearance.mjs) checks projected vertices and samples selected spans against triangles of the appropriate cover. The tests add 15 hall configurations across five roof forms, 30 pavilion configurations across four plans including three round post counts, and 12 straight or returning gallery configurations. Gallery tests check the rafters against the longitudinal limits of their own roof strips.

- Single-tier pavilion overhangs extend when necessary to shelter the projected saddle and purlin. The Studio reports the effective overhang when this happens. Multiple tiers use the separate waist-roof clearance calculation.
- Hall eaves limit the drop over the projected purlin. Hip members sit farther below the tile surface and follow the pitch changes. Rafters crossing the gable edge terminate at the hip.
- These geometric allowances are modeling decisions. The tests sample representative cases, not every slider combination, joint or intersection. They do not validate load paths, concealed tenons, drainage or construction tolerances.

### Large blocks above the pavilion posts

The previous 花梁頭 ran along the facade. The [Shenyang Palace Museum glossary](https://www.sypm.org.cn/xinwen_2/1.html) describes an outward head on the corner bisector. The unbracketed version now follows that direction with a simplified end profile. Volumes 22 and 23 supply the square and round reference sizes. In the bracketed option a continuous 平板枋 supports the sets. This adapts a hall detail to the pavilion. The default double-eaved hexagon remains a reconstruction.

## Original findings at 62f15fa

The tables below preserve the prior measurements and reproduction cases. Refer to the changes above for their current status.

### Highest priority for publication

| Finding | How to reproduce | Acceptance check |
|---|---|---|
| Enclosed pavilion test fails | Run `node experiments/timber/check-ui.mjs`. The first enclosed hexagon expects 欄杆 despite the disabled railing option. | Require the sill wall for this configuration. Require rails only on open models with rails enabled. Exercise the Studio → Atlas link for both. |
| Default module changes at the joint viewer | Open the enclosed hexagon, then Explore the joint in Atlas. The building uses 1 cun from the geometry of the opening. The bench defaults to the hidden hall value of 2.5 cun and opens a bay set. | Start the bench at the effective module and position, or label a separate study with both sizes. Preserve nonstandard modules explicitly rather than silently rounding. |
| One size can hide different notch cuts | Imperial hall, 正心瓜拱. The two arms have bounds of 1.55 × 0.50 × 0.31. The lap widths in the generator are 1.01 and 2.01 doukou. Atlas stores only the first geometry for the combined size. | Distinguish cuts in the model, bill, Atlas, assembly and PDF. Test that users can select and export both and that their combined count stays constant. A temporary warning can identify grouped sizes. |
| Short eaves can expose framing | [Reproduction](http://192.168.1.14:8736/#model=qing&roofForm=2&planShape=1&frontBays=1&enclosure=3&eaveTiers=2&tileFinish=1&bayWidth=9&columnRatio=65&eaveRatio=20&cornerLift=1.4&upperSlope=105&bracketJumps=4). Front sector vertex probes found 桁碗 about 0.059 and 挑檐桁 about 0.049 above the triangulated lower roof. | Check the saddles and projecting purlins across the permitted range. Adjust the bearing layout or flag incompatible combinations. The regular enclosed hexagon is a separate passing test. |
| Source status is too broad | The polygon fallback in `assets/js/qing-evidence.js` runs before several more specific material and ornament rules. The hexagon audit lists 71 reconstructed, 6 derived and 0 illustrative claims. | Give specific evidence precedence. Explain the polygon and tier adaptation at preset selection and on the PDF cover. Keep each citation scoped to the rule it supports. |

## Reference examples at 62f15fa

### [Volume 1 · Nine-purlin hip hall](https://www.shidianguji.com/book/JZ001/chapter/1l6pcc0ho8sv7)

Use Imperial hall, 2.5 cun doukou. The central bay of 19.25, column diameter of 1.5, inner post height of 21.37 and ceiling packing board section of 0.75 × 0.25 agree. The following are discrepancies worth explicit tests.

| Member | Source example | Current model |
|---|---|---|
| 檐柱 | Clear shaft 14.2 before tenons | Shaft 13.25. Check the base, plate and bracket datums together. |
| 大額枋 | Central clear span 17.75, section 1.5 × 1.3 | A continuous 85.25 façade member with section 1 × 1. |
| 小額枋 | Section 1 × 0.8 | No distinct component. |
| 由額墊板 | Section 0.5 × 0.25 | No distinct component. This board is separate from 天花墊板 and 墊拱板. |
| 平板枋 | Section 0.5 × 0.75, central bay 19.25 before joint allowances | Section matches. Length is continuous across bays. |

Start with per-bay framing between the posts. Recheck the existing ceiling stack and bracket seats after the change. Record clear span, model extent and stock with allowances separately.

### [Volume 22 · Square pavilion](https://www.shidianguji.com/book/JZ001/chapter/1l6pccxcmrmdr)

Use Garden pavilion, span 10. The post is 8 × 0.7 and purlin lengths are 12.1 and 7.1, as expected. The 交金墩 example is 2.1 long, 0.7 thick and 0.4 high. The modeled support is 0.7 × 0.584 × 0.7 in XYZ. Reconcile its bearing faces with the current diagonal beam before changing the block. The diagonal beam centreline is 7.071 versus 7.29 in the example including an allowance. A visible 雷公柱 shaft of 3.814 and stock length of 7.35 describe different quantities. Do not extend the visible post through the occupied space. 枕頭木 and 瓦口 are useful named additions.

### [Volume 28 · Bracket sizes](https://www.shidianguji.com/book/JZ001/chapter/1l6pcd335gumn) and [Volume 29 · Assembly](https://www.shidianguji.com/book/JZ001/chapter/1l6pcd59bpn37)

For 單翹重昂平身科, the seven source courses include a rear 十八斗 on the projecting head and a rear 廂拱 at the head support. The model has five 十八斗 and one 廂拱 per bay set. The text gives six and two respectively. Add a per-course inventory test before changing the meshes. The column-head and corner lists differ, so keep them separate. The viewer's smaller animation steps can subdivide one historical course.

## Longer-term scope

- Check the 11 bracket size schedules in volumes 30–40 against generated parts. Geometry regression counts alone do not establish historical accuracy.
- Separate the measured square and [six-post round pavilion](https://www.shidianguji.com/zh/book/JZ001/chapter/1l6pccxcnf5e7) examples from extrapolated polygonal and multi-tier designs.
- Review tower access, gallery valleys, specialized corners, wall bonds, door and window fittings, tile bedding and joinery before making detailed claims.
- [Volume 59](https://www.shidianguji.com/zh/book/JZ001/chapter/1l6pcecnq6jvs) supports selected material schedules. Screen colours, pattern placement and ornament are interpretations. Labour rates and procurement accounting are outside the current viewer's main purpose.
