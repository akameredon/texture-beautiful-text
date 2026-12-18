# Design Doc 01 — Product Metrics & Privacy

**Status:** Proposed; implementation blocked on product/security review.  
**DRI:** Product owner (human assignment/acceptance required).  
**Review gate:** Before adding any telemetry SDK or event transport.

## Problem and outcome
We need to learn whether creators complete the core job without collecting the words or artwork they create.

**North Star:** successful creation-to-export rate. Denominator: eligible sessions that enter non-empty text and initiate a composition action. Numerator: those sessions with at least one successful PNG export, rich copy, image copy or plain-text copy. Report each output type separately; do not hide unsupported formats in a combined number.

## Event contract (minimal)
- `creator_session_started`: random session-scoped ID, timestamp bucket, app version.
- `composition_started`: capability category only; no text.
- `style_selected`: stable style ID.
- `recipe_applied`: recipe ID and collection.
- `canvas_selected`: one of supported format IDs.
- `export_started`: output type and canvas format.
- `export_succeeded` / `export_failed`: output type, coarse failure category, duration bucket.
- `copy_succeeded` / `copy_failed`: plain/rich/image type, coarse failure category.
- `core_error`: allow-listed error code only; never exception message/stack if it can contain user content.

No raw text, image, clipboard payload, filenames, URLs with query strings, email, IP in product event payload, precise location, or persistent cross-site identity. Do not create session replay or keystroke capture.

## Data minimisation and controls
- Local-first. Core creation must work if analytics is blocked, offline or unavailable.
- Consent/transparency and opt-out UX before non-essential telemetry.
- Aggregate/coarsen timestamps, browser family and viewport bands.
- Retention default proposal: raw events ≤30 days; aggregated metrics ≤13 months, subject to legal review.
- Document processors, region, access controls, encryption, deletion and incident process before selection.
- No vendor selected; no SDK installed.

## Acceptance
Privacy threat model reviewed; event payload tests prove forbidden fields absent; CSP and network audit pass; opt-out blocks event transport; dashboard denominators validated; retention/deletion configured. Until then telemetry remains unimplemented and metric is not measurable in production.
