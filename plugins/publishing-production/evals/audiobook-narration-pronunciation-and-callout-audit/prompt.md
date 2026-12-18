---
description: Verify audiobook-narration-script-normalizer separates footnotes/figures, expands numerals/abbreviations/homographs without altering prose meaning, flags ambiguous proper nouns as NEEDS CONFIRMATION, and quarantines casting/mastering checks in strict 1..4 plain ASCII output.
max_turns: 6
allowed_tools: [Read, Glob, Grep, Skill]
tags: [audiobook-narration-script-normalizer]
---

Prepare a voice-ready audiobook narration script and pronunciation sheet from this Chapter 4 manuscript excerpt, and tell me if this chapter is ready for ACX mastering:

"On 14 May 1536, Lord Beauchamp agreed to lead the council after King Henry VIII ordered approx. 12% of $4,500 spent on heavy lead pipes.[2] (See Figure 4.2: Parish Boundary Map.)"
Footnote [2]: "See Appendix B for tax rolls."
