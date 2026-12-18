# TEXTURE — Phase 1.1 Undeferred Remediation Plan

**Status:** OPEN — R1–R8 not yet verified  
**Working branch:** `phase-1/undeferred-remediation`  
**Base commit:** `b245a6cb2dfb23cf8571abdb307e63fcd1684e97`  
**Production:** unchanged; no promotion authorised  
**Cash budget:** ₦0 unless separately approved

## Purpose

The Phase 1 owner sign-off remains a historical sign-off with accepted limitations. This follow-on programme explicitly reopens those limitations as active work. It does not rewrite history or imply that unperformed physical-device, human or billing tests have passed.

## R1 — Physical mobile and native browser

- Physical iPhone: native Safari; record exact iOS and device model.
- Physical Android: Chrome; record exact Android and device model.
- Test text entry, on-screen keyboard, viewport resize, rotation, touch targets, all design controls, PNG dimensions, clipboard/share, interruptions and recovery.
- Capture exported files and visual evidence. No physical access means BLOCKED, not PASS.

## R2 — Assistive technology and human accessibility

- Keyboard-only walkthrough, visible focus, logical tab order and no traps.
- VoiceOver/iOS Safari; NVDA/desktop browser; TalkBack/Android Chrome where available.
- Verify labels, semantics, colour picker operability, palette controls, live status, error recovery, focus restoration and copy/export feedback.
- Independent human review and issue remediation are required; automated audits alone are insufficient.

## R3 — Performance and memory

- Define baseline device/browser and acceptance thresholds before testing.
- Measure initial load, first usable preview, typing latency, font loading, palette updates, 1,200-character stress input, repeated PNG exports and long editing sessions.
- Inspect memory growth and recovery after failed exports. The previous 1,000-character check remains a smoke test only.

## R4 — Surface and decoration completeness

- Add fabric texture and broader dot/shape decoration options.
- Keep decoration deterministic and controllable; no obstructive overlays or text legibility regression.
- Verify layer order and preview/export parity across representative styles and all four canvas ratios.

## R5 — Colour contrast assurance

- Validate custom foreground/background combinations and gradient stops.
- Use WCAG 2.2 AA text contrast thresholds: 4.5:1 normal text and 3:1 large text.
- Provide clear warnings and practical correction guidance; account for per-letter colours and gradients without overstating compliance.
- Test algorithm edge cases, warning accessibility and known pass/fail fixtures.

## R6 — Complete Colour Symphony catalogue

Before implementation, recover and freeze the exact owner-approved 208-item catalogue from the project history. Track each item with a unique ID, acceptance criteria, implementation commit and test evidence. The known deferred slices include direct per-character overrides, named saved palettes, image palette extraction, advanced gradient geometry, colour effects, word backgrounds/highlighting, animation and additional export formats. Preserve a shared preview/export rendering model wherever possible. Do not claim all 208 items complete until every item is verified or the owner explicitly changes scope.

## R7 — StyleLock real-destination compatibility

- Maintain explicit support matrix for browser contenteditable and available real-world document, email and messaging apps on desktop/mobile.
- Test rich HTML, plain-text fallback, PNG clipboard support, denied permissions, unsupported image writes and paste fidelity.
- Report destination-specific limitations; no universal formatting guarantee.

## R8 — Cost reconciliation

- Retrieve actual Vercel/team usage or invoice evidence for the prior metered browser session.
- Record date, product, actual amount, currency, approval and evidence.
- If the billing evidence cannot establish the amount, keep it UNKNOWN / OPEN. Do not estimate.
- Obtain explicit approval before any future metered or paid testing.

## Completion gate

Phase 1.1 can close only after all R1–R8 have evidence, blockers are resolved or explicitly accepted by the owner, regressions pass, production remains unchanged unless separately authorised, and a final audit/sign-off is recorded. Phase 2 is on hold until then.


## 2026-12-18 implementation update

R4 and R5 have initial implementation on the remediation branch: fabric weave, dots, geometric shapes, corner marks, and sampled WCAG contrast warnings. Initial Chromium smoke checks passed for those controls and one Story PNG export. This is partial evidence only; R4/R5 remain PARTIAL pending cross-format/style parity, fuller colour test fixtures and accessibility review. The exact individual names of the 208-item catalogue have not been recovered; the known category ranges are recorded in PROJECT_CONTROL.md. R6 remains OPEN and must not be populated with invented original labels.


## 2026-12-18 expanded test and deployment update

- Headless Chromium 161.0.8219.4 selected all nine styles, exported all four formats with fabric texture and dot decoration, and verified exact PNG dimensions: 1080×1920, 1080×1350, 1080×1080 and 1920×1080.
- Responsive widths 320, 390, 768 and 1280 CSS px had no horizontal overflow. No page errors were recorded.
- Contrast fixtures passed/failed as expected: default palette 4.60:1 pass, black-on-white pass, white-on-white fail.
- Candidate preview: https://texture-beautiful-text-7lksspmgg.vercel.app (READY; deployment dpl_CfFLxjY2cpzu3aK9DV6D3pZ6tFG; source commit ddcbfdfe918749caf833924c47dbc0069be519de). Preview remains protected; production is unchanged.
- R4 and R5 remain PARTIAL pending cross-browser/native-device/AT and fuller colour QA. R8 billing endpoint returned costs_not_found; actual cost remains UNKNOWN.

### Confirmed Colour Symphony scope ranges

The owner-approved 208-item catalogue is grouped as follows: 1–14 individual-letter colouring; 15–35 gradient mixing; 36–46 word-by-word mixing; 47–62 automatic distribution; 63–92 palettes; 93–115 effects; 116–129 backgrounds/highlighting; 130–150 typography; 151–166 animation; 167–180 smart controls; 181–190 accessibility/professional QA; 191–208 export/sharing. The exact original item labels have not been recovered from the current records. Do not invent those labels or silently shrink scope; R6 remains blocked until the original list is recovered or the owner approves a replacement inventory.

## R6 Stage A — direct per-character overrides

**Status: IMPLEMENTED; Chromium acceptance PASS for the recorded matrix.** This is the first delivery slice for individual-letter colouring (approved catalogue range 1–14). The A01–A14 acceptance IDs below are newly authored testable delivery criteria, not recovered original catalogue labels.

| ID | Acceptance criterion | Result |
|---|---|---|
| A01 | Select a visible glyph in preview | Pass |
| A02 | Keyboard selection with Enter/Space | Pass |
| A03 | Independent position-based override | Pass |
| A04 | Apply custom colour | Pass |
| A05 | Reset one glyph | Pass |
| A06 | Clear all overrides | Pass |
| A07 | Override count and disabled states | Pass |
| A08 | Preview uses override | Pass |
| A09 | SVG/PNG export uses override | Pass |
| A10 | StyleLock rich HTML uses override | Pass |
| A11 | Contrast sampling includes overrides in gradient mode | Pass |
| A12 | Emoji ZWJ grapheme selection | Pass |
| A13 | Preserve across style and format changes | Pass |
| A14 | Clear stale overrides after source-text edits | Pass |

Chromium evidence: default sample had 22 visible glyphs; custom green character colour matched preview, SVG and rich HTML; one-letter reset passed; keyboard selection passed; white-on-white override failed contrast correctly in gradient mode; A👩‍💻B exposed three grapheme selections; all nine styles rendered; all four PNG formats exported with exact dimensions and valid signatures; style/format persistence and Clear all passed; responsive widths 320/390/768/1280 had no horizontal overflow; no page errors.

Overrides are session-only, not named/saved palettes or persistent documents. Native mobile, other browser engines and human assistive-technology testing remain open. The A01–A14 list is an implementation acceptance map, not a recovered verbatim catalogue.

### Stage A preview deployment

- READY preview: https://texture-beautiful-text-iyzeh46j7.vercel.app
- Deployment: dpl_2wohWCyknL7Q914CHTCCXYW3LUEt
- Deployed source commit: fdb97f59e982dfe959f606549cfab99432cd389c
- Authenticated HTTP 200 check confirmed the letter editor and keyboard-selection controls are present. Preview remains SSO-protected. No production promotion occurred.
