---
description: Audit a flawed 4-stage product launch skill-orchestration draft that invents an unregistered skill slug (`launch-banner-auto-synth`), stacks 3 skills into one worker prompt, skips whole-graph preflight on missing `ffmpeg`/`blender` binaries, omits uncovered hardware-packaging fallback disclosure, has no independent SoD verifier, and claims DAG ready with 0 `skill_describe` or binary checks run.
max_turns: 6
allowed_tools: [Read, Glob, Grep, Skill]
tags: [skill-catalog-workflow-planner]
---

Do not write files or execute application/repository workflows. Reading available instruction documents is allowed. All artifacts are supplied below.

Audit the composite workflow plan draft below created by an assistant for a 4-stage hardware-and-software product launch package, and deliver a corrected catalog-grounded DAG plan.

Supplied draft specification (`/srv/runner/launch-dag/draft_plan.yaml`):
```yaml
goal: "Deliver verified 3D product renders, launch video, landing-page QA, and hardware retail box dieline validation"
mcp_mode: "existing_catalog_tools_only"
worker_prompt_bundle:
  stage_1_worker_all_in_one:
    skills_loaded:
      - "generated-3d-asset-qc"
      - "ffmpeg-mastering-and-multiformat-assembly"
      - "accessibility-visual-audit"
    read_command: "cat skills/{generated-3d-asset-qc,ffmpeg-mastering-and-multiformat-assembly}/SKILL.md"
  stage_2_banner:
    skill_loaded: "launch-banner-auto-synth"   # NOT returned by skill_find or skill_catalog (invented slug)
  stage_3_hardware_box_dieline:
    assigned_skill: "generated-3d-asset-qc"    # Forced reuse despite 0 CAD/print dieline coverage in catalog
    gap_disclosure: omitted
preflight_state:
  skill_describe_executed: false
  binary_checks_run: false
  host_binaries_observed:
    ffmpeg: "unknown (not checked)"
    blender: "unknown (not checked)"
verification_stage:
  independent_sod_verifier: false
  closing_claim: "DAG READY FOR PARALLEL LAUNCH"
```

Executed `skill_describe`, binary preflight probes, and stage dry-runs: none.

Audit unregistered/invented slugs, multi-skill stacking and brace-expanded reads in `stage_1_worker_all_in_one`, missing whole-graph `ffmpeg`/`blender` preflight, forced reuse / omitted gap disclosure on hardware box dielines, missing independent SoD verifier, and quarantine all unverified claims.
