---
name: raster-nodata-and-scaling
description: Plan how to shrink, trim or aggregate a large raster without changing its meaning - separate NoData from valid zero before trimming, pick an integer type with scale and offset from the stated error tolerance with the bundled calculator, keep a NoData code outside the valid range, and compare the result with the original on one tile and on grid extent and alignment. Use when someone wants a smaller float raster, wants empty borders or zeros cut, or wants a tiled or parallel aggregation checked against a single run. Not for choosing a projection, for vector data (see gis-geometry-repair-and-validate) or for running the conversion for the user.
metadata:
  tier: open
  level: L3
  domain: gis
  install: optional
  keywords: [raster, nodata, int16, scale factor, offset, trim, geotiff, tiling, aggregation, gdal]
  requires:
    bin: [node]
  approval: scripts
  verified-runtimes: [claude-code, codex-cli]
---

# Raster NoData and scaling

Shrinking a raster is safe only if "empty" and "zero" stay different things and the stored
integers decode back inside the stated tolerance. This skill plans and checks; the user runs the
conversion in their own GIS tool and confirms the numbers.

## Steps

1. State what is assumed: data type, units, value range, tolerance, NoData value, and what the
   border or fill value means. If the raster CRS or cell size is not given, say they are
   unchecked and that scaling does not change them.
2. NoData is not zero. Before trimming, list the candidate "empty" values (NoData flag, 0, other
   fill). Trim only on the NoData mask. A zero that the user says is a valid measurement stays;
   a zero border the user says is fill must be recoded to NoData first, and that is the user's
   decision, not a guess. Say that trimming on `== 0` would delete valid data and shift the
   extent.
3. Scale from the tolerance, not from habit. Rounding error is scale / 2, so the scale must be
   at most twice the tolerance, and the stored range (value / scale) must fit the integer type
   with one code kept free for NoData. Run `node scripts/scale-check.mjs <min> <max> <tolerance>`
   and read the table: report the coarsest scale that meets the tolerance, the recommended one
   with a margin, the integer type, and any scale that does not fit. Prefer a round decimal
   scale (0.01 over 0.02) when it fits, and state offset (0 for signed types).
4. NoData after conversion (required): pick an explicit integer NoData code **outside** the valid
   stored range (for example `-32768` for `int16`), explicitly state both actions: **set that code
   as the band NoData metadata flag** and **remap every old float NoData pixel to that code**. Never
   leave the old float NoData number as an ordinary integer or drop the NoData flag.
5. Verify the round trip (plan only — never fabricate a measured test result): describe decoding
   (`stored * scale + offset`), comparing with the original on valid cells only, and checking
   maximum absolute error against the tolerance (label `scale / 2` strictly as the **theoretical
   rounding bound**, never as a measured or synthetic test error). Confirm NoData cell counts are
   unchanged and valid zeros remain present.
6. Grid-extent check after trimming (required): compare the trimmed output against the original and
   confirm all four conditions so the layers still overlay: (a) **cell size unchanged**, (b) **new
   origin shifted by an exact integer multiple of the cell size** from the old origin, (c) **same
   CRS**, and (d) row and column counts equal the original minus trimmed rows/columns.
7. Tiled or parallel aggregation: run one tile (or a small window) both ways, whole-raster
   versus tiled, and compare cell by cell; check that tile edges overlap or are aligned to the
   cell grid and that the aggregation (sum, mean, count of valid) treats NoData the same in
   both. Do not report the tiled result as correct before this comparison runs.
8. Close with an explicit **"to confirm in your own GIS tool"** list (NoData flag value, decoded
   min/max range, CRS, aligned extent, and actual output file size) and state plainly that no file
   size or measured output was produced or verified here. Use only numbers the user gave or the
   calculator printed.

## Output

A short plan: assumptions, the NoData and zero decision, the calculator table, the type, scale,
offset and NoData code, the round-trip and extent checks, the tile comparison, and the list of
things only the user can confirm.
