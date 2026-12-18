# Design Doc 03 — Browser Observability & SLOs

**Status:** Proposed; dashboards and alerts not live.  
**DRI:** Observability lead (human assignment required).  
**Review gate:** Before any public canary.

## Applicability
There are no app API routes, serverless functions or database. Server structured endpoint logs, distributed backend traces, DB metrics and backend shadow QPS are not applicable today. Vercel platform logs do not measure client-side editor behavior.

## SLIs and proposed SLOs
- Core journey synthetic success: ≥99.9% monthly.
- Export completion: ≥99.5% of initiated supported operations.
- p75 LCP ≤2.5s, INP ≤200ms, CLS ≤0.1.
- JS error-free sessions ≥99.5%.
- Asset delivery: report p75/p95/p99 latency and HTTP error rate; ratify numeric threshold after baseline.

Use official Web Vitals definitions. Show sample size and confidence; avoid declaring SLO breach on low sample. Track browser family and viewport band only, not fingerprint.

## Dashboard
Panels: North Star funnel; export by format; synthetic journey; Web Vitals; JS errors by allow-listed code; asset latency/cache; feature-flag state/cohort; deployment SHA; privacy/telemetry health. Show freshness and data gaps.

## Alerting
Page only on actionable core-journey symptoms. Route to named primary/backup. Warnings create tickets; SEV thresholds freeze rollout. Do not page on isolated recoverable copy permission failures.

## Synthetic and load tests
Run browser smoke at preview and production endpoints from at least two independent regions where tooling permits. Load static assets separately from browser workloads. Record peak forecast, QPS, concurrency, duration, cache state and p50/p75/p95/p99. No peak benchmark is currently asserted.

## Acceptance
Dashboard populated with test and real telemetry, alert delivery tested, false-positive tuning completed, no user text collected, outage/opt-out tested, runbook linked, on-call acknowledgment tested.
