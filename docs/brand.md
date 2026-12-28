# Nómada digital — signal above the noise

## Identity

The continuous N-shaped signal is the visual signature: a small perturbation in
a readable waveform rather than a microphone, gradient or stock illustration.
The waveform in the artwork is decorative, not a recording or measurement.

| Role                                              | Value     |
| ------------------------------------------------- | --------- |
| Ink / background                                  | `#0A192F` |
| Blue / surface and artwork rules                  | `#1E3951` |
| Mint / signal and action                          | `#64FFDA` |
| Ice / titles                                      | `#E2E8F0` |
| Light slate / metadata and special episode accent | `#A8B2D1` |
| Border / UI separators                            | `#233554` |

Use Arial/Helvetica bold for editorial headlines, and a monospaced system font
for dates, edition labels and metadata. No external fonts or tracking requests.
Use the mint mark on dark surfaces and the ink mark on light backgrounds.
Maintain clear space around the mark (at least one stroke width); do not stretch
it, add glow or change the waveform. Use a single highlight colour per cover.

## Assets

All publishable assets are under `public/brand/`.

- `mark.svg`, `mark-ink.svg`: scalable standalone marks.
- `wordmark.svg`: horizontal mark and name on dark backgrounds.
- `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`, `icon-512.png`:
  browser and square icon exports.
- `series-v2.jpg`: current 3000 × 3000 RGB editorial podcast cover, using the
  original mark and ink/mint/ice palette without microtext.
- `series-v2.webp`: 800 × 800 lightweight web counterpart, derived from the
  approved JPEG.
- `series-v1.jpg` / `series-v1.webp`: previous 1600 × 1600 and 800 × 800
  artwork, preserved for cached and previously shared URLs.
- `contexto-v1` and `semana-2026-51-v1`: episode-specific JPEG and WebP pairs.
- `social-v1.png`: 1200 × 630 Open Graph and Twitter image.
- `signal.svg`, `layers.svg`, `chat.svg`, `rss.svg`: consistent UI line icons.

The old public cover files remain available for previously shared or cached
URLs. Do not change published episode GUIDs, audio URLs, dates or durations
when changing covers. Use a new versioned filename for changed directory art.

## Repeatable episode artwork

The Pillow generator is a local editorial tool, not a new web build
dependency. Use Python 3 and Pillow (tested with Pillow 13.0.0). By default it
uses system Arial Bold and Andale Mono on macOS; other systems may pass paths
to equivalent fonts they are licensed to use. No font files are bundled.

```sh
python3 scripts/render-artwork.py --episode-slug semana-2027-01-v1 \
  --episode-label "SEMANA 01 / 2027" \
  --episode-title "Arquitectura" "sin humo"
```

Keep titles short, use one to three lines, and inspect the resulting square
at thumbnail size. Set the episode's `cover` to the new WebP and `feedCover`
to its JPEG in `src/data/podcast.ts`. Preserve the existing feed and audio.
Commit both generated assets with the episode's usual PR. To regenerate all
initial v1 artwork, run the script with no arguments. The approved editorial
series-v2 master is a fixed export, not an episode-template output. Use
`--special` for light slate on an additional episode.
