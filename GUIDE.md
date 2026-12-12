# Yingzao Fashi · Project guide

[Project overview](README.md) · [Pavilion Studio](https://shi-yan.github.io/yingzaofashi/) · [Timber Atlas](https://shi-yan.github.io/yingzaofashi/atlas.html)

[Timber Atlas](#timber-atlas) · [Pavilion Studio](#pavilion-studio) · [Explore the two libraries](#explore-the-two-libraries) · [Source audit](#source-audit) · [Checking the bracket study](#checking-the-bracket-study) · [Scope and units](#scope-and-units) · [Rebuilding](#rebuilding) · [How the roof meets the brackets](#how-the-roof-meets-the-brackets) · [Publishing](#publishing)

[About the *Yingzao Fashi*](https://en.wikipedia.org/wiki/Yingzao_Fashi) · [Li Jie](https://en.wikipedia.org/wiki/Li_Jie_(Song_dynasty)) · [Original text · 《營造法式》](https://zh.wikisource.org/wiki/營造法式)

## Timber Atlas

**標尺寸 · Measure** places X, Y and Z dimensions on the model. For uniformly modular parts, change **材等 · Grade** to compare the eight timber grades described in [Volume 4](https://zh.wikisource.org/wiki/營造法式/第四卷#材). A 72 材分 arm measures 28.8 寸 at Grade 6 and 43.2 寸 at Grade 1. Changing the grade previews the conversion while keeping the model fitted to the screen. The eight 材 samples each open their own entry.

Ordinary joinery uses 分 (one tenth of a 寸). Layouts, corner posts with a fixed rise and boards with a fixed thickness retain their sample dimensions. The assembled bracket displays its assembled bounds. Exploding it hides those measurements. Downloaded SCAD and STL files keep their original sample sizes.

Open **Timber-Atlas.html** directly in a WebGL-capable browser. It is self-contained. The modular version is atlas.html. Drag to orbit, scroll or pinch to zoom, use the arrow keys for adjacent models and / to search. Inventory lists gaps. Sources explains the selected family and links to the text.

## Pavilion Studio

Open **Pavilion.html** in a WebGL browser, or follow **Pavilion Studio** from the atlas. The bundled studio works offline. Keep Timber-Atlas.html beside it for part links. The studio is the homepage (index.html). Older building.html links keep their settings.

* [剖面 · Cross section](https://shi-yan.github.io/yingzaofashi/#sectionView=true) cuts vertically through the centre at 45° to your horizontal viewing direction. Orbit to move the cut. Gold marks the exposed material, and navy lines trace the opposite half. The drawing uses the 38° crease threshold from the [illustrated-materials study](https://github.com/shi-yan/my_kimodo/tree/main/illustrated-materials/recovered), with one stroke per roof tile roll. Try it with **拆解 · Separate** or **聚焦斗栱 · Focus on dougong**. Section rendering pauses during animated transitions and the bill of materials. GLB exports keep the whole geometry.
* Cross section hides the garden temporarily. If **景觀 · Landscape** remains checked, the same planting returns when you leave the section and return to the assembled view.
* 景觀 (Landscape) adds two trees, grass and rocks to the assembled view. It starts off. [Preview the garden](https://shi-yan.github.io/yingzaofashi/#landscape=true). The scenery stays out of GLB exports. [EZ Tree 1.1.0](https://github.com/dgreenheck/ez-tree) generates two distinct species from its native pine, oak, aspen and ash presets. Use 更換樹種 (Shuffle trees) to change the pairing and branch shapes. The design URL stores the treeSeed value. The published viewer loads the vendored UMD script when requested. Pavilion.html embeds it for offline use.

* A visible landscape plays one of four forest loops. Use **靜音 · Mute** and **音量 · Volume** beside Landscape. The viewer remembers both settings locally. Unmuting or refreshing selects a different recording. If the browser blocks autoplay, choose **播放 · Play**.
* Open **用料清單 · Bill of materials** for the entire assembled building. Search by name, 斗, 枓, or `dou`. Expand a row to see scaled model dimensions in 尺 (chi), counts for each size, and an Atlas link. The camera tracks one example while the other types fade. Choose another row to see the building reappear before moving to the next example. Select the open row again to see the whole building. Close with × or Escape to return to the parameters and fit the view.
* Choose **搭建步驟 · Building sequence** below the bill. Use ← and → or the step numbers to assemble the model from the platform up. Select the current number to replay it. Amber shows new pieces and blue shows earlier work. Letters match the 3D markers to the atlas cards. Each card shows the quantity beside ×. The camera moves in for bracket courses. After the main frame and rafters, a cutaway reveals each stair flight. The frame returns for the walls, windows, doors and railings. Roof coverings come last. Press Escape to return to the full pavilion. This is a visual guide to the model. The order is illustrative and does not establish a historical construction sequence.
* Counts include all storeys, even layers previously hidden. Curved rafters count once each and use centreline lengths. Other dimensions are local bounding boxes rounded to 0.01 chi. Continuous surfaces, trim and composite assemblies count by layer with overall bounds. Related Atlas links show representative details. The list describes the model and does not estimate stock lengths, waste, or individual roof tiles.
* **裝飾風格 · Finish** starts on **彩繪 · Painted**. Choose **素面 · Plain** for off-white plaster with [light timber](https://shi-yan.github.io/yingzaofashi/#finish=plain&tone=light) or [dark timber](https://shi-yan.github.io/yingzaofashi/#finish=plain&tone=dark). Both use the grain from Timber Atlas. The finish is saved in the design URL and exported model.
* Leave **轉角鋪作 · Inspect corner** with **返回全樓 · Back to building** in the viewer or sidebar, or press Escape.
* Both viewers have Traditional Chinese and English controls. Switch between 正交 (orthographic) and 透視 (perspective) from the camera toolbar. The studio stores the projection in the design URL.
* 外廊 (outer colonnade) adds a covered gallery on the ground floor or on every floor. 廊深 (gallery depth) adds 3–7 chi per side beyond the original wall line. Columns, roof, platform and intermediate eaves follow the outer line. This is a design option, with no prescribed historical spacing implied. The 廊柱 layer isolates the new columns.
* Start with the footprint. A rectangle uses front and depth dimensions between the outer column lines. The polygon measurement runs between opposite sides. The terrace, steps and eaves extend beyond those lines.
* Bay counts subdivide the perimeter. A rectangular grid adds intersections inside the plan. The hexagon and octagon can add a smaller concentric ring. The small diagram shows the resulting column locations and diameter.
* The grade sets the modular fen, column diameter and bracket size. The column height is independent. The ground-floor foot pads, shafts, bracket arms and blocks reuse the atlas STL geometry. Other members are generated from the footprint. The railing and finishes are schematic.
* Choose one to three floors. Higher floors step inward by 16% of the ground-floor half-span on the shorter axis per side by default. This adjustable design choice is capped for bay clearance. Zero keeps the footprints equal. Each intermediate 纏腰 roof rises half its horizontal run, following [Volume 5](https://zh.wikisource.org/wiki/營造法式/第五卷#:~:text=纏腰). It is separate from the top roof tiers.
* Upper floors have windows in place of exterior doors unless **Upper balconies** is checked. Balcony doors open inward. [Volume 4](https://zh.wikisource.org/wiki/營造法式/第四卷#平坐) specifies one or two fewer outward bracket steps for the platform (平坐) than for the building above. The model uses a single platform projection for two or three eaves steps, and a flush frame for one. Balcony projection is at least 2.4 chi.
* Under **上層柱腳 · Upper post joint**, [叉柱造 · Forked](https://shi-yan.github.io/yingzaofashi/#postJoint=forked) seats a split foot over one corner block. [纏柱造 · Wrapped](https://shi-yan.github.io/yingzaofashi/#postJoint=wrapped) places three blocks outside each corner and seats the tenon in an inner [post-foot sill](models/foot.scad) three modules wide and two thick (45 × 30 modular fen). Only ground-floor posts use stone bases. Use **Separate** and **Layers** to inspect the feet beneath the floorboards.
* [Volume 4, Siku edition](https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷04) gives the corner arrangements and sill proportions. The fork profile, mortise dimensions, auxiliary block spacing, interior seats, polygonal adaptations and deck margins are interpretations. The model simplifies the recommended double-arm brackets. On grids where columns already overlap, the deck omits individual shaft openings.
* [Volume 7](https://zh.wikisource.org/wiki/營造法式/第七卷#:~:text=凡胡梯) describes 胡梯 for circulation in towers. Two flights share a stairwell through each upper deck. Uncheck 胡梯 (interior stairs) to remove the stairs and close the deck openings. Compact plans may use scaled stairs or show a warning if no shaft fits between columns. Headroom, structural connections, beam clearances and interior partitions remain unresolved.
* Enclosure adds paired 版門 and either plaster walls with framed windows or 格子門 screens above low walls. The joinery meshes are rescaled to fit each bay. **Shuffle windows** changes mirrored groups and widths in Walls mode. Upper floors reuse ground-floor window axes and fill unused entrance bays. Bookmarks and JSON retain the window seed.
* [Volume 6](https://zh.wikisource.org/wiki/營造法式/第六卷) aligns the heads of 破子欞窗 with the door and specifies a sill of 3–4 chi. The viewer uses 3.5 chi, substitutes 版欞窗 for short openings, and uses high 睒電窗 at the rear. The choice of bays, opening widths, repeated floor axes and fitted bar counts are illustrative. For even front bay counts the existing door and its reflected bay are both reserved from window placement.
* Rectangles offer a hip or a hip-and-gable roof (歇山). [Volume five](https://zh.wikisource.org/wiki/營造法式/第五卷#陽馬) describes 廈兩頭造, also known as 九脊殿. The gable setback and trim are design choices.
* Single, double and triple refer to tiers of eaves on the top roof. In a single rectangular hall, 舉折 uses the eight-span calculation of the roof-4 study. Other roof options use an adjustable quadratic curve. The fit between frames and roof skins is illustrative. Corner joints, load paths, overlaps and structural performance are not validated.
* Drag to orbit, pinch or scroll to zoom, and use the turntable for continuous rotation. Choose Plan and hide the roof, rafters and upper supports in Layers to inspect the framing. Separate moves the assembly vertically by layer. At 100% the bilingual guide follows the visible layers. Click a label to isolate and frame the layer. Choose Full stack to return.
* The address fragment stores building parameters. Bookmark the URL for a design. The GLB export includes visible layers with their current offsets and a display conversion of 0.30 m per chi. Set Separate to zero and show all layers for an assembled file. JSON export saves the parameters only.
* Run `node assets/scripts/studio-bundle.mjs` to extract the atlas meshes and joint layout from assets/js/catalog.js and build Pavilion.html. Run `node assets/scripts/check-pavilion.mjs` to test column counts, layer counts, bracket multiplicity and finite geometry across 36 designs plus 9 checks of the corner, eaves beam, rafter seat and roof extent. The unbundled entry point is index.html.

### Save, load and print a design

Choose **儲存 · Save**, give the pavilion a name and select **儲存至瀏覽器 · Save locally**. Each save creates a new snapshot with a 256 × 256 preview of the assembled building. Open **載入 · Load** and select a card to restore its parameters. The newest designs appear first.

Snapshots use the browser’s origin private file system (OPFS). They stay with this browser profile and site. Clearing site data can remove them. For a backup or to move between devices, choose **Save → Download parameters · JSON** and **Load → Import JSON**. These file options also work where OPFS is unavailable. The viewer checks names, types and limits before applying settings. Missing settings use studio defaults.

In **用料清單 · Bill of materials**, choose a part and select its size. The dimension lines follow that instance as you orbit. X, Y and Z refer to the part’s local bounds or the entire envelope of a composite assembly. Rafter length follows the centreline. The illustrative scale is 1 尺 = 10 寸 ≈ 30 cm. Prime and double prime indicate feet and inches.

Choose **Save → Building manual · PDF** or **搭建手冊 · Download PDF** in Building sequence. The manual uses the complete design, including hidden layers. Each family has a letter code throughout this document. Size suffixes distinguish variants. Atlas examples retain their original dimensions and citations, separate from the model dimensions.

The studio loads [jsPDF](https://github.com/parallax/jsPDF) 4.2.1 and the reference notes when export starts. The offline bundle includes them. The progress panel lets you cancel between drawings. Browser-rendered A4 pages preserve bilingual typography as images with clickable links. Use a device with Chinese fonts installed. This study guide describes approximate model geometry and does not provide fabrication tolerances.

## Explore the two libraries

Choose **大木作** for 126 structural entries or **小木作** for 88 joinery entries. Search spans both libraries. Left and right arrows cycle within the selected library. The 214 entries include uncut blanks, variants, diagrams and assembly studies. Some parts intentionally share a section.

* **斗栱 · Explore the joint** opens the nine-piece joint study. Drag the slider to lift successive layers. The exported STL shows the seated union. Change gap in dougong.scad to export separated layers. The slider is a diagram of the layers, not an installation sequence.
* Search **舉折** for four palace roof sections. The ribbon is a diagram of equal purlin spacing and successive corrections. It is not a manufactured roof member.
* **小木作** opens on a lattice door leaf. Search **肘版** for the six sample door heights and an auxiliary board. Search **藻井** for miniature modules and the simplified tier envelopes.
* For joinery see [inventory-xiaomuzuo.md](inventory-xiaomuzuo.md) and [卷六](https://zh.wikisource.org/wiki/營造法式/第六卷), [卷七](https://zh.wikisource.org/wiki/營造法式/第七卷), [卷八](https://zh.wikisource.org/wiki/營造法式/第八卷), [卷九](https://zh.wikisource.org/wiki/營造法式/第九卷), [卷十](https://zh.wikisource.org/wiki/營造法式/第十卷), [卷十一](https://zh.wikisource.org/wiki/營造法式/第十一卷). The 42 headings include one [historical record](sources.md#juma) without a 3D model (拒馬義子). Many headings have sample components only. Shrines and repositories are represented by selected pieces.
* The joinery files use cun directly. In a proportional rule k is the number of chi in the governing height, length or width. A measurement of one ordinary fen equals 0.1 cun, distinct from the grade-dependent modular fen. Some miniature assemblies use special module sizes.

## Source audit

Open **Sources** on a model or use the [source register](sources.md). Every SCAD includes the same external references as comments. The STL is standard binary STL. Its stem identifies the corresponding SCAD and source record. Source links need internet access. Locators in assets/data/passages.json were checked against the two online texts. Browsers without text-fragment support can use Find with the printed search phrase. These transcriptions can share a textual tradition. Agreement does not prove historical accuracy.

154 entries include a visual comparison from [CADAL 06051724](https://commons.wikimedia.org/wiki/File:CADAL06051724_營造法式·卷三十~卷三十二.djvu). These are scan page numbers including the cover. Some plates show a related assembly rather than a dimensioned drawing. NTUT links identify relevant teaching viewers. Liang Sicheng’s annotations and PKU's simulation were not used as dimensional proof. The drawings are linked, not redistributed.

* **Infill** — [卷七](https://zh.wikisource.org/wiki/營造法式/第七卷) gives 5.4 and 3.4 cun. The [Siku text](https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷07) gives 54 and 33 fen and invokes the structural module. The two grade VI samples adopt the latter reading. A separate [volume 21](https://zh.wikisource.org/wiki/營造法式_(四庫全書本)/卷21) specimen uses the 50 × 26 cun work example. These are unfitted blanks.
* **Beam jackets** — the two work examples set the beam envelopes. The default board thickness uses depth. The poorly reconciled length-based clause is available through use_span in the SCAD files.
* **Curved arm recesses** — scan pages 18–21 show curved outlines. A sampled sinusoid models the recess between inferred seats. The 3-fen depth comes from volume 4. Neither the curve nor the omitted mortises are exact facsimiles.
* **Caisson** — volume 21 specifies clear openings. The wall allowance now extends outwards. The three tiers are layout envelopes.
* **Double-waist door** — page 82 shows the band between rails. Volume 21 sets the bay and height. The 6 × 15 subdivision is an interpretation of the clear-opening limits in volume 7.
* **Interior enclosure** — page 112 shows decorative uprights. The plain variant in volume 8 is modeled between existing posts. Exact joints remain open.

## Checking the bracket study

OpenSCAD reported a possible non-manifold union during export of dougong.stl. The exported STL passed directed-edge pairing, single vertex fan and positive volume checks. The union volume matched the sum of the nine components to within 0.000001 percent. These checks cannot rule out every geometric defect or establish fabrication clearances. The outer block bottoms extend a fen beyond their modeled bearing pads on each side. Ear returns are omitted and the bearing locations need review. The full bracket stack and its connections to the building remain unfinished.

## Scope and units

This working inventory follows [卷四](https://zh.wikisource.org/wiki/營造法式/第四卷) and [卷五](https://zh.wikisource.org/wiki/營造法式/第五卷). See [inventory-damuzuo.md](inventory-damuzuo.md) for individual downloads. The supplied inventory link did not resolve to a workspace file. The 108 numbered entries in assets/data/references.json preserve the [NTUT viewer index](https://tjhsieh.github.io/yingzaofashi/), including plans, assemblies and two labels with the same 03-3-2 URL. No external geometry is included. These are independent reconstructions and have not been matched against the university models.

* **Section** shows section dimensions with illustrative lengths, without joints. Some secondary widths are assumptions, indicated in the section gaps.
* **Profile** includes a shaped outline. **Study** includes inferred or simplified geometry. English terms are descriptive translations. These are not fabrication drawings.
* X, Y and Z values are axis-aligned STL bounds. Sloping members have different local dimensions. The grid is a visual guide. Each part is centered and fitted independently in the viewer. Original STL origins vary by part.
* The STL format is unitless. Here one coordinate unit represents one historical cun (寸). A modular fen (材分) depends on grade. For non-grade structural specimens the baseline is grade VI, 0.4 cun per modular fen. There is no assumed modern conversion. To change grade in a downloaded SCAD file, set the coefficient in the fen assignment to 0.6, 0.55, 0.5, 0.48, 0.44, 0.4, 0.35 or 0.3 respectively. To export in another unit set cun to the desired number of those units per cun.
* For example, a 72-fen arm at grade VI spans 28.8 cun. The crossing arm uses an 8-fen slot. The 10-fen projecting arm has two 1-fen cheek cuts. This nominal width check alone does not establish assembly fit.

## Recording the product trailer

Run [the recorder](assets/scripts/trailer.mjs) from the repository root with Node 22, Google Chrome, FFmpeg with libvpx-vp9, Poppler's `pdftoppm` and a Traditional Chinese font. It reads the checked-in `Pavilion.html` and `Timber-Atlas.html`. Rebuild first if you have changed the source viewers. Playwright Core is only needed for recording.

```sh
npm install --no-save --package-lock=false playwright-core@1.51.1
node assets/scripts/trailer.mjs
```

The default is silent 1920 × 1080 at 24 fps. Use `--chrome /path/to/chrome` for a custom executable. For a smaller preview on a machine without a GPU, run the following command. Software rendering can take several minutes.

```sh
node assets/scripts/trailer.mjs --software --width 1280 --fps 10 --output-fps 30 --out trailer/preview
```

The recorder advances the real viewers frame by frame. It keeps one crop per turntable shot, measured across the rotation, and overlays the 營造法式 seal after cropping. The remaining shots show the app controls. PDF export runs live with sampled progress. The final scroll uses the downloaded manual, showing pages 1–3 and 84–87 without browser controls.

The edit runs the turntable at 3× and holds the reset view until the ten-second mark. Assembly and PDF export run at 3×. Scrolling runs at 2× and ends with a one-second fade to black. The other scenes play at their original speed. `--fps` controls capture and `--output-fps` controls playback frame rate. It defaults to the capture rate. The preview command above preserves all ten captured frames per second when played at triple speed.

* Edit the retimed WebMs in `clips/` independently or use the assembled `trailer.webm`. The default output folder is `trailer/`. The numbered WebMs in the output root are the original captures. Each join reads those originals so speed changes and fades are applied once. Choose a new `--out` folder to keep a previous take.
* `timeline.json` gives absolute seconds and frame ranges, including cues for individual assembly steps. Starts are inclusive and ends are exclusive. `clips.txt` is the FFmpeg concat list. The exported PDF is `manual.pdf`.
* If recording stops, repeat the command with `--resume` to reuse completed clips from the same take. For a previous capture that stopped on pages 80–83, `--resume` automatically records the new page range before joining. Start a new take after changing the app.
* To redo one group, append `--only model`, `--only studio`, `--only sequence`, `--only atlas`, `--only export` or `--only pages` to the same command. Keep the same output folder, width and frame rate. The pages group needs `manual.pdf`. After all groups finish, run the same command with `--only join` to rebuild the movie and timeline without opening Chrome.

## Rebuilding

Run build commands from the repository root. The HTML entry points stay there. Browser code lives in `assets/js/`, third-party libraries in `assets/js/vendor/`, styles in `assets/css/`, and images in `assets/img/`. The build and verification scripts use `assets/scripts/` and read reference data from `assets/data/`.

The generators are assets/scripts/build.mjs and assets/scripts/joinery.mjs. assets/scripts/sources.mjs and assets/data/passages.json supply source records. Edit its definitions for lasting changes. Generated models/*.scad are independent and can also be edited separately in OpenSCAD. Back up individual edits before rebuilding, which overwrites generated files.

With Node 22, npm and Python 3, run `npm ci` followed by `npm run build`. This runs OpenSCAD WebAssembly 0.0.4 for each STL, embeds the meshes and sources, bundles the page and runs assets/scripts/verify.py. The script checks dimensions of the grades, mesh closure, edge orientation and positive volume. It cannot check historical accuracy. For UI-only edits run node assets/scripts/bundle.mjs. Three.js r146, OrbitControls and STLLoader are included under assets/js/vendor/LICENSE.

## How the roof meets the brackets

Select [聚焦斗栱 · Focus on dougong](https://shi-yan.github.io/yingzaofashi/?study=dougong) to isolate the first-floor corner column and its bracket set, the adjacent straight set, and the connecting beam and infill sections. Zoom out to see the entire column. If every set in the original plan is a corner set, the study adds a labeled midspan example. The separation slider spreads the assembly by course. At 100%, click a bilingual card to inspect a course. **返回全樓 · Back to building** restores the building’s separation and layer selections.

Select **Inspect corner** to look up under the eaves. Switch between one, two and three outward steps (跳). In Layers, hide the roof skin, gable ends and roof frame to inspect the continuous beam ring and transverse beams.

* [Volume 4](https://zh.wikisource.org/wiki/營造法式/第四卷) describes projecting arms, 令栱 supporting 橑檐方, larger 36-fen corner blocks, diagonal extension and intermediate sets. The model uses 30 modular fen per step, the upper limit. It adds intermediate sets where bay clearance allows. The diagonal reaches the intersection of adjacent offset beam lines.
* [Volume 5](https://zh.wikisource.org/wiki/營造法式/第五卷) measures overhang from the beam centerline. The default tail extends 3.5 chi for a 3-cun rafter. At grade VI, two jumps add 2.4 chi from the column to the beam, giving 5.9 chi total. The single-tier folded hall measures its rise from the beam lines.
* [Volume 5](https://zh.wikisource.org/wiki/營造法式/第五卷#闌額) describes the lintels that connect adjacent columns. In an enclosed hall with an outer gallery, the model shows a separate closure above the inner lintels. The bracket infill setting also controls this closure. The guide presents infill after the frame to show the opening first. The cited passages describe placement and finishes without prescribing this exact timing.
* [Volume 13](https://zh.wikisource.org/wiki/營造法式/第十三卷#:~:text=若栱眼壁) describes coarse and fine plaster on 栱眼壁. [Volume 7](https://zh.wikisource.org/wiki/營造法式/第七卷#:~:text=造栱眼壁版) describes boards fitted to grooves. The surface options illustrate these treatments at the wall line. They leave the outward projections exposed. [Volume 4](https://zh.wikisource.org/wiki/營造法式/第四卷#平坐) calls for boards (雁翅版) around the platform edge. Extending the infill behind the platform brackets from the cap or sill to the deck is a reconstruction choice. Choose **Open** under **Bracket infill** to see the upper post feet.
* [Assembly video at 4:10](https://www.youtube.com/watch?v=aD90WXdgFxU&t=250s) illustrates bearing on paired blocks. [卷四 · 飛昂](https://zh.wikisource.org/wiki/營造法式/第四卷#飛昂) describes the sloping head. 下昂 leaves a two-fen tip and 批竹昂 comes to a point. For one jump the angled options use the one-昂 alternative. Two jumps use 一抄一昂 and three use 一抄兩昂. 華栱 repeats rounded horizontal arms for comparison. The 25° inclination comes from the illustrative STL, with tails extended inward and corner members lengthened diagonally. Exact angled seats, 由昂, tail restraint, plaster substrates and fly rafters remain unresolved. Neither the examples nor the geometry checks establish structural capacity.

## Publishing

Every push to `main` runs [Deploy to GitHub Pages](https://github.com/shi-yan/yingzaofashi/actions/workflows/deploy.yml). You can also run the workflow manually. The build regenerates the catalog from the source definitions, verifies the meshes and pavilion variants, and stages both standalone viewers in `dist/`. GitHub Pages publishes that directory only after the checks pass.

To preview the same output locally, run `python3 -m http.server 8080 --directory dist` after building.

GitHub Actions includes Google Tag Manager (`GTM-N3VDGGNN`) on the published studio and atlas. Local builds and the standalone HTML files omit analytics.

## 授權 · License

Original architectural models (OpenSCAD definitions and STL geometry), drawings and documentation are licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Credit [shi-yan and contributors](https://github.com/shi-yan/yingzaofashi), link to the license and indicate changes. Reuse must be noncommercial. Share adaptations under the same license.

See [LICENSE](LICENSE) for the scope and full terms. The application and build software are outside this grant. Historical texts and third-party materials retain their existing status. See the [Three.js](assets/js/vendor/LICENSE) and [EZ Tree](assets/js/vendor/ez-tree.LICENSE) notices.
