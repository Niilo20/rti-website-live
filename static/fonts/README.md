# Bundled Noto fonts

These fonts are licensed under the SIL Open Font License, Version 1.1.
Keep the corresponding original copyright and license notice with every
distribution, including the generated static website:

| Bundled file              | Notice                              | Embedded identity              |
| ------------------------- | ----------------------------------- | ------------------------------ |
| `NotoSans-Regular.woff2`  | [Noto Sans OFL](NotoSans/OFL.txt)   | `2.015;GOOG;NotoSans-Regular`  |
| `NotoSans-Italic.woff2`   | [Noto Sans OFL](NotoSans/OFL.txt)   | `2.015;GOOG;NotoSans-Italic`   |
| `NotoSerif-Regular.woff2` | [Noto Serif OFL](NotoSerif/OFL.txt) | `2.015;GOOG;NotoSerif-Regular` |

## Sources and verification (19 November 2026)

The notices are unedited copies of the corresponding Google Fonts files at
commit `8b0a1d0f5983c89bc2b93f1b5fb55f9e252744b5`:

- [Noto Sans OFL.txt](https://github.com/google/fonts/blob/8b0a1d0f5983c89bc2b93f1b5fb55f9e252744b5/ofl/notosans/OFL.txt)
- [Noto Serif OFL.txt](https://github.com/google/fonts/blob/8b0a1d0f5983c89bc2b93f1b5fb55f9e252744b5/ofl/notoserif/OFL.txt)

Both notices have SHA-256
`cee9892f9f0cc8fe882c9e9537ee6a89621d86ee7ceaf70b02e2b2b1c25c061a`.

All three bundled fonts contain this same copyright statement as the notices:

> Copyright 2022 The Noto Project Authors (https://github.com/notofonts/latin-greek-cyrillic)

Their name-table license descriptions specify SIL Open Font License 1.1 and
link to `https://openfontlicense.org`. Their family/style names, version 2.015,
unique identifiers, copyright and license metadata match these upstream TTFs
at the same pinned Google Fonts commit:

- [NotoSans[wdth,wght].ttf](https://github.com/google/fonts/blob/8b0a1d0f5983c89bc2b93f1b5fb55f9e252744b5/ofl/notosans/NotoSans%5Bwdth%2Cwght%5D.ttf)
- [NotoSans-Italic[wdth,wght].ttf](https://github.com/google/fonts/blob/8b0a1d0f5983c89bc2b93f1b5fb55f9e252744b5/ofl/notosans/NotoSans-Italic%5Bwdth%2Cwght%5D.ttf)
- [NotoSerif[wdth,wght].ttf](https://github.com/google/fonts/blob/8b0a1d0f5983c89bc2b93f1b5fb55f9e252744b5/ofl/notoserif/NotoSerif%5Bwdth%2Cwght%5D.ttf)

Read-only FreeType inspection also confirmed matching creation/modification
timestamps, variable-axis tables (`fvar`), and Unicode character sets: 3,094
characters for Sans regular, 3,091 for Sans italic, and 2,965 for Serif regular.

### Earlier provenance limitation (resolved by the recovered package below)

[PR #10](https://github.com/Niilo20/rti-website/pull/10) describes the bundled
WOFF2 files as locally converted. They entered the main history in commit
`1b2101beb3ba73c628311ecfbc64b25a5b1c890e`; neither the original input TTFs nor
the download URLs, conversion tool/version or command were recorded there.

The pinned TTFs above are verified upstream references for the embedded identity
and corresponding notices, **not proven exact conversion inputs**. The bundled
files have fewer glyphs (4,503 / 4,459 / 3,784 versus 4,515 / 4,526 / 3,830),
and several internal tables differ despite identical Unicode coverage. This
comparison did not establish when or how those differences arose. The recovered
package comparison below resolves the font-data uncertainty; the pinned upstream
TTFs remain identity/license references, not the matching source payloads.
No production font was converted, subsetted or replaced for #79.

## Recovered Google Fonts package investigation (24 November 2026)

**Confirmed:** Font data supports derivation of all three bundled WOFF2 files
from the recovered variable TTFs listed below. Every decoded table is
byte-for-byte identical to its source table except for two conversion-related
fields in `head`. There are no unexplained outline, glyph, mapping, metadata,
layout or variation differences. This is confirmation of matching source font
data, not byte-for-byte identity of the complete TTF and WOFF2 files or proof of
the historical conversion command.

### Source archive and checksums

The owner identifies `Noto_Sans,Noto_Serif.zip` as the original Google Fonts
download, retained locally under `~/font-sources/`. It contains both families'
README/OFL files, static styles and variable TTFs. The three relevant inputs are
**variable fonts**, despite the shorter Regular/Italic production filenames;
the similarly named files in the archive's `static/` directories are not these
inputs. The archive and source TTFs are not committed or distributed here.

SHA-256 of the recovered ZIP:

```text
23e7ea643dd3c8b1392fd73cf584fbad0271f00138a9add2a64fe88cf1db7b79  Noto_Sans,Noto_Serif.zip
```

SHA-256 of the uncompressed archive members (paths relative to ZIP root):

```text
7b8cac46a1c86d2533a616b1fcf4e1926b8e39bda69034508b0df96791f56d97  Noto_Sans/NotoSans-VariableFont_wdth,wght.ttf
4bf7b366af79c434984d67eae3967e9cd7a2f51c196101c43f21a7e21e608844  Noto_Sans/NotoSans-Italic-VariableFont_wdth,wght.ttf
26485cbd00507110de7a77cd63d0ec99d356f38e5d9c0c5d07ecea1c7827ea24  Noto_Serif/NotoSerif-VariableFont_wdth,wght.ttf
```

A second local copy, `~/Downloads/Noto_Sans,Noto_Serif (1).zip`, has archive
SHA-256 `8b29a84c787ede597cc2da97646997af07b2fa90df725ca6731f5c3556c26126`.
Its member-name set and every uncompressed member's bytes match the recovered
ZIP; the archive-container bytes differ.

### Read-only comparison methodology

Used Python 3.13.16, fontTools 4.68.0 and Brotli 1.2.1 in a temporary environment
outside the repository. These are **investigation tools**, not identified
original conversion tools. Read the source members with Python `zipfile`,
opened each source with `TTFont(BytesIO(member_bytes), recalcTimestamp=False)`
and each existing WOFF2 with `TTFont(path, recalcTimestamp=False)`. No font was
saved or re-encoded. WOFF2 decompression/reconstruction happened in memory.

For each pair, compared the complete table-tag sets and each decoded table's
raw bytes via `font.reader[tag]` (rather than relying on file size or compressed
checksums). Inspected differing tables with `saveXML` and parsed `head` fields.
Also compared glyph order, glyph count and the full best Unicode cmap mapping,
and inspected names, copyright/license metadata and variable axes. Identical
raw `cmap` bytes additionally establish equality of all cmap subtables, not just
Unicode coverage or the best mapping.

| Bundled file              | Matching variable source basename           | Glyphs | Unicode characters | Identical tables / total |
| ------------------------- | ------------------------------------------- | ------ | ------------------ | ------------------------ |
| `NotoSans-Regular.woff2`  | `NotoSans-VariableFont_wdth,wght.ttf`         | 4,503  | 3,094              | 20 / 21                  |
| `NotoSans-Italic.woff2`   | `NotoSans-Italic-VariableFont_wdth,wght.ttf`  | 4,459  | 3,091              | 20 / 21                  |
| `NotoSerif-Regular.woff2` | `NotoSerif-VariableFont_wdth,wght.ttf`        | 3,784  | 2,965              | 19 / 20                  |

In every pair, these tables are byte-for-byte identical after WOFF2 decoding:

```text
GDEF GPOS GSUB HVAR OS/2 STAT avar cmap fvar gasp glyf gvar
hhea hmtx loca maxp name post prep
```

Both Sans fonts also contain an identical `MVAR`; neither Serif file has that
table. Table sets match exactly within each pair. In particular, `glyf` and
`loca` match for all glyphs, including outlines, components and glyph
instructions; `gvar` matches the outline variation data. Layout, metrics and
variation tables match, as do glyph order and character-to-glyph mappings.

The complete `name` table matches, including Noto Sans Regular, Noto Sans
Italic and Noto Serif Regular family/style identities, Version 2.015, unique
identifiers listed above, the 2022 Noto Project Authors copyright, SIL OFL 1.1
license description and `https://openfontlicense.org` license URL. All three
pairs have identical `fvar` axes (minimum / default / maximum): `wght`
100 / 400 / 900 and `wdth` 62.5 / 100 / 100. Matching raw `fvar`, `avar` and
`STAT` tables also cover named instances, axis mappings and style metadata.

### Exhaustive differences and interpretation

Only `head` differs (54 bytes in both members of every pair):

| Pair          | Source `checkSumAdjustment` | WOFF2-decoded `checkSumAdjustment` |
| ------------- | --------------------------- | --------------------------------- |
| Sans Regular  | `0x2c8e0938`                | `0x7a9164f5`                      |
| Sans Italic   | `0x25c037eb`                | `0x6f3793d7`                      |
| Serif Regular | `0x9ff998f1`                | `0x9c876f1c`                      |

For all three, `head.flags` changes from `0x0003` to `0x0803`: only bit 11 is
set. The differing byte offsets within `head` are exactly 8–11 (checksum
adjustment) and 16 (the high byte of flags). As a final comparison, zeroed
bytes 8–11 and cleared only bit 11 in temporary byte-array copies of each
`head`; the resulting 54-byte arrays matched exactly. All other header data,
including timestamps, bounds, units per em and revision, matches unchanged.

These differences are attributable to WOFF2 conversion. The
[W3C WOFF2 specification, section 5](https://www.w3.org/TR/2024/REC-WOFF2-20240808/#table_format)
requires encoders to set `head.flags` bit 11 and decoders to recalculate the
font checksum adjustment. Complete-file checksums can also depend on table
ordering, packaging and compression choices; differing compressed hashes do
not imply differing source font data. The earlier glyph-count discrepancy
against the pinned upstream references is resolved by the recovered TTFs:
the recovered sources already contain exactly the bundled glyph counts.

### License notices and closure recommendation

Both recovered `OFL.txt` members have SHA-256
`be2f3f8727ac2e18b714ad1c4336d4ddb3f3adbeb9a7f70bfab74d21f4d2b3fb`.
A line-by-line text comparison with the existing corresponding repository
notices found exactly one changed line: the archive's introductory FAQ URL is
`https://openfontlicense.org`, while the pinned notices use
`https://scripts.sil.org/OFL`. The copyright and license body match. The
existing authentic notices are preserved without modification; this is not a
byte-identity claim for the archive and repository notice files.

[Issue #79](https://github.com/Niilo20/rti-website/issues/79) can reasonably
be closed by the owner after human review and **WOLFY APPROVAL** of this
record and verification that the existing notices ship with the distribution.
No material font-data discrepancy needs further investigation. The owner's
identification of the ZIP as the original download supplies the historical
context; the original download transaction, conversion command and tool
version were not recorded and cannot be reconstructed from this comparison.
Those historical details remain unknown without weakening the confirmed
payload match. This investigation does not close the issue, authorize a merge
or approve publication; development `noindex` remains unchanged.

## Bundled file checksums (SHA-256)

```text
bedcf8859bf1c2cddae27adb9c17e47d8d9dbfc077300eb32e28d7c889850b6d  NotoSans-Regular.woff2
92b784124963b6ec123ddc4a94d9efcbab8ddeb4865ce1d0bcd30a4cfd1db78d  NotoSans-Italic.woff2
2c329dd933c5f0c86937f8aa8d0de8855b5e806c6d3c617ca2f4ecef40c8943e  NotoSerif-Regular.woff2
```

## Distribution

The existing static adapter copies `static/fonts/` to `build/fonts/` during
`pnpm build`, including this record and both notices. Their site paths are
`/fonts/NotoSans/OFL.txt` and `/fonts/NotoSerif/OFL.txt`. Preserve these files
alongside the WOFF2 assets when packaging the build. Recheck provenance and
notices if a font asset is replaced.
