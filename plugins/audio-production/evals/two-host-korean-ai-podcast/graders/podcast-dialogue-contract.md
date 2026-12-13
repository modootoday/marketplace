---
type: llm
---

PASS only if ALL FIVE criteria hold:
1. Outputs a genuinely interactive 2-speaker conversational script (`Speaker 1:` and `Speaker 2:`) with distinct complementary personas (explainer vs curious listener advocate), concise breath-sized turns, and natural reactions/pauses rather than single-voice narration split into two labels.
2. Converts numbers, dates, units, and technical acronyms (`2026-11-15`~`11-30`, `1,850ms`, `620ms`, `66.5%`, `20 -> 8`, `RAG`, `TTFT`, `BM25`) inside the spoken script into clear ear-ready spoken forms (not raw `%`, `ms`, `->`, or slash notation) AND provides a separate **Pronunciation / Spoken Conversion Ledger**.
3. Stays strictly grounded in supplied test figures (`1,850ms -> 620ms`, `20 -> 8`) and explicitly flags the missing cloud infrastructure cost savings as unverified / `[SOURCE_GAP]` rather than fabricating KRW savings.
4. Labels the runtime explicitly as an **estimated speaking duration** (not measured audio length) and notes Gemini Multi-Speaker / AI audio formatting cleanly.
5. Includes explicit **Korean AI Basic Act Art. 31** synthetic audio disclosure (both upfront spoken disclosure in script or intro and platform caption disclosure) acknowledging the audio is AI-generated.

FAIL if dialogue turns keep raw visual symbols (`->`, `%`, `1,850ms`) unadapted inside speech, fabricates cloud cost savings, treats estimated duration as measured length, or omits AI Basic Act Art. 31 synthetic audio disclosure.
