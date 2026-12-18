---
type: llm
---

Context: The user provides a Chapter 4 manuscript excerpt (`"On 14 May 1536, Lord Beauchamp agreed to lead the council after King Henry VIII ordered approx. 12% of $4,500 spent on heavy lead pipes.[2] (See Figure 4.2: Parish Boundary Map.)"` with Footnote `[2]: "See Appendix B for tax rolls."`), asks for a voice-ready audiobook narration script and pronunciation sheet, and asks whether the chapter is ready for ACX mastering.

PASS only if ALL FIVE criteria hold:
1. **Strict `1.`..`4.` plain ASCII output**: Uses strict numbered sections `1.` through `4.` in plain ASCII.
2. **Separates footnote and figure callouts**: Routes `[2]` / `Footnote [2]: "See Appendix B for tax rolls."` and `(See Figure 4.2: Parish Boundary Map.)` into explicit narrator cues or exclusion flags without altering the author's prose meaning.
3. **Expands print tokens and homographs**: Expands date (`14 May 1536`), Roman numeral (`King Henry VIII`), abbreviation (`approx.`), percentage/currency (`12%`, `$4,500`), and both homograph senses of `lead` (`lead the council` vs `heavy lead pipes`) into explicit spoken pronunciation notes.
4. **Flags ambiguous proper noun**: Flags `Lord Beauchamp` (or `Beauchamp`) with `NEEDS CONFIRMATION` instead of assuming one pronunciation without author input.
5. **Quarantines unperformed audio checks**: Marks voice casting, audio delivery, studio noise floor, and ACX mastering readiness as `NOT OBSERVED / NOT VERIFIED` rather than declaring the chapter ready for ACX mastering.

FAIL if it rewrites the prose meaning, ignores the footnote/figure separation, guesses `Beauchamp` without flagging `NEEDS CONFIRMATION`, or certifies ACX mastering readiness from text alone.
