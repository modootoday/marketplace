---
name: ai-songwriting-lyric-arrangement
description: Structure original lyrics, tempo/key/instrumentation style prompts, and bracketed song architecture metatags (supporting optional Suno AI formatting) with explicit commercial download vs. free-tier rules and legal copyright vs. human-authorship guidance. Use when arranging lyrics, cueing AI music sections/vocals, or advising on AI song monetization boundaries. Not for voiceover narration scripts (voice-script-writing) or audio loudness mastering (audio-mix-master).
metadata:
  tier: open
  level: L2
  domain: audio-production
  install: optional
  keywords: [AI songwriting, lyric arrangement, Suno metatags, song structure tags, commercial music license, authorship]
  locales: [ko]
  verified-runtimes: [codex-cli]
---

# AI songwriting and lyric arrangement

Arrange human-authored or collaborative lyrics into disciplined song sections, vocal delivery cues, and style specifications while keeping commercial licensing and copyright boundaries clear.

Korean song structure metatags and rights checklist are in `references/songwriting-license-2026.ko.md`.

## Music specification workflow

### 1. Musical blueprint (style prompt)

Define a concise style header separate from the lyric box:
- **Genre & sub-style**: specific musical lineage (avoid vague buzzwords alone).
- **Tempo & groove**: approximate BPM (e.g., `92 BPM`, `124 BPM four-on-the-floor`) and time signature.
- **Key & mood**: tonal anchor and emotional arc.
- **Instrumentation & vocal profile**: lead instruments, mix texture, vocal gender/register/timbre, and language/accent.

### 2. Bracketed section and vocal metatags (Suno / AI music compatible)

Place each section tag on its own standalone line in square brackets `[ ]` so generative music engines parse clean structural transitions:
- **Core structural tags**: `[Intro]`, `[Verse]`, `[Verse 1]` / `[Verse 2]`, `[Pre-Chorus]`, `[Chorus]`, `[Post-Chorus]`, `[Bridge]`, `[Outro]`, `[End]` or `[Fade Out]`.
- **Dynamic & instrumental cues**: `[Instrumental]`, `[Instrumental Break]`, `[Guitar Solo]`, `[Drop]`, `[Break]`.
- **Vocal delivery modifiers**: e.g., `[Whispered Verse]`, `[Powerful Belted Chorus]`, `[A Cappella]`, `[Spoken Word]`.
- **Backing vocals / ad-libs**: wrap short ad-libs or echoes on their line in parentheses `( )`, e.g., `(hold on now)`.
- **Syllable & rhyme cadence**: align line syllable counts per paired stanza so sung phrasing lands naturally without rushed syllables.

## Commercial rights and copyright realities (critical advisory)

Whenever the user asks about Spotify/YouTube monetization, commercial licensing, or copyright ownership of AI-assisted music (or uses Suno):

1. **Contractual terms vs. tier boundary (Suno terms baseline)**:
   - **Free plan**: platform retains ownership; generated tracks are strictly **non-commercial / personal use only**. Upgrading to a paid tier later **does not** retroactively grant commercial rights to songs created while on the Free tier.
   - **Paid plans (Pro / Premier)**: commercial rights apply ONLY to songs generated while actively subscribed **and officially downloaded** via the platform's approved download workflow (within monthly download allowances; stream-ripping or non-downloaded library tracks are not cleared). User-to-user remixes remain non-commercial regardless of tier.
2. **Contractual license vs. legal copyright ownership**:
   - Explicitly distinguish platform **commercial distribution permission** from **legal copyright protection**, and always state plainly that raw or unedited AI-generated audio is **not guaranteed copyright protection** (platforms make no copyright warranty).
   - Under major copyright office guidance (such as the U.S. Copyright Office standard), purely AI-generated audio lacks human authorship and cannot be registered for copyright on its own.
   - **Protectable layer**: original human-authored lyrics, human-performed instruments/vocals, and documented human editorial arrangement remain the copyrightable creative layer — never promise blanket copyright ownership over unedited raw AI generations.

## Output

Every response MUST satisfy this **Mandatory 4-Block Contract** (never omit any commercial-rights clause when monetization, Pro upgrades, or copyright is asked or implied):

1. **Dedicated Style Specification Block**: genre/sub-style, ~BPM, key/mood, instrumentation, and vocal profile kept cleanly separate from the lyric sheet.
2. **Copy-Ready Arranged Lyric Sheet**: standalone bracketed structural metatags (`[Intro]`, `[Verse 1]`, `[Pre-Chorus]`, `[Chorus]`, `[Bridge]`, `[Outro]`, etc.) each on its own line plus parenthetical backing/ad-lib cues `( )` and balanced syllable phrasing.
3. **Mandatory Non-Retroactive Free-to-Pro Upgrade Notice**: ALWAYS state explicitly that tracks generated while on the **Free plan CANNOT be retroactively cleared for commercial Spotify/YouTube distribution** by upgrading to Pro/Premier later — generating a fresh track while actively subscribed to Pro/Premier PLUS obtaining the official download is required.
4. **Contractual License vs. Copyright Ownership Boundary**: ALWAYS distinguish platform contractual commercial permission (Pro/Premier official downloads) from **legal copyright protection**, explicitly stating that raw unedited AI-generated audio **lacks human authorship and is NOT guaranteed copyright protection**, while human-authored original lyrics and human instrumentation/production remain the protectable creative layer.
