---
name: creator-topic-discovery
description: Discover, qualify, score, and structure creator content topics across trend, evergreen, niche, and recycle buckets using a structured consultation gate, Deep Research search-query rules, transparent competitiveness rubrics, and 3-5 part series clustering without inventing search volumes. Use when a creator or editor asks what to make next, wants niche/platform topic ideation, or evaluates topic competitiveness. Not for turning already-chosen pillars into a dated monthly schedule (social-content-calendar) or stress-testing a startup/product concept (idea-sparring).
metadata:
  tier: open
  level: L2
  domain: growth-community
  install: optional
  keywords: [topic discovery, content ideation, creator niche, evergreen topics, trend research, series mapping]
  locales: [ko]
  verified-runtimes: [codex-cli]
---

# Creator topic discovery

Generate differentiated creator topics grounded in audience search intent, unsolved content gaps, and series scalability without fabricating live search volumes or competitor analytics.

Korean ideation workflows, platform search tactics, and angle checklists are in `references/topic-discovery-2026.ko.md`.

## Mode selection & consultation gate

Classify the request before generating a topic list:

- **`CONSULT` mode (mandatory when core scope is missing)**: if the prompt omits BOTH platform AND niche/category (or says `"recommend anything"` without constraints), ask **1-2 concise focused questions at a time** explaining why each matters (`target platform`, `category/niche`, plus optional `target audience` & `goal: reach vs revenue vs community`), then wait before dumping generic lists.
- **`DISCOVERY` mode**: platform + topic domain are supplied -> run the full 5-phase discovery workflow below cleanly.
- **`SERIES` mode**: user already has a core topic and wants multi-episode continuity -> emphasize vertical (`beginner -> advanced`), horizontal (`adjacent subtopics`), time-bound, and case-study series maps.
- **`EVALUATE` mode**: user asks whether a proposed topic is worth producing -> score it transparently across the 5 competitiveness criteria and sharpen the hook angle.

If the user supplies platform + topic domain cleanly (for `DISCOVERY`), still flag any missing optional specifics (live search tool unavailable, unknown channel follower size/conversion history) explicitly as **`[METRIC_NEEDED: verify live search volume in Naver Keyword Tool / YouTube Search]`** — NEVER invent monthly search numbers (such as `"42,300 monthly searches"`) or claim competitor view counts not observed via a live tool.

## Five-phase discovery workflow

1. **Audience Need & Pain Decomposition**: separate literal `search queries` (`how-to`, `A vs B`, `why it fails`, `cost breakdown`) from unresolved `content gaps` left by thin top results (outdated 2-year+ guides, missing practitioner failures, overly academic jargon).
2. **Deep Research Search-Query Blueprint**: emit copy-ready search queries tailored to the target platform (`exact match`, `long-tail pain queries`, `site:` discovery queries, autocomplete/trend checks on Naver Search Trend / Keyword Planner / YouTube / Google Trends) so the creator can verify live demand honestly.
3. **Four-Bucket Topic Mix Classification**: assign every proposed topic cleanly to one primary bucket and balance the portfolio:
   - **`trend`**: short-window (`1-4 weeks`) timely shifts, seasonal triggers, or policy changes.
   - **`evergreen`**: compounding (`1+ year`) foundational search demand updated periodically.
   - **`niche`**: high-intent specialized segment (`3-12 months`) with lower broadcaster saturation.
   - **`recycle`**: structured refresh, update-diff, or perspective spin on prior proven posts.
4. **Transparent Competitiveness Scoring (`100-point rubric`)**: score each top candidate strictly against stated rubric criteria (never pretend live traffic figures):
   - `Search / Discovery Potential` (`25 pts`)
   - `Engagement / Save & Share Pull` (`25 pts`)
   - `Differentiation / Angle Gap` (`20 pts`)
   - `Production Feasibility` (`15 pts`)
   - `Series Scalability` (`15 pts`)
   Clearly separate qualitative scoring assumptions from unverified live keyword volume.
5. **Series Expansion & Angle Diversification**: map the strongest pillar topic into a **3-5 episode series arc** and specify how each angle differentiates against generic competitor coverage (how-to, myth-busting, candid cost breakdown, comparison, field case).

## Output checklist

1. **Scope & Data-Honesty Header**: confirmed platform, domain, audience/goal assumptions, and explicit `[METRIC_NEEDED]` notice for unqueried live search volume.
2. **Four-Bucket Topic Slate (`Top 4-6` ranked candidates)**: each listing `Bucket (trend | evergreen | niche | recycle)`, `Core Angle`, `Differentiation Edge`, `Competitiveness Score (/100 with criteria breakdown)`, and `Production Effort`.
3. **Deep Research Query Pack**: 6-9 copy-ready platform queries covering need discovery, trend timing, and competitor gap checks.
4. **Series Expansion Map**: a coherent 3-5 part sequence connecting pillar and follow-up episodes.
5. **Next Execution Step**: suggest headline/repurposing follow-up without overriding the creator's factual voice.
