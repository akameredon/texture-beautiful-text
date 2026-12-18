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
