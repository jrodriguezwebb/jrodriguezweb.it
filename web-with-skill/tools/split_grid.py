#!/usr/bin/env python3
"""Split a 3x3 grid mouthboard into 9 product images (WebP, 2x upscaled + sharpened).

Usage:
    .venv/bin/python tools/split_grid.py \
        --src /path/to/grid.jpeg --dst assets/img

Cells are cropped on exact thirds, upscaled 2x with LANCZOS and softened with an
unsharp mask so they stay crisp when the card renders them large.
"""
import argparse
from pathlib import Path
from PIL import Image, ImageFilter

# row-major order → output filename (maps to the catalog cards)
NAMES = [
    "croissant", "trenza", "roscon",
    "pan-barra", "palmera", "mantecado",
    "magdalena", "hogaza", "espelta",
]


def thirds(total):
    a = round(total / 3)
    b = round(2 * total / 3)
    return [0, a, b, total]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--src", required=True)
    ap.add_argument("--dst", required=True)
    ap.add_argument("--scale", type=int, default=2)
    ap.add_argument("--quality", type=int, default=88)
    args = ap.parse_args()

    dst = Path(args.dst)
    dst.mkdir(parents=True, exist_ok=True)

    im = Image.open(args.src).convert("RGB")
    W, H = im.size
    xs, ys = thirds(W), thirds(H)

    for r in range(3):
        for c in range(3):
            i = r * 3 + c
            cell = im.crop((xs[c], ys[r], xs[c + 1], ys[r + 1]))
            if args.scale != 1:
                cell = cell.resize(
                    (cell.width * args.scale, cell.height * args.scale),
                    Image.LANCZOS,
                )
            cell = cell.filter(ImageFilter.UnsharpMask(radius=1.6, percent=85, threshold=3))
            out = dst / (NAMES[i] + ".webp")
            cell.save(out, "WEBP", quality=args.quality, method=6)
            print(f"  [{i}] {NAMES[i]:10s} {cell.width}x{cell.height}  {out.stat().st_size // 1024} KB")


if __name__ == "__main__":
    main()
