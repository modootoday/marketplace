# AI Video Shot Profiles (2026 Vendor-Neutral Reference)

Keep scene briefs generator-agnostic, then adapt individual clip prompts when the producer selects a target video engine.

## 1. Cross-Engine Continuity Rules

- **Shot duration window**: split generated scenes into 5-10 second shots matching temporal stability limits.
- **Anchor reference**: reuse a master character/location keyframe (`image-to-video` or reference slot) across scenes in the same sequence.
- **State-change-only prompting**: establish look and lighting once; in Shot N+1 describe only camera movement and new subject action while keeping an invariant aesthetic suffix (lens, film stock, palette).
- **Audio separation**: list continuous ambience separately from timed spot SFX and quoted spoken dialogue with delivery tone.

## 2. Target Style Adapters

| Profile | Prompt structure | Camera & motion cues | Audio / dialogue handling |
| --- | --- | --- | --- |
| Structured cinematic + native audio (e.g., Veo 3 / Gemini) | Natural cinematic prose or JSON-style scene fields | Explicit framing, lens, lighting, multi-shot extend cues | Put `Audio:` and quoted dialogue with vocal delivery inline |
| Motion-first concise (e.g., Runway Gen-4) | Tight ~30-word behavior-first prose; avoid heavy static appearance text in i2v | Lead with camera move + action verb (`Slow dolly-in as...`) | Pair external VO/SFX stems cleanly in timeline |
| Four-element concrete (e.g., Kling) | Subject + Action + Scene + Style (Camera/Lighting/Atmosphere) | Never omit explicit camera movement and key lighting | Keep action verbs concrete and shot duration bounded |
