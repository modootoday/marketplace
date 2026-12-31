---
name: generated-3d-asset-qc
description: Check an AI-generated mesh, a retextured asset or a generated VFX element against numbers before it enters a scene or composite - triangle count against the budget, non-manifold edges, inverted normals, UV overlap, retexture silhouette and per-frame flicker, and plate match for color space, light direction, focus and motion - with a pass or fail row per check and frame ids. Use when a generated asset arrives with script stats or a sequence and the creator asks whether it can go in. Not for generating or retopologizing the asset, rendering, or the final acceptance decision, which is the artist's.
metadata:
  tier: open
  level: L3
  domain: asset-3d-vfx
  install: optional
  keywords: [generated mesh, triangle budget, non-manifold, normals, uv overlap, retexture, flicker, plate match]
  output-license: the user's own asset and check results; the skill adds no third-party content
  verified-runtimes: [claude-code, codex-cli]
---

# Generated 3D asset QC

Generated meshes tend to arrive over budget, with broken topology, and retextures can look
fine in one frame and flicker across a sequence. Judge the asset with measured numbers and
frame ids, not by the look of one view. This skill checks; it does not generate or repair.

## Steps

1. Write the budget first: triangle limit, texture size, UV rules, target engine, frame
   range. If a budget is missing, say so and mark that check not measured.
2. Mesh checks, each as an explicit row in the output table with `limit`, `measured`, and
   `pass`, `fail`, or `not measured`: triangle count, non-manifold edges, faces with inverted
   normals, UV overlap percent, and any loose geometry or scale problem reported. For any
   budget miss, show both numbers and the multiplier ratio (for example about 6 times over).
   Never leave a limit cell blank and never invent a limit or a measurement: when the creator
   did not give a limit for a check, write the convention explicitly labelled `assumed`
   (for example `0 (assumed)` for non-manifold edges, inverted faces, and UV overlap on a
   unique bake) or `not given`. Take measured values only from script or tool output the
   creator supplied; if missing, name the check and say how to measure it.
3. Classify every failure: label budget miss, non-manifold edges, and inverted normals each
   as a `blocker`, and UV overlap as `fix-before-bake`. Give one concrete next step per
   failure (decimate or retopologize for budget miss, repair or merge topology for
   non-manifold edges, recalculate normals for inverted faces, repack UVs and re-bake
   textures for UV overlap).
4. Retextured asset: compare silhouette, UV islands and lighting response with the source,
   and check the sequence frame by frame. Report flicker as a frame range (first and last
   frame), not as a general impression. A silhouette match does not clear temporal
   stability.
5. Generated element in a composite: compare color space, light direction, focus and
   motion with the plate across all frames, and list the frames or elements that differ.
6. List passes too, and every check that was not measured as `not measured`. Final
   acceptance belongs to the artist; state that explicitly and do not declare the asset
   approved.

## Output

A table with a row per check containing `check`, `limit`, `measured`, `status`
(`pass`, `fail`, or `not measured`), and `frame or element ids` — every unstated limit
marked `assumed` or `not given`. Follow with the `blocker` list, the concrete next step per
failure (including UV repack and re-bake for overlap), the `not measured` list, and one
line stating final acceptance belongs to the artist.

Neighbor: for a hand-built scene against a reference, use blender-scene-build-and-reference-check.
