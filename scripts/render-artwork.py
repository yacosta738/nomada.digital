#!/usr/bin/env python3
"""Render Nómada Digital's original brand assets; no network or AI needed."""
from argparse import ArgumentParser
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "brand"
INK = "#0A192F"
PAPER = "#E2E8F0"
MINT = "#64FFDA"
MUTED = "#A8B2D1"
LINE = "#1E3951"
MARK = [(12, 52), (12, 12), (26, 34), (34, 24), (52, 52), (52, 12)]


def logo(draw, x, y, size, color=MINT):
    points = [(x + a * size / 64, y + b * size / 64) for a, b in MARK]
    width = max(1, round(7 * size / 64))
    draw.line(points, fill=color, width=width, joint="curve")
    # Rounded joins remain legible at favicon size.
    radius = width / 2
    for px, py in points:
        draw.ellipse((px-radius, py-radius, px+radius, py+radius), fill=color)


def text(draw, xy, value, font, fill=PAPER):
    draw.text(xy, value, font=font, fill=fill, anchor="lt")


def trace(draw, x, y, w, h, color=MINT):
    # A quiet baseline of sampled signals, rising into the distinctive pulse.
    for i, amplitude in enumerate([.08,.14,.08,.23,.09,.16,.35,.12,.65,.27,.87,1,.48,.23,.38,.12,.2,.08,.14]):
        px = x + w * i / 18
        height = h * amplitude
        draw.line((px, y-height/2, px, y+height/2), fill=color, width=max(3,round(w/120)))


def cover(title, label, slug, accent, fonts):
    image = Image.new("RGB", (1600, 1600), INK)
    draw = ImageDraw.Draw(image)
    bold, mono = fonts
    margin = 108
    draw.rectangle((0, 0, 1600, 17), fill=accent)
    logo(draw, margin, 91, 178, accent)
    text(draw, (margin, 302), "NÓMADA DIGITAL / PODCAST", mono(46), MUTED)
    if draw.textlength(label, font=mono(42)) > 1384:
        raise ValueError("Episode label is too wide.")
    text(draw, (margin, 390), label, mono(42), accent)
    draw.line((margin, 460, 1492, 460), fill=LINE, width=3)
    # Full-width artwork, not a generic stock illustration.
    trace(draw, margin+22, 748, 1330, 315, accent)
    draw.line((margin, 944, 1492, 944), fill=LINE, width=3)
    # Fit the largest line within the square's safe area.
    size = 222 if slug == "series-v1" else 150
    while size >= 72 and max(draw.textlength(line, font=bold(size)) for line in title) > 1384:
        size -= 2
    if size < 72:
        raise ValueError("Title is too long to render legibly; shorten or split it.")
    for i, line in enumerate(title):
        text(draw, (margin, 1002+i*int(size*1.03)), line, bold(size))
    text(draw, (margin, 1490), "TECNOLOGÍA  ·  SIN HUMO", mono(40), MUTED)
    image.save(OUT / f"{slug}.jpg", quality=94, subsampling=0, optimize=True)
    image.resize((800, 800), Image.Resampling.LANCZOS).save(OUT / f"{slug}.webp", quality=92, method=6)


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("--bold-font", default="/System/Library/Fonts/Supplemental/Arial Bold.ttf")
    parser.add_argument("--mono-font", default="/System/Library/Fonts/Supplemental/Andale Mono.ttf")
    parser.add_argument("--episode-slug", help="Render one additional episode (lowercase slug)")
    parser.add_argument("--episode-label", default="RESUMEN SEMANAL")
    parser.add_argument("--special", action="store_true", help="Use the light slate special-episode accent")
    parser.add_argument("--episode-title", nargs="+", help="One quoted argument per title line (max 3)")
    args = parser.parse_args()
    fonts = (lambda size: ImageFont.truetype(args.bold_font, size),
             lambda size: ImageFont.truetype(args.mono_font, size))
    OUT.mkdir(parents=True, exist_ok=True)
    if args.episode_slug:
        import re
        if not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)+", args.episode_slug) or args.episode_slug in {"series-v1", "series-v2", "contexto-v1", "semana-2026-51-v1"}:
            parser.error("Use a new, lowercase, versioned episode slug")
        if not args.episode_title or len(args.episode_title) > 3 or any(not line.strip() for line in args.episode_title):
            parser.error("Supply one to three nonempty title lines")
        if len(args.episode_label) > 42 or any(len(line) > 60 for line in args.episode_title):
            parser.error("Use a short episode label and concise title lines")
        cover(args.episode_title, args.episode_label, args.episode_slug, "#A8B2D1" if args.special else MINT, fonts)
        return
    cover(["Nómada", "digital"], "SEÑAL ENTRE EL RUIDO", "series-v1", MINT, fonts)
    cover(["Ingeniería", "de contexto"], "ESPECIAL / IA", "contexto-v1", "#A8B2D1", fonts)
    cover(["Agentes,", "identidad y", "Keycloak"], "SEMANA 51 / 2026", "semana-2026-51-v1", MINT, fonts)
    image = Image.new("RGB", (1200, 630), INK)
    draw = ImageDraw.Draw(image)
    bold, mono = fonts
    draw.rectangle((0, 0, 1200, 8), fill=MINT)
    logo(draw, 60, 57, 110)
    text(draw, (62, 200), "Nómada", bold(128))
    text(draw, (62, 325), "digital", bold(128))
    text(draw, (64, 502), "RESUMEN TECH · SIN HUMO", mono(30), MINT)
    text(draw, (64, 558), "DOMINGOS / 09:00", mono(25), MUTED)
    draw.line((755, 62, 755, 570), fill=LINE, width=2)
    trace(draw, 786, 320, 350, 360)
    image.save(OUT / "social-v1.png", optimize=True)
    for size, name in [(32, "favicon-32.png"), (180, "apple-touch-icon.png"), (512, "icon-512.png")]:
        icon = Image.new("RGBA", (size*4, size*4), INK)
        logo(ImageDraw.Draw(icon), size*.48, size*.48, size*3.04)
        icon.resize((size, size), Image.Resampling.LANCZOS).save(OUT / name, optimize=True)


if __name__ == "__main__":
    main()
