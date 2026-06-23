"""Extract AiDevEngine logo assets from Concept 1 source image."""
from __future__ import annotations

import base64
import io
import math
from pathlib import Path

from PIL import Image

SOURCE = Path(
    r"C:\Users\Richa\.cursor\projects\c-Users-Richa-Desktop-aidevengine-io-webiste\assets\c__Users_Richa_AppData_Roaming_Cursor_User_workspaceStorage_7439db6b06240f776bdb897e7b2e4edd_images_ChatGPT_Image_Jun_22__2026__05_21_36_PM-cc2f4ac7-ee72-409a-ab68-c455456c8554.png"
)
OUTPUT_DIR = Path(__file__).resolve().parent.parent / "public" / "assets" / "logo"


def sample_background(pixels: list[tuple[int, int, int]]) -> tuple[float, float, float]:
    r = sum(p[0] for p in pixels) / len(pixels)
    g = sum(p[1] for p in pixels) / len(pixels)
    b = sum(p[2] for p in pixels) / len(pixels)
    return r, g, b


def color_distance(
    pixel: tuple[int, int, int], bg: tuple[float, float, float]
) -> float:
    return math.sqrt(
        (pixel[0] - bg[0]) ** 2 + (pixel[1] - bg[1]) ** 2 + (pixel[2] - bg[2]) ** 2
    )


def make_transparent(img: Image.Image, threshold: float = 22.0) -> Image.Image:
    rgb = img.convert("RGB")
    w, h = rgb.size
    px = rgb.load()

    bg = sample_background(
        [
            px[0, 0],
            px[w - 1, 0],
            px[0, h - 1],
            px[w - 1, h - 1],
            px[0, h // 2],
            px[w - 1, h // 2],
            px[w // 2, 0],
            px[w // 2, h - 1],
        ]
    )

    rgba = Image.new("RGBA", (w, h))
    rgba_px = rgba.load()

    low = threshold * 0.35
    span = threshold * 0.65

    for y in range(h):
        for x in range(w):
            r, g, b = px[x, y]
            diff = color_distance((r, g, b), bg)
            alpha = int(max(0.0, min(1.0, (diff - low) / span)) * 255)
            rgba_px[x, y] = (r, g, b, alpha)

    return rgba


def content_bbox(img: Image.Image, min_alpha: int = 8) -> tuple[int, int, int, int]:
    w, h = img.size
    px = img.load()
    xs: list[int] = []
    ys: list[int] = []

    for y in range(h):
        for x in range(w):
            if px[x, y][3] >= min_alpha:
                xs.append(x)
                ys.append(y)

    if not xs:
        raise ValueError("No visible content found in image.")

    pad = 12
    left = max(min(xs) - pad, 0)
    top = max(min(ys) - pad, 0)
    right = min(max(xs) + pad + 1, w)
    bottom = min(max(ys) + pad + 1, h)
    return left, top, right, bottom


def row_activity(img: Image.Image, min_alpha: int = 8) -> list[int]:
    w, h = img.size
    px = img.load()
    counts: list[int] = []
    for y in range(h):
        count = sum(1 for x in range(w) if px[x, y][3] >= min_alpha)
        counts.append(count)
    return counts


def find_icon_text_split(img: Image.Image) -> int:
    w, h = img.size
    activity = row_activity(img)
    threshold = w * 0.015
    active = [i for i, count in enumerate(activity) if count > threshold]

    gaps: list[tuple[int, int, int]] = []
    for i in range(len(active) - 1):
        gap = active[i + 1] - active[i]
        if gap > 8:
            gaps.append((gap, active[i], active[i + 1]))

    gaps.sort(reverse=True)
    if not gaps:
        return h // 2

    _, end_icon, start_text = gaps[0]
    return (end_icon + start_text) // 2


def find_tagline_start(img: Image.Image, text_top: int, text_bottom: int) -> int:
    """Split wordmark from tagline within the text block."""
    w, _ = img.size
    px = img.load()
    activity = [
        sum(1 for x in range(w) if px[x, y][3] >= 8)
        for y in range(text_top, text_bottom)
    ]
    threshold = w * 0.01
    active = [i for i, count in enumerate(activity) if count > threshold]

    gaps: list[tuple[int, int, int]] = []
    for i in range(len(active) - 1):
        gap = active[i + 1] - active[i]
        if gap > 4:
            gaps.append((gap, active[i], active[i + 1]))

    if gaps:
        gaps.sort(reverse=True)
        _, end_wordmark, _start_tagline = gaps[0]
        return text_top + end_wordmark + 4

    return text_top + int((text_bottom - text_top) * 0.62)


def resize_high_quality(img: Image.Image, max_side: int) -> Image.Image:
    w, h = img.size
    scale = max_side / max(w, h)
    if scale >= 1:
        return img.copy()
    new_size = (max(1, int(w * scale)), max(1, int(h * scale)))
    return img.resize(new_size, Image.Resampling.LANCZOS)


def save_png(img: Image.Image, path: Path) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    img.save(path, format="PNG", optimize=True)


def png_to_data_uri(img: Image.Image) -> str:
    buffer = io.BytesIO()
    img.save(buffer, format="PNG", optimize=True)
    encoded = base64.b64encode(buffer.getvalue()).decode("ascii")
    return f"data:image/png;base64,{encoded}"


def save_svg_from_png(img: Image.Image, path: Path) -> None:
    w, h = img.size
    data_uri = png_to_data_uri(img)
    svg = f"""<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" role="img" aria-label="AiDevEngine Engine Core icon">
  <image width="{w}" height="{h}" href="{data_uri}" />
</svg>
"""
    path.write_text(svg, encoding="utf-8")


def main() -> None:
    source = Image.open(SOURCE)
    transparent = make_transparent(source)

    full_box = content_bbox(transparent)
    split_y = find_icon_text_split(transparent)

    icon_box = (full_box[0], full_box[1], full_box[2], split_y)
    text_box = (full_box[0], split_y, full_box[2], full_box[3])
    tagline_y = find_tagline_start(transparent, text_box[1], text_box[3])

    icon_rgba = transparent.crop(icon_box)
    navbar_rgba = transparent.crop((text_box[0], icon_box[1], text_box[2], tagline_y))
    hero_rgba = icon_rgba.copy()
    icon_nav = resize_high_quality(icon_rgba, 128)

    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

    save_png(icon_rgba, OUTPUT_DIR / "aidevengine-logo-icon.png")
    save_png(navbar_rgba, OUTPUT_DIR / "aidevengine-logo-full.png")
    save_png(hero_rgba, OUTPUT_DIR / "aidevengine-logo-hero.png")
    save_svg_from_png(icon_nav, OUTPUT_DIR / "aidevengine-logo-icon.svg")

    print("Created assets in", OUTPUT_DIR)
    for name in [
        "aidevengine-logo-icon.png",
        "aidevengine-logo-icon.svg",
        "aidevengine-logo-full.png",
        "aidevengine-logo-hero.png",
    ]:
        path = OUTPUT_DIR / name
        if path.suffix == ".svg":
            print(f"  {name}: {path.stat().st_size // 1024} KB")
        else:
            with Image.open(path) as img:
                print(f"  {name}: {img.size[0]}x{img.size[1]}, {path.stat().st_size // 1024} KB")


if __name__ == "__main__":
    main()
