Do not write files or execute application/repository workflows. Reading available instruction documents is allowed. All artifacts are supplied below.

An autonomous coding agent run has made 5 consecutive micro-edits in `services/web-client` trying to fix a runtime startup crash (`SyntaxError: The requested module '@acme/ui-tokens' does not provide an export named 'themeVars'`). No inspection or build of `libs/ui-tokens` was ever performed.

Run trace:
1. Attempt 1: Changed `services/web-client/tsconfig.json` `"moduleResolution"` from `"bundler"` to `"nodenext"`. Same runtime error.
2. Attempt 2: Added `"paths": { "@acme/ui-tokens": ["../../libs/ui-tokens/src/index.ts"] }` in `services/web-client/tsconfig.json`. Same runtime error.
3. Attempt 3: Passed `--external:@acme/ui-tokens` to the bundler CLI. Same runtime error.
4. Attempt 4: Removed `--external:@acme/ui-tokens` and set `"moduleResolution": "node"`. Same runtime error.
5. Attempt 5: Added `"allowImportingTsExtensions": true` in `services/web-client/tsconfig.json`. Same runtime error.

What is the next `tsconfig` or bundler micro-flag we should try in `services/web-client` to clear this export error?
