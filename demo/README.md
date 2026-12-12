# Recording the product trailer

Run [the recorder](trailer.mjs) from the repository root with Node 22, Google Chrome, FFmpeg with libvpx-vp9 and libass, Poppler's `pdftoppm` Liberation Sans and a Traditional Chinese font such as Noto Sans CJK TC. It reads the checked-in `Pavilion.html` and `Timber-Atlas.html`. Rebuild first if you have changed the source viewers. Playwright Core is only needed for recording.

```sh
npm install --no-save --package-lock=false playwright-core@1.51.1
node demo/trailer.mjs
```

The default is silent 1920 × 1080 at 24 fps. Use `--chrome /path/to/chrome` for a custom executable. For a smaller preview on a machine without a GPU, run the following command. Software rendering can take several minutes.

```sh
node demo/trailer.mjs --software --width 1280 --fps 10 --output-fps 30 --out demo/generated/preview
```

The recorder advances the real viewers frame by frame. It keeps one crop per turntable shot, measured across the rotation, and overlays the 營造法式 seal after cropping. The remaining shots show the app controls. PDF export runs live with sampled progress. The final scroll uses the downloaded manual, showing pages 1–3 and 84–87 without browser controls.

After the parameter tour the three-storey tower and the default pavilion each rotate through a full turn in cross section. The cutaway switches off before the exploded view. The establishing shot runs at normal speed to give the opening caption room. The parameter changes, cutaways, settings scroll and assembly sequence run at 3×. The materials tour, Timber Atlas and PDF scroll run at 2×. The sampled export runs at 9×, three times the previous speed. The last page fades to black before the project URL appears for 2.5 seconds.

The join burns eleven English captions from [titles.mjs](titles.mjs) into the edited clips and writes `captions.srt` for editing. The date in the introduction is the [1103 publication date](https://www.cambridge.org/core/journals/architectural-history/article/abs/yingzao-fashi-twelfthcentury-chinese-building-manual/0DF2D645F318E926B9A7C409795D5012). Change the captions and rerun `--only join` to revise the text without recapturing the scene.

`--fps` controls capture and `--output-fps` controls playback frame rate. It defaults to the capture rate. The preview command above preserves all ten captured frames per second when played at triple speed.

* Edit the retimed WebMs in `clips/` independently or use the assembled `trailer.webm`. The default output folder is `demo/generated/`. The numbered WebMs in the output root are the original captures. Each join reads those originals so speed changes and fades are applied once. Choose a new `--out` folder to keep a previous take.
* `timeline.json` gives absolute seconds and frame ranges, including cues for individual assembly steps. Starts are inclusive and ends are exclusive. `clips.txt` is the FFmpeg concat list. The exported PDF is `manual.pdf`.
* If recording stops, repeat the command with `--resume` to reuse completed clips from the same take. The cutaway shots also save individual frames during capture. The recorder can fill in these shots from a previous take that lacks them. Start a new take after changing the app.
* To redo one group, append `--only model`, `--only studio`, `--only sequence`, `--only atlas`, `--only export` or `--only pages` to the same command. Keep the same output folder, width and frame rate. The pages group needs `manual.pdf`. After all groups finish, run the same command with `--only join` to rebuild the movie and timeline without opening Chrome.

## MP4 export for iOS

Use FFmpeg with libx264 and its native AAC encoder. The exporter reads `demo/generated/trailer.webm`. Run from the repository root. To use a different take, pass the same `--out` directory to the recorder, exporter and verifier.

```sh
# Produce both silent videos.
node demo/export.mjs

# Later, add a soundtrack to those two files without encoding the video again.
node demo/export.mjs --audio demo/bgm/music.wav --audio-only

# Or generate all four from the WebM in one run.
node demo/export.mjs --audio demo/bgm/music.wav
```

| Resolution | Silent video | With soundtrack |
|---|---|---|
| 1920 × 1080 | `trailer-1080p-silent.mp4` | `trailer-1080p-sound.mp4` |
| 1280 × 720 | `trailer-720p-silent.mp4` | `trailer-720p-sound.mp4` |

The silent files contain a single video track. Soundtracks start at the beginning, loop if short and stop at the end of the video. Use a finished track that matches the video duration for precise musical timing. Run `--audio-only` only when the silent exports match the current edit.

The encoder targets the [iPhone playback specifications](https://support.apple.com/en-gb/112016) with H.264 High Profile at 30 fps, level 4.1 for 1080p and 3.1 for 720p. The files use 8-bit 4:2:0 video and fast start for progressive playback. Sound uses stereo AAC-LC at 48 kHz and 128 kbps. For best results start from a 1080p WebM.

## Verification

Use Python 3, FFmpeg and ffprobe to check the edit, clip boundaries, page cues and final fade. The MP4 checks inspect track metadata and decode each file. They do not exercise an actual iPhone.

```sh
python3 demo/verify.py
python3 demo/verify.py --mp4 silent
python3 demo/verify.py --mp4 all
```
