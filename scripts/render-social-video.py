"""Render the homepage share animation from the PNG and navbar SVG.

From the project root, run python scripts/render-social-video.py OUTPUT.mp4.
Requires Pillow, PyMuPDF, and FFmpeg. The site build uses the rendered MP4.
"""

import argparse
import json
from math import hypot
from pathlib import Path
import re
import subprocess

import fitz
from PIL import Image, ImageChops, ImageDraw


def stroke_points(path, progress):
    """Trace the same line segments as the navbar, at constant pen speed."""
    points = [(float(x), float(y)) for x, y in re.findall(r"[ML]([\d.]+) ([\d.]+)", path)]
    lengths = [hypot(b[0] - a[0], b[1] - a[1]) for a, b in zip(points, points[1:])]
    remaining = sum(lengths) * progress
    visible = [points[0]]
    for a, b, length in zip(points, points[1:], lengths):
        if remaining < length:
            fraction = remaining / length
            visible.append((a[0] + (b[0] - a[0]) * fraction, a[1] + (b[1] - a[1]) * fraction))
            break
        visible.append(b)
        remaining -= length
    return [(round(x - 17), round(y - 72)) for x, y in visible]


def render(output):
    component = Path("src/components/wordmark.tsx").read_text(encoding="utf-8")
    source = json.loads(re.search(r'^const artwork = (".*");$', component, re.M)[1])
    outline = re.search(r'id="signature-lettering" d="([^"]+)"', source)[1]
    strokes = [
        (attrs["d"], int(delay), int(duration), int(attrs.get("stroke-width", 22)))
        for tag in re.findall(r'<path class="signature-stroke[^>]+', source)
        for attrs in [dict(re.findall(r'([\w-]+)="([^"]*)"', tag))]
        for delay, duration in [re.search(r"--ink-delay:(\d+)ms;--ink-duration:(\d+)ms", attrs["style"]).groups()]
    ]
    canvas = (766, 209)
    svg = (
        '<svg xmlns="http://www.w3.org/2000/svg" width="766" height="209" viewBox="17 72 766 209">'
        f'<path d="{outline}" fill="white" stroke="white" stroke-width="1.6" stroke-linejoin="round"/></svg>'
    )
    with fitz.open(stream=svg.encode(), filetype="svg") as document:
        pixmap = document[0].get_pixmap(alpha=True)
        shape = Image.frombytes("RGBA", canvas, pixmap.samples).getchannel("A")

    poster = Image.open("public/assets/social-card.png").convert("RGB")
    ink = Image.new("RGB", (406, 111), "#e0dcff")
    fps = 30
    command = [
        "ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24",
        "-s", "1200x630", "-r", str(fps), "-i", "-", "-an", "-c:v", "libx264",
        "-crf", "19", "-pix_fmt", "yuv420p", "-movflags", "+faststart", str(output),
    ]
    with subprocess.Popen(command, stdin=subprocess.PIPE) as encoder:
        for index in range(4 * fps):
            time = index * 1000 / fps
            mask = Image.new("L", canvas)
            pen = ImageDraw.Draw(mask)
            for path, delay, duration, width in strokes:
                if time <= delay:
                    continue
                points = stroke_points(path, min((time - delay) / duration, 1))
                pen.line(points, fill=255, width=width, joint="curve")
                radius = width / 2
                for x, y in points:
                    pen.ellipse((x - radius, y - radius, x + radius, y + radius), fill=255)
            reveal = ImageChops.multiply(mask, shape)
            if time >= 2646:
                reveal = Image.blend(reveal, shape, min((time - 2646) / 100, 1))
            frame = poster.copy()
            frame.paste(ink, (712, 233), reveal.resize(ink.size, Image.Resampling.LANCZOS))
            encoder.stdin.write(frame.tobytes())
        encoder.stdin.close()
        if encoder.wait():
            raise SystemExit("FFmpeg could not render the share preview.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path)
    render(parser.parse_args().output)
