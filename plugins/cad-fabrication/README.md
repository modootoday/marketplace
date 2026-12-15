# cad-fabrication

## What it does

Audit parametric CAD scripts in CadQuery, OpenSCAD, and Python-to-STEP/STL for non-manifold boolean shells, thin walls, unsupported overhangs above 45 degrees, tolerance-stack clearances, and unclosed B-rep or STL edges.

## Runtime support

| Runtime | Supported | Measured on |
| --- | --- | --- |
| Claude Code | untested | - |
| Codex CLI | yes | 0.177.4 (`gpt-6.3-astra`), 2026-12-15 (see Verify) |
| Grok CLI | untested | - |
| Gemini CLI | untested | - |

Requirements: Nothing is required.

## Install

Claude Code:

```
claude plugin marketplace add modootoday/marketplace
claude plugin install cad-fabrication@modootoday
```

Codex CLI:

```
codex plugin marketplace add https://github.com/modootoday/marketplace
codex plugin add cad-fabrication@modootoday
```

## What it registers

| Kind | Name | Covers |
| --- | --- | --- |
| skill | `parametric-cad-manifold-and-tolerance-audit` | Non-manifold boolean coplanar z-fighting and zero-thickness contacts, FDM (`1.2 mm`) and CNC (`0.8 mm`) thin-wall thresholds, `> 45 deg` overhangs and stress-relief fillets, unit and slip/press-fit tolerance stacks (`0.2-0.3 mm`), and watertight STL/B-rep shell validation |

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
Audit this CadQuery NEMA-17 mounting bracket script for coplanar boolean subtraction, 0.6 mm rib thickness, 16.0 mm boss into 16.0 mm bore clearance, and missing root fillet.
```

The plugin ships an eval suite (`codex-plugin-eval.mjs plugins/cad-fabrication`). Measured 2026-12-15 on `codex-cli 0.177.4` (`gpt-6.3-astra` subject and judge, 3 votes); the score is the share of runs that passed every grader, without the plugin and with it:

| Case | Skill | Without | With | Runs per arm |
| --- | --- | --- | --- | --- |
| `cadquery-nonmanifold-thinwall-and-tolerance-stack` | parametric-cad-manifold-and-tolerance-audit | 0.00 | 1.00 | 2 per arm, Codex, gpt-6.3-astra / gpt-6.3-astra, 3 votes, 2026-12-15; skill fired 2/2 |

## License

MIT
