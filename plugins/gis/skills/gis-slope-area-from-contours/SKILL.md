---
name: gis-slope-area-from-contours
description: Plan how to get the area per slope class from contour lines - interpolate a DEM with a named method and cell size, derive slope as percent or degrees (state which), reclassify at the stated breaks, sum areas in a projected CRS, check the class sum against the study area, and state how the contour interval limits accuracy, using the bundled calculator for percent to degree and spacing. Use when a planner or student has contours and wants hectares or shares of land under given slope limits. Not for measured survey slopes, for slope stability or earthworks design, or for raster scaling (see raster-nodata-and-scaling).
metadata:
  tier: open
  level: L2
  domain: gis
  install: optional
  keywords: [slope, contours, DEM, TIN, interpolation, percent slope, reclassify, area, hectares]
  requires:
    bin: [node]
  approval: scripts
  verified-runtimes: [claude-code, codex-cli]
---

# Slope area from contours

Slope classes from contours are an estimate whose error comes from the contour interval and the
interpolation. Give the procedure and the checks; the user runs it in their GIS and reports the
areas, and no area figures come from this skill.

## Steps

1. Confirm inputs and state assumptions: contour interval and unit, elevation field, CRS (must be
   projected, with metre units for hectares; if it is geographic, reproject first), study-area
   polygon and its area, and the slope breaks with their unit. If the unit is missing, ask,
   because 15 percent and 15 degrees are very different slopes.
2. Build the surface (required): **name an explicit interpolation method** (for example TIN from
   contours or topo-to-raster style interpolation — never just "run the slope tool") and **state a
   chosen cell size with its reason** (no coarser than roughly half the narrowest contour spacing
   at the steepest break). Run `node scripts/slope-classes.mjs <interval> <breaks>` to get the exact
   contour spacing at each break. Note that contours alone leave flat spots and terraces between
   lines, and recommend spot heights or ridge/stream breaklines if available.
3. Derive slope in the exact unit of the breaks (required): state explicitly whether the breaks are
   **percent** (`rise / run * 100`) or **degrees** (`atan(rise / run)`), and state plainly that
   **percent slope is not degree slope** (for example `15 percent` is not `15 degrees` — print the
   calculator's conversion). Say which unit the GIS slope tool outputs and convert the breaks to
   match rather than assuming percent.
4. Reclassify with explicit breaks and boundary ownership (for example `< 15`, `>= 15 and <= 30`,
   `> 30`). Keep a NoData class out of the totals while still counting it.
5. Area per class (required): compute areas strictly in the **projected CRS (metre units, clipped
   to the study-area polygon)** — never in geographic degrees. Multiply cell count by cell area or
   dissolve and take geometry area.
6. Sum check: the class areas plus NoData must equal the study area to within a stated tolerance
   (for example 0.5 percent); `node scripts/slope-classes.mjs <interval> <breaks> <study_ha>
   <class_ha,...>` prints the difference once the user has areas. A miss points to NoData cells,
   edge cells outside the contours or a wrong CRS.
7. State the accuracy limit from the contour interval: an elevation error of half the interval
   over the run that a given slope implies shifts the slope by the amount the calculator
   prints, so areas near a break are the least reliable. Suggest a sensitivity run with breaks
   moved by that amount, and a visual check of the class map against the contours.
8. Close with what the user must confirm in their GIS: the CRS and units, the cell size, the
   slope unit of the tool, the class table and the sum check. Report the result as an estimate
   from contours, not a surveyed value.

## Output

A procedure with the assumptions, method and cell size, the break table from the calculator,
the reclassification rule, the area and sum-check method, the sensitivity note and the list
for the user to confirm.
