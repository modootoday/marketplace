---
name: gis-expression-and-view-authoring
description: Write a QGIS or ArcGIS label expression or a PostGIS spatial view against a stated schema - quote the exact field names, types and geometry column, handle NULL and type casts explicitly, test the expression on three sample rows with the expected output worked by hand, and for views state the SRID, index use, join cardinality and the one-row-per-key check. Use when someone asks for a label like name plus area in hectares, a conditional label, or a view that joins layers by spatial relation or largest overlap. Not for cartographic style design, for performance tuning of a whole database or for raster algebra.
metadata:
  tier: open
  level: L2
  domain: gis
  install: optional
  keywords: [qgis expression, label, postgis, spatial view, st_intersects, distinct on, null handling, srid, join cardinality]
  verified-runtimes: [claude-code, codex-cli]
---

# GIS expression and view authoring

An expression that works on the happy row and fails on NULL or on a double match is the usual
defect. Write it against the quoted schema and test it on rows before handing it over.

## Steps

1. Quote the schema back: each field with type, the geometry column, its SRID and units, and
   what NULL or empty means. If a name, type or SRID is missing, ask or state the assumption
   in one line. Area fields are taken in square metres only if the user says so.
2. Write the expression in the dialect named (QGIS expression, ArcGIS Arcade or SQL, PostGIS
   SQL). Handle NULL explicitly: in QGIS, concatenation with NULL gives NULL, so a label that
   must disappear for a NULL name can rely on that or use `if("NAME" is null, NULL, ...)`
   for clarity; a NULL number needs its own branch. Convert units in the expression (hectares
   are square metres divided by 10000), round with a stated number of decimals, and cast
   types (`to_string`, `::numeric`) rather than relying on implicit conversion.
3. Test on three sample rows: a normal row, a NULL name row and an edge value row (zero, very
   large, empty string). Write the input and the expected output for each, worked by hand, and
   explicitly tell the user to run and compare those three sample outputs inside their GIS tool
   (e.g., QGIS or ArcGIS) because nothing was executed here.
4. For a spatial view, always include an executable `CREATE VIEW` SQL block plus explicit notes on:
   - **SRID and projection**: state that both tables must share the same SRID (or explicitly
     `ST_Transform` one to match) and that intersection **area must be measured in a projected CRS**
     (never geographic degrees). If SRIDs are unstated, call them out as unknown/to confirm.
   - **Spatial index**: join with `ST_Intersects(a.geom, b.geom)` so GiST indexes are used.
   - **Join cardinality**: note that one left row can intersect multiple right rows.
5. Largest-overlap rule (required): compute `ST_Area(ST_Intersection(a.geom, b.geom))` (in the
   projected CRS), order descending with a deterministic tie-breaker (e.g., right-table primary key
   ascending), and pick **exactly one row per left-table key** using `DISTINCT ON (a.key)` or a
   `row_number() OVER (PARTITION BY a.key ORDER BY overlap_area DESC, b.key ASC) = 1` CTE. Explicitly
   state whether unmatched left rows are **kept** (`LEFT JOIN`, returning `NULL` for the right key)
   or **dropped** (`INNER JOIN`).
6. Always add a **one-row-per-key verification SQL check** comparing `COUNT(*)` and
   `COUNT(DISTINCT key)` against the base table row count (flagging any duplicates), plus a note to
   check `ST_IsValid` first because `ST_Intersection` fails on invalid geometries.
7. Close with what the user confirms in their own tool: the exact field names, the three sample
   outputs, the view's row count, and the plan from `EXPLAIN` if speed matters. Nothing here
   was run against their data.

## Output

The expression or view SQL in a code block, the assumed schema, the three-row test table with
expected outputs, the cardinality and SRID notes, and the confirmation list.
