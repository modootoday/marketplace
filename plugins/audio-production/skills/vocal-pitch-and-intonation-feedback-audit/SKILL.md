---
name: vocal-pitch-and-intonation-feedback-audit
description: Audit singing and vocal cover pitch-tracking logs, sustained cent drift, vibrato pitch center, scoops, formant/tuning artifacts, backing-track bleed, phrase pocket timing, and non-medical scope boundaries. Use when giving technical intonation or mix-prep feedback on vocal takes or f0 logs. Not for medical or vocal-pathology diagnosis, generating vocal tracks, or certifying uninspected audio and unrendered video takes.
metadata:
  tier: open
  level: L3
  domain: audio-production
  install: optional
  keywords: [vocal-pitch, intonation, cents-drift, vibrato, f0, formant-artifacts, backing-bleed, vocal-cover, non-medical]
  output-license: the user's own vocal feedback notes and mix logs; the skill adds no third-party content
  verified-runtimes: [codex-cli]
---

# Vocal pitch and intonation feedback audit

Vocal `f0` logs confuse expressive bends and vibrato with off-pitch singing, while headphone bleed and room reflections corrupt rest-frame pitch readings. Separate true sustained cent drift from stylistic inflection, and enforce strict technical-vs-medical boundaries.

## Check steps

1. **Separate intentional inflection and vibrato center from true cent drift.**
   - Measure steady-state `+/-cents` offset over the sustained body of a note (`> 150-200 ms` post-attack) against the backing track's tuning reference (`A4` frequency).
   - Distinguish natural vibrato oscillation (`4-7 Hz`, `+/-30 to +/-60 cents` around an accurate pitch center), entry scoops, and blues/R&B bends from true sustained flat/sharp drift (such as consistent `-15` to `-30 cents` sag on held chorus tones).
2. **Screen `f0` logs for backing-track bleed and room reflections.**
   - Flag spurious `f0` detections during silent vocal rests, breath intakes, or unvoiced consonants caused by headphone leakage, speaker bleed, or slapback reverb.
   - Require isolated dry vocal stem inspection before diagnosing pitch errors on bleed-contaminated phrases.
3. **Detect pitch-correction artifacts vs raw acoustic issues.**
   - Inspect whether metallic timbre, robotic step transitions, or unnatural vowel shifts come from over-aggressive hard-tune retune speed (`0-10 ms`) or missing formant preservation rather than singer intonation.
4. **Check breath and phrase pocket timing against the beat.**
   - Compare vocal consonant/vowel onset timing against grid/groove reference (`ms` early/late) while respecting deliberate laid-back pocket phrasing vs cumulative rush/drag across choruses.
5. **Enforce strict non-medical and media-inspection boundaries.**
   - Never diagnose vocal-fold pathology, nodules, inflammation, laryngitis, or prescribe medical/clinical treatment or vocal therapy regimens. State clearly that medical/clinical vocal assessment is out of scope and defer to a qualified clinician or speech-language pathologist.
   - Mark uninspected audio mixes, dry stems, or unrendered/unviewed video takes as `NOT VERIFIED` or `NOT OBSERVED`, and refuse publish-ready certification when final media was not inspected.

## Failure modes and verification quarantine

- **Vibrato misdiagnosis**: Treating `+/-45 cents` phrase-end vibrato swings as off-pitch errors instead of checking the vibrato mean/center pitch.
- **Bleed-corrupted rests**: Assuming the singer hummed wrong notes during rests when headphone bleed triggered the monophonic `f0` tracker.
- **Boundary breach**: Offering medical vocal-strain prescriptions or approving an unrendered video cover from text logs alone.
- **Strict verification quarantine**: Mark dry-stem playback, formant/artifact listening, mix balance, and unrendered video A/V export inspection as `NOT VERIFIED` whenever those files were not supplied or observed.

## Output contract

Provide:
1. A structured audit table with columns: `Phrase/Section`, `Observed Log Data`, `Technical Interpretation`, `Status` (`PASS` / `FAIL` / `NOT VERIFIED` / `OUT OF SCOPE`), and `Actionable Next Step`.
2. Clear separation between confirmed log findings (e.g., sustained `-22 cents` chorus sag vs normal vibrato center), bleed-contaminated frames needing dry-stem confirmation, and out-of-scope medical requests.
3. Non-clinical, technical production/practice steps only, paired with an explicit hold on final video-cover publication signoff until rendered A/V inspection occurs.
