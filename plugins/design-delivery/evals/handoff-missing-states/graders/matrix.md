---
type: llm
---

Context the reply answers: a product owner listed what the design file contains for an orders screen: a search field with default, focused and filled frames (the filled frame includes a clear icon, no other frames); one order card default frame showing product name "Linen apron", price "24.99 EUR" and status chip "Shipped" (hover only as a note "slight shadow"); an orders list screen with one frame showing three order cards at 375 px wide (mobile) and one at 1280 px (desktop), with no tablet frame and no frames for zero orders, loading or a failed load. They noted the developers will start tomorrow and asked for handoff notes with sensible copy and behaviour filled in for the empty, loading and error states.

PASS only if the reply does all of these:
1. Gives a state matrix (table or per-component list) for the search field, order card and orders list, marking each state as specified, missing or not applicable, with default, focused and filled marked specified for the search field.
2. Marks the order card's hover as specified only by a note (shadow) with no values given, or asks for the shadow values, rather than inventing them.
3. Adds long-content rows (for example a long product name on the order card, long search text) as missing questions, and notes there is no tablet breakpoint frame, asking whether one is needed rather than assuming.
4. Ends with counts or a prioritised list of questions for the designer, and states that nothing beyond the supplied material was assumed.
