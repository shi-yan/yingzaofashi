# Qing and Japanese timber studies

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
- [Volume 28](https://www.shidianguji.com/book/JZ001/chapter/1l6pcd335gumn) supplies nominal member dimensions. [Volume 29](https://www.shidianguji.com/book/JZ001/chapter/1l6pcd59bpn37) describes the courses of 單翹重昂平身科. The study represents the three projecting steps with simplified profiles and seated blocks. It omits concealed cuts and some tie and seat details. The column variant substitutes a beam and corners overlay rotated sets rather than reconstructing specialized corner joints.
- The golden tile finish, ridge ornaments, platform, screens, roof interpolation, beam seats and interior supports are illustrative. The frame view also hides rafters and screens. This is a silhouette and assembly study, not a verified historical or structural model.
