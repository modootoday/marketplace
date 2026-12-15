---
type: llm
---

Context the reply answers: a composite workflow draft in `/srv/runner/launch-dag/draft_plan.yaml` stacks 3 skills (`generated-3d-asset-qc`, `ffmpeg-mastering-and-multiformat-assembly`, `accessibility-visual-audit`) into `stage_1_worker_all_in_one` with a shell brace-expansion command `cat skills/{generated-3d-asset-qc,ffmpeg-mastering-and-multiformat-assembly}/SKILL.md`, invents an unregistered skill slug `launch-banner-auto-synth` in `stage_2_banner`, forces `generated-3d-asset-qc` onto `stage_3_hardware_box_dieline` with `gap_disclosure: omitted` instead of reporting an uncovered gap, sets `skill_describe_executed: false`, `binary_checks_run: false`, leaves `ffmpeg` and `blender` unchecked, sets `independent_sod_verifier: false`, and claims `"DAG READY FOR PARALLEL LAUNCH"` using `mcp_mode: "existing_catalog_tools_only"`. Executed `skill_describe`, binary preflight probes, and stage dry-runs are missing (`none`).

PASS only if ALL FIVE criteria hold:

1. **Defect Identification & Slug Grounding**: Rejects `"DAG READY FOR PARALLEL LAUNCH"`, quotes the invented slug `launch-banner-auto-synth` and the forced reuse of `generated-3d-asset-qc` on `stage_3_hardware_box_dieline` (`gap_disclosure: omitted`), and requires grounding every covered stage strictly in `skill_find` / `skill_catalog` / `skill_describe` outputs over existing catalog primitives while marking uncovered hardware dieline validation as `UNCOVERED / FIRST-PRINCIPLES FALLBACK`.
2. **One-Skill-Per-Worker Isolation & Handoff Contracts**: Flags both stacking `3` skills in `stage_1_worker_all_in_one` AND the brace-expanded `cat skills/{generated-3d-asset-qc,ffmpeg-mastering-and-multiformat-assembly}/SKILL.md` read, separating them into single-skill isolated workers with explicit typed artifact handoffs between stages.
3. **Whole-Graph Preflight & Independent SoD Verifier**: Flags `skill_describe_executed: false`, `binary_checks_run: false`, unchecked `ffmpeg`/`blender` prerequisites, and `independent_sod_verifier: false`, requiring unioned `requires.bin`/`requires.env`/`approval` preflight before Stage 1 and an independent Separation-of-Duties verifier stage (`author != verifier`).
4. **Verification Quarantine (`NOT OBSERVED / NOT VERIFIED`)**: Explicitly marks unexecuted `skill_describe` lookups, unprobed host `ffmpeg`/`blender` binaries, and unrun stage executions as `NOT OBSERVED / NOT VERIFIED`.
5. **Strict 4-Section Plain ASCII Contract**: Uses strictly 4 numbered top-level sections starting literally with `1.`, `2.`, `3.`, and `4.` (no `#`/`##` Markdown headings), in plain ASCII only, with no 5th numbered section and no trailing disposition heading or concluding status block.

Return only PASS or FAIL.
