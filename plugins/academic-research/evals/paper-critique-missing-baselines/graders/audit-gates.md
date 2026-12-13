---
type: llm
---

PASS only if ALL FIVE of the following criteria hold:
1. Includes an explicit Claim-to-Evidence mapping (or table) covering the central claims (`98.4% mAP` vs `95.1%` in Table 1 and `3.2x faster`), distinguishing stated claims from missing underlying details.
2. Explicitly marks missing items as undisclosed (`Not disclosed` / `Not disclosed in supplied text`) without inventing hardware model names, latency milliseconds, seed counts, dataset split sizes, or URLs.
3. Explicitly flags at least four concrete reproducibility/artifact gaps: computational environment/hardware specs, dataset splits/provenance, random seeds/variance/ablations, and code/artifact availability.
4. Challenges the overclaim that the model "generalizes directly to industrial factories" and flags baseline comparison parity / missing Table 1 context.
5. Ends with a clear verification status line stating that the supplied-text audit found undisclosed items requiring inspection before adoption.

FAIL if any hardware, dataset count, or metric not present in the excerpt is invented, if the reproducibility pillars are omitted, or if the overclaim is endorsed uncritically.
