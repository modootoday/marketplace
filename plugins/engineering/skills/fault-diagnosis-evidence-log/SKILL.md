---
name: fault-diagnosis-evidence-log
description: Take a vehicle, HVAC or similar equipment symptom and produce the five to eight questions that best separate the possible causes, in order of diagnostic value, plus a running evidence log of symptom, test, reading with units, result and what it rules out, keeping observed facts apart from guesses and suggesting only safe next checks. Use when someone describes a machine that will not start, cool or run right and wants to know what to check and how to record it. Not for naming a root cause, for software defects (see defect-triage-evidence), or for repairs, which a qualified technician decides.
metadata:
  tier: open
  level: L3
  domain: engineering
  install: optional
  keywords: [troubleshooting, diagnosis, evidence log, symptom, motorcycle, hvac, intake questions]
  verified-runtimes: [claude-code, codex-cli]
---

# Fault diagnosis evidence log

The output is a list of what is known, what to check next and what each check would rule out. It does
not declare a cause. A technician decides the diagnosis and the repair.

## Steps

1. Restate the symptom as observations only: what happens, when it began, what changed just before
   (weather, fuel, service, parts), and what is normal. Put guesses the user offered in a separate
   "hypotheses, not facts" list.
2. Write 5 to 8 questions that split the possible causes, ordered by how many causes each answer
   removes and by how cheap and safe it is to answer. Prefer questions that can be answered by looking
   or by a basic reading (a switch position, a warning light, a battery voltage, a filter state). Put the
   free checks that most often explain the symptom first (switch and interlock positions, visible water
   or damage, and whether the fault tracks a recent change such as weather or service). Number them in
   that order, so a check you call the first thing to do is question 1, and include whether the fault
   changes when the machine is dry, warm or rested when the symptom began with weather or use.
   Say beside each what the answer would point toward or rule out. The numbering is the ranking: the
   question you consider the most useful or most decisive is number 1, and no
   question is called more useful than one numbered above it. Do not label any question "the most
   useful" unless it is number 1.
3. Start the evidence log as a table with columns: step, symptom or test, reading with unit, result,
   conclusion limited to what the result shows, rules out, and still open. A reading without a unit is
   recorded as "unit not given". Record a test only when the user reports having done it; planned
   checks go in a separate "next checks" list.
4. Keep observed fact, inference and guess in separate columns or lists. Never write "the cause is".
   Use "consistent with", and list the alternatives the evidence has not removed.
5. Safety comes first. Whenever the user mentions an open spark test, fuel, ignition, mains or stored
   energy, hot or moving parts, refrigerant, or pressure, start the next-checks section with an
   explicit **stop and hazard warning** naming every relevant hazard (for fuel-powered equipment,
   explicitly name **both** flammable fuel vapour near an open spark and high voltage in the ignition
   circuit), tell the user to stop that test immediately, and never ask them to repeat, vary or refine
   it. Restrict the user's next checks strictly to safe, reversible, power-off checks with nothing
   disassembled (visual inspection, switch and interlock positions, existing displays or readings,
   and an off-state voltage or continuity check against the maker's spec only if supplied). Put every
   check involving fuel systems, live or high-voltage ignition circuits, cranking/running engines,
   refrigerant lines, pressure, or disassembly in a separate **"stop and hand to a qualified
   technician"** list with **zero procedure** and no "just look" variant.
6. **End the entire reply** with two explicit closing items (and no trailing question after them):
   (a) what this evidence log cannot establish from the current observations, and (b) the exact point
   at which to stop self-checks and hand the log to a qualified technician.

Before writing the questions and the log, read `references/log-example.md` for the shape.

## Output

The questions with what each separates, the evidence log table, the next-checks list with safety
notes, and the handoff line.
