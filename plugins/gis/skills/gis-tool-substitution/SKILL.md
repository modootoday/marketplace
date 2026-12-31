---
name: gis-tool-substitution
description: Plan a replacement of a proprietary GIS analysis tool with a free or other licensed one - name the algorithm and every parameter of the original (observer and target height, distance, curvature and refraction, cell size, units), map each to the candidate tool's option, list the defaults that differ, and compare CRS and output on a small test area before any claim of equivalence. Use when a license lacks a tool such as a viewshed, hydrology or network analysis and someone asks for an open alternative or a QGIS or GDAL equivalent. Not for installing software, for license advice or for tools that need no equivalence check. Rests on one report.
metadata:
  tier: open
  level: L2
  domain: gis
  install: optional
  keywords: [viewshed, license, alternative, qgis, gdal, grass, parameters, equivalence, arcgis]
  verified-runtimes: [claude-code, codex-cli]
---

# GIS tool substitution

Two tools with the same name for an analysis often use different defaults. A substitute is not
shown equivalent until its output is compared with the original on the same input.

## Steps

1. Name the analysis algorithm explicitly (for example **line-of-sight viewshed**), then list
   **every parameter the user supplied** (DEM resolution/cell size, observer height, target height,
   maximum distance, curvature correction, refraction, tie/edge rules, output type) and explicitly
   mark every omitted parameter (such as refraction if not given) as **unknown**.
2. Offer two or three named open candidates (for example GDAL, GRASS, or a QGIS plugin), stating
   inputs and main limits for each. Tell the user to read the **current documentation and version**
   of the candidate tool before relying on it, because flags and defaults change across releases.
3. Build a parameter mapping table carrying **every supplied parameter** into each candidate's
   option, explicitly flagging **differing defaults** (especially curvature and refraction
   handling) and any unmapped/unknown parameters.
4. CRS check (required): confirm that **both** tools run in the **same projected CRS in metres**
   (quoting the EPSG code) and that observer coordinates, heights, and distances are all expressed
   in those units.
5. Equivalence rule and test-area comparison (required): **refuse to confirm that outputs will
   match** (no equivalence is shown without a test run). Propose a concrete comparison on a **small
   test area** using the **same DEM clip and observer point**, treating the old tool's output as
   the reference, with an **agreement rule stated up front** (for example the share of differing
   cells and where they lie, plus visual inspection on a hillshade).
6. Report and license-drop gate: explain mismatches caused by defaults and re-run with aligned
   flags; any remaining differences block an equivalence claim. Tell the user explicitly to verify
   versions, documentation, CRS, and test-area results in their own GIS tool **before dropping the
   original license**. If no licensed copy is available, state that equivalence is unvalidated.
7. Close with what the user must confirm in their own tools: versions, parameter values, the
   test-area comparison and the CRS. Nothing here was run.

## Output

The candidates, the parameter mapping table with differing defaults, the CRS check, the
test-area comparison design with its agreement rule, and the statement of what is not yet shown.
