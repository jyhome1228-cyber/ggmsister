#!/usr/bin/env python3
"""Build the site UI font using fontTools and Node's built-in Brotli codec.

No installs or network access. The original licensed font is never modified.
Run after changing site HTML, JS or CSS; output retains the current UI charset,
Latin-1, punctuation, Korean jamo and all required OpenType glyph dependencies.
The complete Pretendard font remains available as the CSS fallback.
"""

from __future__ import annotations

import hashlib
import json
import os
from pathlib import Path
import shutil
import subprocess
import sys
import types
import tempfile


REPO = Path(__file__).resolve().parents[1]
_TEMPORARY = tempfile.TemporaryDirectory(prefix="ggm-ui-font-")
QA = Path(_TEMPORARY.name)
SOURCE = REPO / "assets/fonts/PretendardVariable.woff2"
OUTPUT = REPO / "assets/fonts/GGMUIVariable.woff2"
NODE = os.environ.get("CODEX_PRIMARY_RUNTIME_NODE") or shutil.which("node")
if not NODE:
    raise RuntimeError("Node is required for the local Brotli codec.")

NODE_CODEC = r"""
const fs = require('node:fs');
const zlib = require('node:zlib');
const input = fs.readFileSync(0);
const action = process.argv[1];
if (action === 'decompress') {
  process.stdout.write(zlib.brotliDecompressSync(input));
} else if (action === 'compress') {
  const c = zlib.constants;
  const params = {};
  params[c.BROTLI_PARAM_MODE] = Number(process.argv[2]);
  params[c.BROTLI_PARAM_QUALITY] = Number(process.argv[3]);
  params[c.BROTLI_PARAM_LGWIN] = Number(process.argv[4]);
  process.stdout.write(zlib.brotliCompressSync(input, { params }));
} else {
  throw new Error('Unknown codec action');
}
"""


def node_codec(action: str, data: bytes, mode=0, quality=11, lgwin=22) -> bytes:
    result = subprocess.run(
        [NODE, "-e", NODE_CODEC, action, str(mode), str(quality), str(lgwin)],
        input=bytes(data), capture_output=True, check=True, timeout=55,
    )
    return result.stdout


# Expose only the APIs read by fontTools.ttLib.woff2, within this process.
bridge = types.ModuleType("brotli")
bridge.MODE_GENERIC = 0
bridge.MODE_TEXT = 1
bridge.MODE_FONT = 2
bridge.decompress = lambda data: node_codec("decompress", data)
bridge.compress = lambda data, mode=0, quality=11, lgwin=22: node_codec(
    "compress", data, mode, quality, lgwin
)
sys.modules["brotli"] = bridge

from fontTools import subset  # noqa: E402
from fontTools.ttLib import TTFont  # noqa: E402


def axes(font):
    return [
        [a.axisTag, a.minValue, a.defaultValue, a.maxValue]
        for a in font["fvar"].axes
    ]


def rename_family(font):
    names = font["name"]
    replacements = {
        1: "GGM UI",
        3: "GGM UI Variable; UI subset of OFL licensed font; 1.0",
        4: "GGM UI Variable",
        6: "GGMUIVariable",
        16: "GGM UI",
        21: "GGM UI",
        25: "GGMUI",
    }
    for record in list(names.names):
        if record.nameID in replacements:
            names.setName(
                replacements[record.nameID], record.nameID,
                record.platformID, record.platEncID, record.langID,
            )
    for name_id, value in replacements.items():
        names.setName(value, name_id, 3, 1, 0x409)
    # Named instances can carry distinct PostScript name records.
    for instance in font["fvar"].instances:
        postscript_id = getattr(instance, "postscriptNameID", 0xFFFF)
        # The default instance can share name ID 6 with the base font.
        # Keep its already renamed GGMUIVariable PostScript name intact.
        if postscript_id not in {0xFFFF, 6}:
            style = names.getDebugName(instance.subfamilyNameID) or "Regular"
            suffix = "".join(c for c in style if c.isascii() and c.isalnum())
            value = "GGMUI-" + (suffix or "Regular")
            for record in list(names.names):
                if record.nameID == postscript_id:
                    names.setName(value, postscript_id, record.platformID,
                                  record.platEncID, record.langID)
    # Copyright, license text and license URL records remain unchanged.


def unicode_ranges(codes):
    ranges = []
    for code in sorted(codes):
        if ranges and code == ranges[-1][1] + 1:
            ranges[-1][1] = code
        else:
            ranges.append([code, code])
    return ", ".join(
        f"U+{start:X}" if start == end else f"U+{start:X}-{end:X}"
        for start, end in ranges
    )


def main():
    QA.mkdir(parents=True, exist_ok=True)
    original_bytes = SOURCE.read_bytes()
    original_sha256 = hashlib.sha256(original_bytes).hexdigest()
    font = TTFont(SOURCE, recalcTimestamp=False)
    original_cmap = dict(font.getBestCmap())
    original_axes = axes(font)
    original_family = font["name"].getDebugName(1)
    legal_names = {
        (n.nameID, n.platformID, n.platEncID, n.langID): bytes(n.string)
        for n in font["name"].names if n.nameID in {0, 13, 14}
    }

    source_files = sorted(
        p for p in REPO.rglob("*")
        if p.is_file() and p.suffix.lower() in {".html", ".js", ".css"}
        and not any(x in {"node_modules", ".git"} for x in p.parts)
    )
    text = "\n".join(p.read_text(encoding="utf-8") for p in source_files)
    ui_codes = {ord(c) for c in text if ord(c) >= 0x20}
    keep_ranges = [
        (0x20, 0xFF),      # Basic Latin, Latin-1, nonbreaking space
        (0x1100, 0x11FF), # Hangul jamo
        (0x2000, 0x206F), # General punctuation
        (0x20A0, 0x20CF), # Currency symbols
        (0x2190, 0x21FF), # Arrows
        (0x3000, 0x303F), # CJK punctuation
        (0x3130, 0x318F), # Hangul compatibility jamo
        (0xA960, 0xA97F), # Hangul jamo extended-A
        (0xD7B0, 0xD7FF), # Hangul jamo extended-B
        (0xFF00, 0xFFEF), # Fullwidth/halfwidth forms
    ]
    requested = set(ui_codes)
    for start, end in keep_ranges:
        requested.update(range(start, end + 1))
    retained_codes = requested.intersection(original_cmap)
    source_metrics = {
        cp: tuple(font["hmtx"].metrics[original_cmap[cp]])
        for cp in retained_codes
    }

    options = subset.Options()
    options.layout_features = ["*"]
    options.name_IDs = ["*"]
    options.name_languages = ["*"]
    options.name_legacy = True
    options.glyph_names = True
    options.notdef_glyph = True
    options.notdef_outline = True
    options.recommended_glyphs = True
    options.ignore_missing_unicodes = True
    subsetter = subset.Subsetter(options=options)
    subsetter.populate(unicodes=retained_codes)
    subsetter.subset(font)
    rename_family(font)
    font.flavor = "woff2"
    temporary = QA / "GGMUIVariable.pending.woff2"
    font.save(temporary)

    checked = TTFont(temporary, recalcTimestamp=False)
    output_cmap = checked.getBestCmap()
    assert retained_codes.issubset(output_cmap), "Requested characters lost"
    assert axes(checked) == original_axes, "Variation axes changed"
    assert checked["name"].getDebugName(1) == "GGM UI", "Family rename failed"
    assert checked["name"].getDebugName(6) == "GGMUIVariable", "PS rename failed"
    for cp, metrics in source_metrics.items():
        assert tuple(checked["hmtx"].metrics[output_cmap[cp]]) == metrics, (
            f"Metrics changed for U+{cp:04X}"
        )
    checked_legal = {
        (n.nameID, n.platformID, n.platEncID, n.langID): bytes(n.string)
        for n in checked["name"].names if n.nameID in {0, 13, 14}
    }
    assert checked_legal == legal_names, "Copyright or license records changed"
    assert SOURCE.read_bytes() == original_bytes, "Original font changed"
    output_size = temporary.stat().st_size
    savings = 1 - output_size / len(original_bytes)
    if savings < 0.15:
        raise RuntimeError(f"Insufficient savings: {savings:.1%}; output kept in QA only")
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    # Stage beside the destination so the final rename remains atomic even when
    # the operating system's temporary directory is on a different filesystem.
    staged = OUTPUT.with_suffix('.pending.woff2')
    shutil.copyfile(temporary, staged)
    os.replace(staged, OUTPUT)
    report = {
        "source": str(SOURCE),
        "output": str(OUTPUT),
        "source_family": original_family,
        "output_family": checked["name"].getDebugName(1),
        "source_bytes": len(original_bytes),
        "output_bytes": output_size,
        "reduction_percent": round(savings * 100, 2),
        "source_sha256": original_sha256,
        "output_sha256": hashlib.sha256(OUTPUT.read_bytes()).hexdigest(),
        "source_characters": len(original_cmap),
        "retained_characters": len(output_cmap),
        "ui_characters": len(ui_codes),
        "ui_characters_missing_from_original": [
            f"U+{cp:04X} {chr(cp)}" for cp in sorted(ui_codes.difference(original_cmap))
        ],
        "axes": original_axes,
        "source_files": [str(p.relative_to(REPO)) for p in source_files],
        "source_text_sha256": hashlib.sha256(text.encode()).hexdigest(),
        "metrics_verified": len(source_metrics),
        "legal_name_records_preserved": len(legal_names),
        "unicode_range_css": unicode_ranges(output_cmap),
        "fallback_required": "Keep the original Pretendard Variable family for new content.",
    }
    (QA / "subset-report.json").write_text(
        json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )
    print(json.dumps({k:v for k,v in report.items()
                      if k not in {"source_files", "unicode_range_css"}},
                     ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
