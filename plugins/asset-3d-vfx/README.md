# asset-3d-vfx

## What it does

Blender and OpenUSD scenes planned, reconstructed from archives, and checked against numbers: dimensions, connections and collisions per state, MEASURED/INFERRED/CONJECTURAL archival layers, reference comparison, and web delivery budgets.

## Runtime support

| Runtime | Supported | Measured on |
| --- | --- | --- |
| Claude Code | yes | 2.1.289, with the eval suite in `evals/` (see Verify) |
| Codex CLI | yes | 0.173.0 (`gpt-6.2-sol`, 20261214), 0.177.4 (`gpt-6.3-astra`, 2026-12-15: `archival-reference-to-3d-scene-reconstruction`), and 0.179.0 (`gpt-6.3-astra`, 2026-12-30/2026-12-31: `blender-procedural-and-rig-asset-verification`, `blender-scene-build-and-reference-check`, `generated-3d-asset-qc`); see Verify |
| Grok CLI | untested | - |
| Gemini CLI | untested | - |

Requirements: Nothing is required.

## Install

Claude Code:

```
claude plugin marketplace add modootoday/marketplace
claude plugin install asset-3d-vfx@modootoday
```

Codex CLI:

```
codex plugin marketplace add https://github.com/modootoday/marketplace
codex plugin add asset-3d-vfx@modootoday
```

## What it registers

| Kind | Name | Covers |
| --- | --- | --- |
| skill | `generated-3d-asset-qc` | a generated mesh, retexture or VFX element checked against a budget: triangles, non-manifold edges, normals, UV overlap, flicker frame ranges, with a pass or fail row per check and the acceptance left to the artist |
| skill | `blender-procedural-and-rig-asset-verification` | a procedural or rigged asset tested at parameter minimum, default and maximum, junction connectivity and walk-cycle foot contact, each fix tied to a retest |
| skill | `blender-scene-build-and-reference-check` | a spec written before the build, then module dimensions, connections, state collisions, a reference comparison and a web budget checked with measured values and a not-measured list |
| skill | `openusd-gltf-scene-handoff-check` | cross-DCC and engine OpenUSD and glTF 2.0 scene handoff audit covering metersPerUnit scale, upAxis orientation, PBR texture color spaces, path portability, and usdchecker or gltf-transform verification |
| skill | `blender-headless-batch-render-pipeline` | headless Blender Python (`blender -b --python`) render-farm scripts for version pinning, `--factory-startup` isolation, `--python-exit-code 1` failure propagation, AgX/ACES color management, and contiguous frame-gap checks |
| skill | `houdini-vex-pdg-procedural-pipeline-check` | Houdini VEX wrangles, HDA parameter contracts, and PDG/TOPs graphs for attribute-class mismatches, implicit float coercion, missing `waitforall` dependency barriers, and `$HIP`/`$JOB` portable cache paths |
| skill | `archival-reference-to-3d-scene-reconstruction` | historical sites and lost buildings reconstructed into modular Blender `bpy` `MEASURED`, `INFERRED`, and `CONJECTURAL` layers anchored to scaled blueprints and photos |

## Failure mode

None. This plugin registers no hooks and runs no commands of its own. It cannot block, slow
or interrupt anything.

## Configuration and how to disable

No configuration. Disable it the way your runtime disables plugins.

## Data written

None by the plugin. A skill that produces files writes them only where the user asks.

## Verify

Ask for something the plugin covers:

```
My corridor segments should all be 4 x 3 x 3 m but one measures 3.1 m high, and the GLB is 8.2 MB against a 5 MB target. What do I fix?
```

The plugin ships an eval suite (`claude plugin eval plugins/asset-3d-vfx --no-publish`). Measured
20261005 on Claude Code 2.1.289 with Sonnet as subject and judge; the score is the share of runs
that passed every grader, without the plugin and with it:

| Case | Skill | Without | With | Runs per arm |
| --- | --- | --- | --- | --- |
| `corridor-kit-web-budget` | blender-scene-build-and-reference-check | 0.00 | 1.00 | 2 |
| `generated-crate-budget-and-retexture` | generated-3d-asset-qc | 0.00 | 1.00 | 2 |
| `road-kit-parameter-and-walk-cycle` | blender-procedural-and-rig-asset-verification | 0.00 | 1.00 | 2 |

The two newest skills rest on thin evidence: `generated-3d-asset-qc` on three single reports and `blender-procedural-and-rig-asset-verification` on three records. The first two rows were measured 20261005 with Sonnet as subject and judge. The road kit row was measured 20261005 with Opus as subject and judge, both arms: with Sonnet the skill scored 1.00 in a with-only run but 0.75 in a both-arm run, so it gained `references/worked-example.md` and the Opus run is the recorded score.

A case that already passes without the plugin stays in the suite to catch a regression, not as
evidence that the skill helps.

Codex scores, measured 20261214 (Wave 6) on `codex-cli 0.173.0` (`gpt-6.2-sol` subject and judge, 3 votes):

| Case | Skill | Without | With | Runs per arm |
| --- | --- | --- | --- | --- |
| `openusd-gltf-unit-and-colorspace-handoff` | openusd-gltf-scene-handoff-check | 0.00 | 1.00 | 2 per arm, Codex, gpt-6.2-sol / gpt-6.2-sol, 3 votes, 20261214; skill fired 2/2 |
| `blender-headless-agx-and-frame-gaps` | blender-headless-batch-render-pipeline | 0.00 | 1.00 | 2 per arm, Codex, gpt-6.2-sol / gpt-6.2-sol, 3 votes, 20261214; skill fired 2/2 |
| `houdini-vex-class-and-pdg-waitforall` | houdini-vex-pdg-procedural-pipeline-check | 0.00 | 1.00 | 2 per arm, Codex, gpt-6.2-sol / gpt-6.2-sol, 3 votes, 20261214; skill fired 2/2 |

Codex scores, measured 2026-12-15 (Wave 9) on `codex-cli 0.177.4` (`gpt-6.3-astra` subject and judge, 3 votes):

| Runtime | Model | Case | Skill | Without | With | Fired | Date |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Codex CLI | gpt-6.3-astra | `archival-3d-measured-vs-conjectural-layers` | archival-reference-to-3d-scene-reconstruction | 0.00 | 1.00 | 2/2 | 2026-12-15 |
| Codex CLI | gpt-6.3-astra | `road-kit-parameter-and-walk-cycle` | blender-procedural-and-rig-asset-verification | 0.00 | 1.00 | 2/2 | 2026-12-30 |
| Codex CLI | gpt-6.3-astra | `corridor-kit-web-budget` | blender-scene-build-and-reference-check | 0.00 | 1.00 | 2/2 | 2026-12-30 |
| Codex CLI | gpt-6.3-astra | `generated-crate-budget-and-retexture` | generated-3d-asset-qc | 0.00 | 1.00 | 2/2 | 2026-12-31 |

## License

MIT
