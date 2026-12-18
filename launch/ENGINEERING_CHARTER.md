# TEXTURE — Engineering Charter & Launch Readiness Contract

**Status:** Proposed operating contract; not a launch approval.  
**Product baseline:** static, client-side, mobile-first text composition studio.  
**Branch:** launch-readiness/operational-charter  
**Production:** unchanged. No rollout, promotion, feature-flag service, analytics integration or paid infrastructure is authorized by this document.

## 1. Outcome

**North Star:** Successful creation-to-export rate = unique eligible creator sessions that complete at least one successful export/copy action divided by eligible sessions that enter text and begin a composition. Report numerator, denominator, confidence interval and sample size. Do not count page views as success.

**Guardrails (proposed targets, not measured results):**
- Export completion ≥99.5% of initiated supported export operations.
- p75 LCP ≤2.5s; p75 INP ≤200ms; p75 CLS ≤0.1 on representative real-user data.
- Core editor availability ≥99.9% monthly, measured with synthetic checks and real-user evidence.
- No collection of source text, generated artwork, clipboard contents or user images for analytics.
- No critical/high security findings; no exposed secrets.
- Cost per successful creation tracked before any paid recurring service is approved.

**V1 non-goals:** mandatory accounts/cloud sync/collaboration; AI-dependent creation or always-on backend; general-purpose vector editor or guaranteed rich formatting in third-party apps.

## 2. Architecture reality and build-vs-buy

Current application has no application API routes, serverless endpoints or database. Core authoring/render/export is client-side. Therefore:
- Server-side QPS, distributed tracing, database dual-write and backend shadow traffic are currently NOT APPLICABLE.
- Browser RUM, synthetic availability, static-asset load testing, and browser workload tests are the relevant observability/load controls.
- Do not add a backend or analytics endpoint solely to satisfy a generic charter.
- Prefer managed services for commodity flagging/analytics only after privacy, cost, data residency and exit-plan review. Keep core authoring local and functional if optional telemetry/flag services fail.

## 3. Workstream ownership (single DRI each)

The accountable human must accept the role in writing before launch. Role placeholders are not assignments.

| Workstream | DRI | Current state |
|---|---|---|
| Product/North Star/scope | Product owner (owner confirmation required) | Unconfirmed |
| Frontend/composition | Technical lead (named person required) | Unconfirmed |
| Security/privacy | Security lead (named person required) | Unconfirmed |
| Observability/SLO | Observability lead (named person required) | Unconfirmed |
| Release/rollback | Release lead (named person required) | Unconfirmed |
| Incident command/on-call | Primary on-call DRI + backup (names/contact route required) | Unconfirmed |

One person may hold multiple roles, but each role has exactly one accountable DRI and a documented backup for incident coverage. No fabricated assignment.

## 4. Progressive exposure

1. **Dogfood (0% public change):** protected preview, internal testers, scripted browser regression, manual first-use feedback.
2. **Canary (1%):** only after dynamic flags, cohort allocation, telemetry, alert routing and rollback are tested. If the static hosting/CDN cannot guarantee the cohort split, do not call it a 1% rollout.
3. **5%:** expand after a full observation window and minimum sample threshold.
4. **25%:** repeat guardrail checks, browser/device coverage and incident drill.
5. **100%:** only after formal LRR/ORR approval and explicit production authorization.

For this static app, use a proven edge/feature-flag cohort mechanism if approved. Do not emulate percentage rollout with arbitrary URL parameters or claim Vercel deployment status is a traffic percentage. Keep prior deployment available; test exact rollback target before promotion.

## 5. Kill-switch contract

Each major optional capability must have a server/edge-controlled runtime flag with a safe default and a tested fallback: style gallery additions, recipes, Colour Symphony, advanced composition, image/pattern backgrounds, rich clipboard, image clipboard, network font loading and experimental rendering. The core text entry and basic export path must not depend on optional flags.

Requirements: change propagation target ≤60 seconds; flag read failure defaults to safe behavior; no client-side secret; operator audit trail; flag owner; expiry/review date; automated test proving disable and recovery; emergency operator access. A flag that requires redeployment is not a dynamic kill-switch.

Do not enable or claim these controls until a provider/configuration exists and the browser behavior is tested. Existing Vercel feature-flag inventory was empty at review time.

## 6. Rollback and incident triggers

Proposed automated *halt/rollback candidates*, subject to adequate sample size and attribution:
- Export failures >0.5% over rolling 10 minutes with ≥200 initiated exports, or ≥5 consecutive synthetic export failures across two regions.
- Uncaught JS-error sessions >1% over 10 minutes with ≥200 sessions.
- Core synthetic availability below 99.9% over a qualifying 10-minute window.
- p75 LCP >2.5s over 30 minutes with ≥500 eligible sessions, or p75 INP >200ms with adequate sample.
- Any confirmed critical security/privacy incident: immediately disable affected capability and freeze rollout; incident commander decides rollback.

First action: freeze exposure. Disable the specific feature flag. Roll back deployment only if issue is release-correlated or core journey is affected. Automated rollback must target a verified previous production deployment, confirm aliases and run post-rollback smoke tests. If the target is unavailable, halt promotion and page the DRI; never guess.

## 7. SLO and dashboard

Required panels: successful creation-to-export; export failure rate by format/browser; synthetic core journey success; JS error-free sessions; p75/p95 LCP/INP/CLS; asset request latency/error/cache; flag state and cohort; deployment/commit; cost and privacy collection health.

Dashboard must show time window, sample count, data freshness, denominator and alert state. Do not interpret no telemetry/no logs as zero errors. Alert on user-impacting symptoms, not noisy individual events.

## 8. Shadow/load validation

No production application backend exists, so backend shadow traffic is N/A. Before any static-app release, perform:
- Static asset load test at forecast peak concurrency and request rate.
- Browser workload test with representative concurrent sessions, long/multilingual text, rapid style changes, all canvas formats and repeated PNG exports.
- Measure p50/p75/p95/p99 latency, throughput, failed requests, browser exceptions, export duration, CPU/memory where available.
- Publish test script, environment, region, cache state, concurrency, QPS, duration and raw results.
- Do not state a peak-QPS pass until the owner supplies a forecast and the test has run.

## 9. Privacy by design

No source text, composition, image, clipboard payload, account identity or precise location in analytics. Prefer coarse event names, capability, format, duration bucket, success/failure category, browser family and viewport class. Strip URL query strings, redact identifiers, sample only when necessary, set retention and deletion policy, disclose telemetry and provide opt-out where appropriate. No third-party analytics or flag SDK until data-flow and CSP review. Fonts remain an external resource; preserve system fallback.

## 10. Dogfooding cadence and gates

Every weekly checkpoint yields a usable protected preview, a regression report, a small list of observed user frictions, and an explicit go/no-go decision. First-use testers must complete write → choose → canvas → export without coaching. Record task outcome and hesitation, not their text.

LRR/ORR requires: named DRIs and on-call backup; reviewed RFCs; flags tested; dashboard and alerts live; measured load baseline; incident drill; verified rollback target and rehearsal; security/privacy review; external device/assistive-tech limitations explicitly resolved or owner-approved; production authorization. Until then status is **NOT CLEARED**.

## 11. Decision log

- Keep the product static/client-side for v1; no backend added solely for operational theatre.
- No production promotion or alias changes in this workstream.
- No analytics/flag vendor or paid plan selected without explicit owner approval.
- Proposed SLO targets are hypotheses until measured and ratified.
