"""Check the trailer timeline, captures, and optionally the iOS exports."""
import argparse
import json
from pathlib import Path
import subprocess


def require(condition, message):
    if not condition:
        raise ValueError(message)


def probe(path):
    data = subprocess.check_output([
        "ffprobe", "-v", "error", "-count_packets", "-show_streams", "-show_format",
        "-of", "json", path,
    ])
    return json.loads(data)


def check_movie(folder):
    timeline = json.loads((folder / "timeline.json").read_text())
    shots = [Path(c["file"]).stem for c in timeline["timeline"]]
    cut = shots.index("10b-three-tiers")
    require(shots[cut:cut+5] == ["10b-three-tiers", "10c-tower-section", "10d-default-section",
                                 "11-reset", "12-explode"], "Cutaway sequence is incomplete")
    require(shots[-2:] == ["24-manual", "25-url"], "Missing end card")
    captions = timeline["captions"]
    require(len(captions) == 11 and "1103" in captions[1]["text"] and "AI" in captions[2]["text"], "Expected separate history and digitization captions")
    for i, caption in enumerate(captions):
        limit = captions[i+1]["start"] if i+1 < len(captions) else timeline["seconds"]
        require(0 <= caption["start"] < caption["end"] <= limit, "Invalid caption timing")
    previous = 0
    for clip in timeline["timeline"]:
        path = folder / clip["file"]
        video = probe(path)["streams"][0]
        require(clip["startFrame"] == previous, f"Gap before {path}")
        previous += int(video["nb_read_packets"])
        require(clip["endFrame"] == previous, f"Frame count mismatch in {path}")
        require((video["width"], video["height"]) == (timeline["width"], timeline["height"]),
                f"Unexpected resolution in {path}")
        if path.stem == "21-sequence":
            require(len(clip["cues"]) == 53, "Expected 53 assembly steps")
        if path.stem == "24-manual":
            pages = [c["name"] for c in clip["cues"] if c["name"].startswith("Page ")]
            require(pages == [f"Page {i}" for i in (1, 2, 3, 84, 85, 86, 87)], "Wrong PDF pages")
    movie = folder / "trailer.webm"
    require(int(probe(movie)["streams"][0]["nb_read_packets"]) == previous, "Joined frame count mismatch")
    last = subprocess.check_output([
        "ffmpeg", "-v", "error", "-sseof", "-1.5", "-i", folder / "clips/24-manual.webm", "-vf",
        "scale=1:1,format=gray", "-f", "rawvideo", "pipe:1",
    ])
    require(last and last[0] > 150 and last[-1] < 4, "Missing closing fade")
    title = subprocess.check_output([
        "ffmpeg", "-v", "error", "-sseof", "-1", "-i", movie, "-frames:v", "1",
        "-vf", "scale=480:270,format=gray", "-f", "rawvideo", "pipe:1",
    ])
    require(title and max(title) > 160 and sum(title)/len(title) < 20, "Missing light URL on black")
    print(f"Verified {len(timeline['timeline'])} clips and {previous} joined frames")


def check_mp4(path, height, sound, duration):
    info = probe(path)
    streams = info["streams"]
    require(len(streams) == 1 + int(sound), f"Wrong track count in {path}")
    video = streams[0]
    expected = dict(codec_name="h264", codec_tag_string="avc1", profile="High",
                    level=41 if height == 1080 else 31, pix_fmt="yuv420p",
                    width=height * 16 // 9, height=height, avg_frame_rate="30/1")
    if sound:
        for key, value in dict(codec_name="aac", profile="LC", sample_rate="48000", channels=2).items():
            require(streams[1][key] == value, f"Wrong audio {key} in {path}")
        require(abs(float(streams[1]["duration"]) - duration) < 0.1, f"Audio duration mismatch in {path}")
    for key, value in expected.items():
        require(video[key] == value, f"Wrong video {key} in {path}")
    require(abs(float(video["duration"]) - duration) < 0.05, f"Video duration mismatch in {path}")
    with path.open("rb") as file:
        head = file.read(1024 * 1024)
    require(b"moov" in head and (b"mdat" not in head or head.index(b"moov") < head.index(b"mdat")),
            f"Missing fast start in {path}")
    subprocess.run(["ffmpeg", "-v", "error", "-xerror", "-i", path, "-f", "null", "-"], check=True)
    print("Verified", path)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--out", type=Path, default=Path(__file__).resolve().parent / "generated")
    parser.add_argument("--mp4", choices=["silent", "all"], help="Also verify silent or all four MP4s")
    args = parser.parse_args()
    check_movie(args.out)
    if args.mp4:
        seconds = float(probe(args.out / "trailer.webm")["format"]["duration"])
        for size in (1080, 720):
            for variant in (["silent", "sound"] if args.mp4 == "all" else ["silent"]):
                check_mp4(args.out / f"trailer-{size}p-{variant}.mp4", size, variant == "sound", seconds)
