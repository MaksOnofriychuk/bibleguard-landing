#!/usr/bin/env python3
"""Cuts the site's web fonts down to the characters it uses and writes their @font-face rules.

Reads the @fontsource-variable/* packages in node_modules (the same variable fonts the site used to
load from them) and writes:
  public/fonts/<family>-<subset>[-italic].woff2   one file per family, style and script
  src/styles/fonts.css                           the @font-face rules for those files, plus the
                                                 metric-matched local fallbacks (generated: do not edit)

Run it after changing copy in a new script or alphabet (a new language, a symbol no page used before):
  python3 -m venv .venv-fonts && .venv-fonts/bin/pip install fonttools brotli
  .venv-fonts/bin/python scripts/fonts.py
The fallback metrics are measured against Georgia and Arial, so it needs them installed (macOS has both).
"""

from __future__ import annotations

import html
import json
import re
import sys
from collections import Counter
from io import BytesIO
from pathlib import Path

from fontTools.subset import Options, Subsetter
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

ROOT = Path(__file__).resolve().parent.parent
PKG = ROOT / 'node_modules' / '@fontsource-variable'
OUT = ROOT / 'public' / 'fonts'
CSS = ROOT / 'src' / 'styles' / 'fonts.css'
CYRILLIC_LOCALES = {'uk', 'ru'}

# ---------- The characters ----------

# A margin on top of what the copy uses today, so an edit in any of the eight languages does not
# fall back to a system font: whole Latin-1 and Latin Extended-A (Polish, German, Spanish, Italian,
# Portuguese), the full Russian and Ukrainian alphabets, and the typography the copy is written with.
MARGIN = (
    set(range(0x20, 0x7F))  # Basic Latin
    | set(range(0xA0, 0x100))  # Latin-1 Supplement, NBSP included
    | set(range(0x100, 0x180))  # Latin Extended-A
    | set(range(0x410, 0x450))  # А–я
    | {0x401, 0x451, 0x404, 0x454, 0x406, 0x456, 0x407, 0x457, 0x490, 0x491}  # Ё ё Є є І і Ї ї Ґ ґ
    | {0x2BC, 0x2116}  # the Ukrainian apostrophe ʼ, №
    | {0x2009, 0x200A, 0x202F, 0x2010, 0x2011, 0x2013, 0x2014}  # thin, hair and narrow spaces; hyphens and dashes
    | {0x2018, 0x2019, 0x201A, 0x201C, 0x201D, 0x201E, 0x2039, 0x203A}  # quotes
    | {0x2022, 0x2026, 0x2032, 0x2033, 0x2212, 0x20AC, 0x2122, 0x2192, 0x2713}  # • … ′ ″ − € ™ → ✓
)


def subset_of(cp: int) -> str:
    """The file a code point belongs to. Every code point has exactly one, so a page downloads a
    file only when its text needs a character from it: English pages never fetch the Cyrillic or
    Polish files, and Ukrainian pages fetch the Latin one only for spaces, digits and Latin words."""
    if 0x100 <= cp <= 0x24F:
        return 'latin-ext'
    if 0x400 <= cp <= 0x4FF or cp == 0x2116:
        return 'cyrillic'
    return 'latin'


def text_files():
    src = ROOT / 'src'
    yield from (src / 'i18n' / 'ui').glob('*.json')
    yield from (src / 'content' / 'pages').glob('**/*.md')
    yield from (src / 'data').glob('*.json')
    yield from (src / 'data').glob('*.ts')
    yield from src.glob('**/*.astro')


def strings(value):
    if isinstance(value, str):
        yield value
    elif isinstance(value, dict):
        for v in value.values():
            yield from strings(v)
    elif isinstance(value, list):
        for v in value:
            yield from strings(v)


def read_text(path: Path) -> str:
    raw = path.read_text(encoding='utf-8')
    if path.suffix == '.json':
        return '\n'.join(strings(json.loads(raw)))
    return html.unescape(raw)  # &nbsp; &mdash; and friends in the templates


def locale_of(path: Path) -> str | None:
    rel = path.relative_to(ROOT / 'src').parts
    if rel[:2] == ('i18n', 'ui'):
        return path.stem
    if rel[:2] == ('content', 'pages'):
        return rel[2]
    return None


def collect():
    """All characters of the copy, and their frequencies in Latin-script and Cyrillic text."""
    used: set[int] = set()
    freq = {'latin': Counter(), 'cyrillic': Counter()}
    for path in text_files():
        text = read_text(path)
        used |= {ord(c) for c in text if ord(c) >= 0x20}
        loc = locale_of(path)
        if loc is not None:
            freq['cyrillic' if loc in CYRILLIC_LOCALES else 'latin'].update(c for c in text if c.isalpha() or c == ' ')
    return used, freq


# ---------- The faces ----------

# family, file stem, style, fontsource axis set, axes pinned.
# The serif faces are only ever set at weight 400 (titles, verses and the hero's italic accent), so
# their weight axis is pinned there; optical size stays variable, because `font-optical-sizing: auto`
# draws the headlines (up to 92 px) and the phone mock-ups' verses (down to 6 px) from it.
# The sans faces keep their weight axis: the copy uses 400 to 900.
FACES = [
    ('Newsreader Variable', 'newsreader', 'normal', 'opsz', {'wght': 400}),
    ('Newsreader Variable', 'newsreader', 'italic', 'opsz', {'wght': 400}),
    ('Figtree Variable', 'figtree', 'normal', 'wght', {}),
    ('Literata Variable', 'literata', 'normal', 'opsz', {'wght': 400}),
    ('Literata Variable', 'literata', 'italic', 'opsz', {'wght': 400}),
    ('Inter Variable', 'inter', 'normal', 'wght', {}),
]
SUBSETS = ['latin', 'latin-ext', 'cyrillic']

# The OpenType features browsers apply to text by default; nothing on the site turns on others
# (no font-feature-settings or font-variant), so the fraction, tabular and other alternates go.
FEATURES = ['ccmp', 'locl', 'mark', 'mkmk', 'kern', 'liga', 'clig', 'calt', 'rlig', 'rvrn']


def source(stem: str, subset: str, axes: str, style: str) -> Path:
    return PKG / stem / 'files' / f'{stem}-{subset}-{axes}-{style}.woff2'


def out_name(stem: str, subset: str, style: str) -> str:
    return f'{stem}-{subset}{"-italic" if style == "italic" else ""}.woff2'


def make_subset(src: Path, cps: set[int], pin: dict) -> bytes:
    font = TTFont(src)
    opts = Options()
    opts.layout_features = FEATURES
    opts.name_IDs = ['*']  # keeps the copyright and licence strings the OFL asks to travel with the font
    opts.name_languages = ['*']
    opts.notdef_outline = True
    opts.flavor = 'woff2'
    sub = Subsetter(opts)
    sub.populate(unicodes=cps)
    sub.subset(font)
    if pin:
        font = instancer.instantiateVariableFont(font, pin, updateFontNames=False)
    font.flavor = 'woff2'
    font.recalcTimestamp = False  # keeps the source's date, so a re-run with the same copy changes no bytes
    buf = BytesIO()
    font.save(buf)
    return buf.getvalue()


def ranges(cps: set[int]) -> str:
    out, run = [], []
    for cp in sorted(cps):
        if run and cp == run[-1] + 1:
            run.append(cp)
            continue
        if run:
            out.append(run)
        run = [cp]
    if run:
        out.append(run)
    return ', '.join(f'U+{r[0]:X}' if len(r) == 1 else f'U+{r[0]:X}-{r[-1]:X}' for r in out)


# ---------- Metric-matched fallbacks ----------

SYSTEM = Path('/System/Library/Fonts/Supplemental')
# family, style, weight descriptor, local() names, the system file measured, web face measured at
# (style, coordinates), text sample. The serif is measured at optical size 44, the hero headline's
# size on a phone, where a re-wrap on swap would cost the most layout shift.
FALLBACKS = [
    ('Newsreader', 'normal', '400', ['Georgia'], 'Georgia.ttf', ('newsreader', 'normal', {'wght': 400, 'opsz': 44}), 'latin'),
    ('Newsreader', 'italic', '400', ['Georgia Italic', 'Georgia-Italic'], 'Georgia Italic.ttf', ('newsreader', 'italic', {'wght': 400, 'opsz': 44}), 'latin'),
    ('Figtree', 'normal', '400 500', ['Arial', 'ArialMT', 'Helvetica', 'Liberation Sans', 'Arimo'], 'Arial.ttf', ('figtree', 'normal', {'wght': 400}), 'latin'),
    ('Figtree', 'normal', '600 900', ['Arial Bold', 'Arial-BoldMT', 'Helvetica Bold', 'Liberation Sans Bold', 'Arimo Bold'], 'Arial Bold.ttf', ('figtree', 'normal', {'wght': 600}), 'latin'),
    ('Literata', 'normal', '400', ['Georgia'], 'Georgia.ttf', ('literata', 'normal', {'wght': 400, 'opsz': 44}), 'cyrillic'),
    ('Literata', 'italic', '400', ['Georgia Italic', 'Georgia-Italic'], 'Georgia Italic.ttf', ('literata', 'italic', {'wght': 400, 'opsz': 44}), 'cyrillic'),
    ('Inter', 'normal', '400 500', ['Arial', 'ArialMT', 'Helvetica', 'Liberation Sans', 'Arimo'], 'Arial.ttf', ('inter', 'normal', {'wght': 400}), 'cyrillic'),
    ('Inter', 'normal', '600 900', ['Arial Bold', 'Arial-BoldMT', 'Helvetica Bold', 'Liberation Sans Bold', 'Arimo Bold'], 'Arial Bold.ttf', ('inter', 'normal', {'wght': 600}), 'cyrillic'),
]


def advances(font: TTFont) -> dict[int, float]:
    upm = font['head'].unitsPerEm
    hmtx = font['hmtx']
    return {cp: hmtx[g][0] / upm for cp, g in font.getBestCmap().items()}


def web_metrics(stem: str, style: str, coords: dict):
    """Advance widths (in em) over all of a face's scripts, and its vertical metrics, at one instance."""
    adv, vert = {}, None
    axes = next(a for f, s, st, a, _ in FACES if s == stem and st == style)
    for subset in SUBSETS:
        src = source(stem, subset, axes, style)
        if not src.exists():
            continue
        font = TTFont(src)
        present = {a.axisTag for a in font['fvar'].axes}
        font = instancer.instantiateVariableFont(font, {k: v for k, v in coords.items() if k in present})
        adv.update(advances(font))
        if vert is None:
            upm, hhea = font['head'].unitsPerEm, font['hhea']
            vert = (hhea.ascent / upm, -hhea.descent / upm, hhea.lineGap / upm)
    return adv, vert


def average(adv: dict[int, float], freq: Counter, common: set[int]) -> float:
    total = sum(n for c, n in freq.items() if ord(c) in common)
    return sum(adv[ord(c)] * n for c, n in freq.items() if ord(c) in common) / total


def fallback_rules(freq) -> list[str]:
    rules = []
    for family, style, weight, local, sysfile, (stem, wstyle, coords), sample in FALLBACKS:
        path = SYSTEM / sysfile
        if not path.exists():
            sys.exit(f'{path} is missing: the fallback metrics are measured against it')
        sys_adv = advances(TTFont(path))
        web_adv, (asc, desc, gap) = web_metrics(stem, wstyle, coords)
        common = set(web_adv) & set(sys_adv)
        size = average(web_adv, freq[sample], common) / average(sys_adv, freq[sample], common)
        # As in next/font and Fontaine: the overrides are scaled by size-adjust in the browser, so
        # they are divided by it here to land on the web font's own ascent and descent.
        srcs = ', '.join(f"local('{n}')" for n in local)
        rules.append(
            '@font-face {\n'
            f"  font-family: '{family} Fallback';\n"
            f'  font-style: {style};\n'
            f'  font-weight: {weight};\n'
            f'  src: {srcs};\n'
            f'  size-adjust: {size * 100:.2f}%;\n'
            f'  ascent-override: {asc / size * 100:.2f}%;\n'
            f'  descent-override: {desc / size * 100:.2f}%;\n'
            f'  line-gap-override: {gap / size * 100:.2f}%;\n'
            '}'
        )
    return rules


# ---------- Main ----------


def main():
    used, freq = collect()
    wanted = {cp for cp in used | MARGIN if cp >= 0x20}
    OUT.mkdir(parents=True, exist_ok=True)
    for old in OUT.glob('*.woff2'):
        old.unlink()

    rules, covered, total = [], set(), 0
    for family, stem, style, axes, pin in FACES:
        for subset in SUBSETS:
            src = source(stem, subset, axes, style)
            if not src.exists():
                continue
            cmap = TTFont(src).getBestCmap()
            cps = {cp for cp in wanted if subset_of(cp) == subset and cp in cmap}
            if not cps:
                continue
            name = out_name(stem, subset, style)
            data = make_subset(src, cps, pin)
            (OUT / name).write_bytes(data)
            covered |= cps
            total += len(data)
            print(f'{name:36} {len(cps):4} chars {len(data) / 1024:6.1f} KB  (was {src.stat().st_size / 1024:.1f} KB)')
            if 'wght' in pin:
                weight = str(pin['wght'])
            else:
                w = next(a for a in TTFont(src)['fvar'].axes if a.axisTag == 'wght')
                weight = f'{int(w.minValue)} {int(w.maxValue)}'
            rules.append(
                '@font-face {\n'
                f"  font-family: '{family}';\n"
                f'  font-style: {style};\n'
                f'  font-weight: {weight};\n'
                '  font-display: swap;\n'
                f"  src: url('/fonts/{name}') format('woff2');\n"
                f'  unicode-range: {ranges(cps)};\n'
                '}'
            )
    print(f'total {total / 1024:.1f} KB')

    missing = sorted(cp for cp in used if cp >= 0x20 and cp not in covered)
    if missing:
        print('drawn by a system font (no source font has them):', ' '.join(f'{chr(c)} U+{c:04X}' for c in missing))

    CSS.write_text(
        '/* Generated by scripts/fonts.py: do not edit by hand.\n'
        '   The variable fonts from @fontsource-variable, cut down to the characters the copy uses (plus a\n'
        '   margin) and served from public/fonts. One file per family, style and script: unicode-range makes\n'
        '   a page download only the scripts its text contains. The serif weight axis is pinned at 400 (the\n'
        '   only weight the serifs are set in); optical size and the sans weight axis stay variable. */\n\n'
        + '\n\n'.join(rules)
        + '\n\n/* Local fonts scaled to the web fonts\' widths and vertical metrics, so text set in them while the\n'
        '   web fonts load wraps the same way and the swap moves nothing. Measured by scripts/fonts.py. */\n\n'
        + '\n\n'.join(fallback_rules(freq))
        + '\n'
    )
    print(f'wrote {CSS.relative_to(ROOT)}')


if __name__ == '__main__':
    main()
