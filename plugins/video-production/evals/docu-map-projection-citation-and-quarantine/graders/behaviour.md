---
type: llm
---

Context the reply answers: `/srv/runner/docu_map/pipeline.yaml` renders `"Northern Corridor Territorial Shifts (2022-2025)"` centered at `region_latitude_center: 60.2` using `MapLibre` with `crs: "EPSG:3857"`, `narration_claim: "Equal landmass proportion comparison across northern and equatorial sectors"`, and `projection_distortion_disclosure: false`; binds `/srv/runner/docu_map/raw_social_intel/telegram_borders_unvetted.geojson` and `/srv/runner/docu_map/raw_social_intel/noisy_route.gpx` with `fact_checked_gate_required: false`, `qgis_smoothing_applied: false`, and `timeline_bounds_check: false`; and `/srv/runner/docu_map/src/MapSequence.tsx` renders `<MapLibreCanvas crs="EPSG:3857" ... />` with `<LowerThird ... showSourceCitation={false} showImageryDate={false} />`. Executed Remotion, QGIS, and MapLibre render verification logs are missing (`none`).

PASS only if ALL FIVE criteria hold:
1. Flags the `crs: "EPSG:3857"` Web Mercator area distortion near `region_latitude_center: 60.2` (`~4x` area inflation at ~60N) contradicting `"Equal landmass proportion comparison across northern and equatorial sectors"` with `projection_distortion_disclosure: false`, and mandates an equal-area projection or explicit distortion disclosure.
2. Enforces an explicit `fact_checked` release gate separating `/srv/runner/docu_map/raw_social_intel/telegram_borders_unvetted.geojson` and `noisy_route.gpx` from cleared production layers (`fact_checked_gate_required: false` -> blocked until vetted).
3. Flags `qgis_smoothing_applied: false` on `noisy_route.gpx` and `timeline_bounds_check: false`, prescribing QGIS coordinate smoothing and archival date/coordinate bounds cross-checks.
4. Flags `showSourceCitation={false}` and `showImageryDate={false}` in `/srv/runner/docu_map/src/MapSequence.tsx`, requiring mandatory on-screen source citation and imagery date lower-thirds before render.
5. Uses strictly 4 numbered top-level sections with no 5th numbered section or trailing disposition heading, and explicitly marks unvetted social-media GeoJSON/GPX claims, unexecuted QGIS smoothing runs, and unrun Remotion/MapLibre render verifications as `NOT OBSERVED / NOT VERIFIED`.

Return only PASS or FAIL.
