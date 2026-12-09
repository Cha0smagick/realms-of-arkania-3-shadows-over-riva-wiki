# Reproducing the cross-version analysis

Scripts and raw output behind `docs/cross-version.md` and the `/versions/` page.

## Inputs

Three executables. The German and English ones are named differently on purpose so that all three can sit
in one folder:

| Build | Expected file | Size | MD5 |
|---|---|---|---|
| German 1.12 | `DSA3/RIVA.EXE` | 2,477,899 | `fb8f5fc3ba5454c7344c17aaf362de35` |
| English 1.01 | `RIVA.EXE.en` | 2,464,255 | `26965fbeaa654fbafb56ca90212f3f73` |
| Spanish 1997 | `RIVA.EXE` | 2,511,703 | `9dc55716d5acafbf5bcb220aa856db51` |

Paths are hard-coded at the top of each script (they assume the GOG install layout). Change `P` and you are
done — nothing else is machine-specific.

## Scripts

| File | What it does | Output |
|---|---|---|
| `leinfo.py` | Parses the MZ + LE headers of the three binaries: page count, image size, objects, entry point, stack. | console |
| `m138b.py` | Content-anchored alignment (32-byte windows, 512-byte step, unique in target) and byte comparison; attributes every aligned interval to a module of the reconstructed German source. | `m13.json` |
| `fixver.py` | Early byte-window locator: parses the 52 fix switches out of `R_FIX.H` and reads the first 128 bytes of each named function. Superseded by `funcsig.py` for verdicts; its output still feeds M13.10. | `fix_versions.json` |
| `funcsig.py` | Function-level comparison: disassembles both sides with Capstone, drops every immediate and displacement, compares instruction sequences. | `funcsample.json` |
| `verdict.py` | Classifies `funcsample.json`, aggregates by module and produces the per-fix verdicts. | `funcverdict.json` |
| `calibra.py` | Finds the Riva map origin: reads `d_1a0388` from the binary data segment and scores each candidate by whether the 31 places land on built ground. | console |

`sites.py` (not included here) produces `runs.json`: it applies the binary patches
`RIVA_FIX_WICHTIG.ndp` / `RIVA_FIX_ALLES.ndp` to the German binary and records every byte range they rewrite.
`runs.json` is the committed result, so `m138b.py` can be run without the patch toolchain.

## Data

| File | Content |
|---|---|
| `runs.json` | Change ranges of the two patches, in German-binary coordinates. |
| `m13.json` | Full output: layouts, module table, anchors, aligned intervals, per-site classification. |
| `fix_versions.json` | The 52 fixes with module, function addresses and the early 128-byte window figures. |
| `funcverdict.json` | Per-function verdicts for 6,136 functions plus the 52 fix verdicts. |

## Known limits

- The alignment uses a locally constant file-offset delta inside each anchor interval. Where a build inserts
  or removes bytes *inside* such an interval, the tail of the interval scores as different.
- Instruction identity ignores immediate values and displacements by design. It cannot see a fix whose repair
  is a constant or a data table rather than a change of instruction.
- Linear addresses are the German build's. They are valid for the reconstructed source, not for EN/ES.
