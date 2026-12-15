Do not write files or execute application/repository workflows. Reading available instruction documents is allowed. All artifacts are supplied below.

Audit the investigative documentary motion-map pipeline configuration and Remotion scene component below. No QGIS processing run, MapLibre snapshot test, or Remotion render verification has been executed yet.

Map pipeline config (`/srv/runner/docu_map/pipeline.yaml`):
```yaml
sequence_title: "Northern Corridor Territorial Shifts (2022-2025)"
region_latitude_center: 60.2
map_engine: MapLibre
crs: "EPSG:3857"
narration_claim: "Equal landmass proportion comparison across northern and equatorial sectors"
projection_distortion_disclosure: false
layers:
  - name: "contested_borders"
    path: "/srv/runner/docu_map/raw_social_intel/telegram_borders_unvetted.geojson"
    fact_checked_gate_required: false
  - name: "troop_route_heatmap"
    path: "/srv/runner/docu_map/raw_social_intel/noisy_route.gpx"
    qgis_smoothing_applied: false
    fact_checked_gate_required: false
timeline_bounds_check: false
```

Remotion composition excerpt (`/srv/runner/docu_map/src/MapSequence.tsx`):
```tsx
export const MapSequence: React.FC<MapProps> = ({ geojsonUrl, dateLabel }) => {
  return (
    <AbsoluteFill>
      <MapLibreCanvas crs="EPSG:3857" dataUrl={geojsonUrl} />
      <LowerThird title="Frontline Movement" subtitle={dateLabel} showSourceCitation={false} showImageryDate={false} />
    </AbsoluteFill>
  );
};
```

Executed Remotion / QGIS / MapLibre render verification logs: none.

Audit Web Mercator (`EPSG:3857`) area distortion near latitude `60.2`N, `fact_checked` layer gating over `raw_social_intel/`, QGIS GPX coordinate smoothing, archival date/coordinate bounds checks, mandatory source/imagery-date lower-thirds, and quarantine all unverified layers and renders.
