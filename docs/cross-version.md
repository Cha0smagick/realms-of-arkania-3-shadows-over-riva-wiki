# Cross-version analysis — German 1.12 / English 1.01 / Spanish 1997

How the three PC builds of *Shadows over Riva* differ, measured, not guessed. Everything here is
reproducible from `docs/re/` — scripts, inputs and raw output, see `docs/re/README.md`.

## 1. Identification

| Build | File | Size | MD5 |
|---|---|---|---|
| German 1.12 | `DSA3/RIVA.EXE` | 2,477,899 | `fb8f5fc3ba5454c7344c17aaf362de35` |
| English 1.01 | `RIVA.EXE.en` | 2,464,255 | `26965fbeaa654fbafb56ca90212f3f73` |
| Spanish 1997 | `RIVA.EXE` | 2,511,703 | `9dc55716d5acafbf5bcb220aa856db51` |

What each binary says about itself, read out of its data segment. The game's own version field is the
string that follows the `Master` tag (`Master\0V1.12`); the `V0.01` present in all three is the save-game
format version, and the `$Id: … 1.12 1995/…` lines belong to a bundled third-party library, not to the game:

| Build | `Master` version | Source paths |
|---|---|---|
| German | `V1.12` | `p:\riva\source\cpp\ace.cpp` (284) |
| English | `V1.01` | `p:\riva\source\cpp\ace.cpp` (281) |
| Spanish | **absent** | `\source\cpp\ACE.CPP` (287) |

The German and English builds carry the **same absolute source paths**, so they were compiled on the same
machine. The Spanish build has a different tree (no drive letter, upper-case names), no `Master` version
field, and a file date of 1997-08-19 against 1997-05-05 for German 1.12. It is an independent later build,
not a translation of 1.12.

## 2. Structure

All three are bound DOS/4GW Professional 2.00 executables and share their prologue byte for byte:

| Region | File range | Bytes | Status |
|---|---|---|---|
| DOS/4GW extender | `0x00000–0x38D64` | 232,804 | identical in all three |
| Inner linker stub | `0x38D64–0x3B9F4` | 11,408 | identical in all three |
| LE header | `0x3B9F4` | — | same offset in all three |

LE header (verified offsets, `leinfo.py`):

| Field | German | English | Spanish |
|---|---|---|---|
| Pages | 427 | 425 | 434 |
| Page size | 4,096 | 4,096 | 4,096 |
| Image bytes | 1,746,407 | 1,737,371 | 1,776,115 |
| Objects | 2 (code + data) | 2 | 2 |
| Code base / size | `0x10000` / 1,627,696 | `0x10000` / 1,618,224 | `0x10000` / 1,656,112 |
| Data base / size | `0x1A0000` / 228,672 | `0x1A0000` / 226,816 | `0x1B0000` / 234,736 |
| Code entry (EIP) | `0x14DE10` | `0x14B930` | `0x154DD0` |
| Stack (ESP) | `0x37D40` | `0x37600` | `0x394F0` |

The page-data block ends at end of file in all three: `data = filesize − image`. It begins with
`CC EB FD 90 90 …` (the Watcom startup padding) in all three. Code offset for a linear address is
`data + (addr − 0x10000)`; this was checked against 30 module starts from the reconstructed source, 27 of
which land on a plausible function prologue (the other three on a `ret`-terminated stub and a body).

Spanish code is 28,416 bytes larger than German and its data segment sits one 64 KB page higher — the
translation grew the data segment past a boundary, which moved every absolute reference in the code.

## 3. Code similarity

Method: 32-byte windows every 512 bytes in the German code segment; keep the ones that occur exactly once
in the target file; those anchor pairs define piecewise-constant file-offset deltas; compare every byte
inside each anchor interval.

| Pair | Bytes compared | Byte-identical |
|---|---|---|
| German → English | 1,746,383 | **1,571,599 (90.0%)** |
| German → Spanish | 1,746,407 | **1,327,380 (76.0%)** |
| Data segment DE→EN | 115,355 | 54.2% |
| Data segment DE→ES | 116,199 | 39.1% |

Lower bounds, not upper bounds: a reference to an absolute address changes 4 bytes in a way that scores as
"different" even when the source line is identical.

## 4. Divergence hotspots

Anchor intervals ≥ 1 KB with the lowest identity. Module names from the reconstructed source.

German → English: `lang_fin` 8.3% (9,216 B), `itemdist_t1` 10.9%, `alloc_t1` 12.6%,
`lang_swe_rand910a` 17.1%, `hyperhlp_t1` 37.4%.

German → Spanish: `textstub` 6.6%, `lang_swe_rand910a` 7.0%, `diary2` 7.4%, `fight_t2` 8.2%,
`gz_05dec0` 8.8%, `gz_02d9c0_t1` 9.0%.

The English divergence concentrates in text/help/item-name modules. The Spanish one reaches into the fight
and UI modules, consistent with its separate source tree.

## 5. Function-level comparison

Byte comparison punishes embedded addresses. The 6,136 functions of the reconstructed German source were
therefore compared again by disassembling both sides with Capstone (`CS_MODE_32`) and **dropping every
immediate value and displacement**: what is compared is the instruction sequence plus operand shapes.

| Verdict | English | Spanish |
|---|---|---|
| Identical instruction sequence | **5,947 (96.9%)** | **5,742 (93.6%)** |
| Similar (a few instructions differ) | 135 (2.2%) | 179 (2.9%) |
| Different | 54 (0.9%) | 215 (3.5%) |

The English build is the same program with different addresses. The Spanish build is the same engine, rebuilt
with more changes: `tdmkey_t1`, `hyperhlp_t1`, `lang_fin`, `lang_swe_rand910a` and `mine1_t1` carry most of them.

Scripts: `docs/re/funcsig.py` (comparison) and `docs/re/verdict.py` (classification and fix verdicts).

## 6. Fix portability

Each of the 52 fixes names the function it repairs. That function was compared by instruction sequence in the
other two builds:

| Verdict for the 52 fixes | English | Spanish |
|---|---|---|
| Identical — bug present, fix applies | **51** | **48** |
| Similar — check by hand | 1 (`R092 lang_cze`) | 2 (`R033`, `R092`) |
| Different — re-derive | 0 | 2 (`R003 cdaudio_t1`, `R084 diary`) |

The caveat is mechanical: the German patch writes at absolute offsets, which differ in the other builds, so
each fix must be **re-based on the function's address there**. What the table rules out is the expensive case —
a bug that does not exist because the other build wrote different code.

Byte-level cross-check, for the record (the patch's exact ranges located in the other builds):

| Patch | Change sites | Identical in English | Identical in Spanish |
|---|---|---|---|
| `RIVA_FIX_WICHTIG` (31 fixes, stage A) | 280 | 213 (76.1%) | 206 (73.6%) |
| `RIVA_FIX_ALLES` (52 fixes, A+B) | 266 | 209 (78.6%) | 204 (76.7%) |

The gap between 76% and 51 of 52 is the point: bytes differ wherever an address sits inside the patched range,
instructions do not.

## 7. The 52 fixes with their functions

`R_FIX.H` documents each switch with module and function address; `docs/re/fix_versions.json` holds the parsed
table and `docs/re/funcverdict.json` the per-function verdicts.

## 8. What is not measured yet

- A ready-to-apply patch for the English and Spanish builds. The code is there; the addresses are not, so each
  fix has to be re-based. That is the remaining work of M13.9 and what M13.10 must publish.
- Fixes whose repair is a data-table change rather than code (instruction identity cannot see those).
- `RIVA.ALF` content across versions (text is compressed; needs the LZ for the text bank).
- The Spanish build's extra 28,416 bytes of code, unit by unit.
