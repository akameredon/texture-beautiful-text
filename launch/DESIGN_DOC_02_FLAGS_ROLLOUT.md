# Design Doc 02 — Runtime Feature Flags & Progressive Rollout

**Status:** Proposed; no provider selected or flags live.  
**DRI:** Technical lead (human assignment required).  
**Review gate:** Before implementing dynamic flags or any production cohort release.

## Context
The app is static and client-side. Vercel's project feature-flag inventory returned no active flags at review. A deploy preview is not a percentage rollout.

## Decision criteria
Select a managed flag/edge mechanism only after comparing: runtime evaluation at edge/client, percentage cohorts, deterministic bucketing, kill propagation, outage behavior, audit log, SDK weight, CSP/network requirements, privacy, cost, regional behavior and exit path. No vendor chosen in this RFC.

## Flag catalogue
- `experience_redesign`
- `style_gallery_v2`
- `recipe_browser_v2`
- `colour_symphony`
- `advanced_composition`
- `background_effects`
- `clipboard_rich_html`
- `clipboard_image`
- `network_fonts`

Each flag needs owner, purpose, default, cohort, fallback, creation date, expiry/review date, and tested rollback behavior. Core write/basic preview/basic export is not gated off by optional flags.

## Cohort and safety
Use deterministic, privacy-preserving cohort allocation. Do not use fingerprinting. Persist only a short-lived random cohort token if needed; disclose it. Flag service failure must default to the known-good experience. Emergency disable must propagate within 60 seconds and be verified by synthetic checks.

## Rollout
Dogfood → 1% → 5% → 25% → 100%. Each step requires a minimum sample and full observation window. Stop on guardrail breach; no automatic advancement. If platform cannot guarantee percentages for static content, use a validated edge routing design or do not claim staged percentage rollout.

## Acceptance
Flags visible in provider console; browser tests prove on/off/failure defaults; cohort assignment tested; propagation timed; audit history retained; CSP/privacy review complete; no flag service dependency in core authoring.
