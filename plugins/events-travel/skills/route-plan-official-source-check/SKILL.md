---
name: route-plan-official-source-check
description: Plan or audit a transit commute or a hiking route under stated closures by checking every segment, station and transfer against the official sources the user supplied, excluding closed lines, and marking everything unchecked as unverified. Use when someone asks for a route, a commute around a closed line, or a hike and the answer could name wrong stations, closed lines or misplaced mountains. Not for live delays, timetables, fares or entry rules the user did not paste, or for presenting an unchecked route as an instruction.
metadata:
  tier: open
  level: L2
  domain: travel
  install: optional
  keywords: [route plan, transit closure, transfer check, hiking route, official notice, unverified]
  verified-runtimes: [claude-code, codex-cli]
---

# Route plan with official-source check

Models name plausible stations, reuse a line the user said is closed, and place mountains in
the wrong area. Official sources decide: operator maps and timetables, government or park
advisories. This skill does not replace them.

## Steps

1. List the stated closures first, quoting the notice if one was pasted, and the pasted
   network facts (lines, stations, transfers). Anything not pasted is unknown.
2. Build each candidate route as a segment-by-segment table with columns: leg / transfer, from, to,
   line or trail, pasted source (line or notice), status (`checked` against pasted text vs
   `unchecked`). Check every individual leg **and** every transfer explicitly against the pasted
   network.
3. Re-read the closures against the finished table: no leg may use a closed line, and no transfer
   may connect to a closed line. If a notice mentions a replacement bus or shuttle without route,
   stop, or schedule details, **do not quote or restate it as running** — describe it only as an
   unspecified replacement-service note with no route or schedule details, unverified and excluded
   from the route plan.
4. For a hike or outdoor route, never state a trailhead, trail name, region, distance, elevation or
   transit connection from memory. If no official map or notice was pasted, state explicitly that
   location, elevation, trail and access are **unverified** because no official source was supplied,
   name the authoritative source to check (official park or land-manager map/notice), and ask what
   is needed without proposing a route as an instruction or final plan.
5. Give **zero** travel times, frequencies, fares or entry rules beyond what the user pasted. State
   explicitly that live status and the operator's current timetable are **unverified**.
6. Close with a summary label ("checked against the pasted lines only; live status and operator
   timetable unverified") and the exact list of items to confirm on the operator site or official
   park/land-manager map before departure.

## Never

- Present an unchecked route as an instruction or as final.
- Invent a station, transfer, trail or elevation.
- Include a closed line, or call a replacement service running without a pasted source.
- Treat a missing source as confirmation.

The neighbour `traveler-fit-shortlist` picks which option; this checks that a route is valid.
