# Font assets

- `PretendardVariable.woff2` is the unmodified official Pretendard variable font. Source: https://github.com/orioncactus/pretendard/tree/main/packages/pretendard/dist/web/variable
- `GGMUIVariable.woff2` is a subset for this website, distributed under the same SIL Open Font License. The font family and PostScript identifiers were renamed to GGM UI / GGMUIVariable. Original copyright and license metadata remain intact. Glyph outlines, retained metrics and the weight axis are preserved.
- `OFL.txt` contains the original license.

The small UI font is preloaded. The complete Pretendard face remains in the CSS font stack and is downloaded if new text requires characters outside the subset. Do not remove the full fallback font when updating reviews or editor fields.

To regenerate after content changes, run `python3 scripts/build-ui-font.py` from the repository. It requires fontTools and Node.js, and uses Node's built-in Brotli codec without network access. The script verifies characters, metrics, variation axes and copyright/license metadata before replacing the subset.
