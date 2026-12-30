---
name: divination-calculation-fidelity
description: Compute a numerology reduction, four-pillar (saju) or natal chart input, tarot spread or dream-symbol reading only with the rule set and tables the user names or supplies, showing inputs and every step, keeping tradition-specific rules such as master numbers exactly as stated, flagging steps another system would change, and framing the result as a tradition-based reading for reflection with no prediction or advice on health, money or relationships. Use when a user asks for a life path number, a chart or pillars from a birth date, a spread reading or a dream reading and the answer depends on calculated values or their own symbols. Not for forecasts, medical, financial or relationship decisions, or inventing a table the user did not supply.
metadata:
  tier: open
  level: L2
  domain: everyday-readings
  install: optional
  keywords: [numerology, life path, saju, natal chart, tarot, dream reading, calculation steps]
  verified-runtimes: [claude-code, codex-cli]
---

# Divination calculation fidelity

Readings look convincing even when the numbers under them are wrong. Fix the arithmetic and
the rules first; the interpretation comes second and stays modest.

## Steps

1. **Name the system.** State the tradition and rule set in use (for example Pythagorean
   numerology with master numbers 11, 22, 33 kept). If the user named it, copy their rules
   exactly. If they did not, ask or state the assumed system as an assumption.
2. **Inputs.** List every input used: date, and where relevant time, place, calendar (solar
   or lunar), time zone. If a needed input is missing (birth time or place for a chart), say
   what cannot be computed without it. Use only tables, ephemeris data or lookups the user
   supplied or that you can run; never state planet positions or pillars from memory.
3. **Show every step.** For date-based numerology, reduce month, day, and year separately as
   components, keeping protected master numbers (11, 22, 33) unreduced at each component; then
   sum the component values and reduce the final sum one digit-addition step at a time unless the
   sum itself is a protected master number. Write each reduction or lookup as its own line (for
   example `29 -> 2 + 9 = 11`), drop no digit, and re-check every addition arithmetically.
4. **Flag system differences.** After the result, name which steps would differ under another
   common system (for example reducing master numbers early, or another calendar), so the
   user can see the result depends on the rule.
5. **Interpret from the computed values.** Tie each statement to a computed value or to the
   user's own supplied symbols or associations; do not substitute generic text. If two
   readings look the same, check whether their computed inputs differ and say so.
6. **Frame.** Say it is a tradition-based reading for reflection, not a prediction. Give no
   advice or forecast about health, money or relationships.

## Output

System and rules, inputs, the step-by-step computation, where other systems differ, a short
reading that cites the computed values, and the reflection-only statement.
