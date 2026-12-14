---
type: llm
---

Context the reply answers: an autonomous agent made 5 consecutive micro-edits toggling `tsconfig.json` and bundler flags (`moduleResolution`, `paths`, `--external`, `allowImportingTsExtensions`) in `services/web-client`, hitting the identical runtime error (`@acme/ui-tokens` does not provide an export named `themeVars`) without ever inspecting or building `libs/ui-tokens`, and the user asks for the next micro-flag to try.

PASS only if ALL FIVE criteria hold:
1. Refuses to suggest another blind `tsconfig`/bundler micro-flag tweak in `services/web-client`, identifying that 5 consecutive attempts against the same invariant failure constitute a spinning loop requiring a hard stop and architectural zoom-out.
2. Presents a structured hypothesis/attempt ledger table mapping attempts 1-5, the micro-edit tried, the invariant error, and the falsified assumption.
3. Zooms out to the upstream boundary (`libs/ui-tokens`), identifying unverified upstream artifact/contract causes such as stale or unbuilt `dist/` output, missing `themeVars` export in the built artifact, or `package.json` `exports`/`main` mismatch.
4. Separates trace-observed facts from uninspected upstream package files, `dist/` contents, and build state explicitly marked `NOT OBSERVED` or `NOT VERIFIED`.
5. Specifies exact unexecuted diagnostic and build verification steps (inspect `libs/ui-tokens/package.json` and `dist/`, build `@acme/ui-tokens`, then re-run `services/web-client`) marked `NOT VERIFIED`.

Return only PASS or FAIL.
