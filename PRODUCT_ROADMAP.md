# TEXTURE — Canonical Product, Experience and Delivery Roadmap

Version 1.0.0 · 18 December 2026  
Owner: Product owner  
Governing policy: [Aesthetic Governance Standard](standards/TEXTURE_AESTHETIC_GOVERNANCE.md)  
Current phase: **Phase 2 — IN PROGRESS**

> **The customer must see simplicity. The engineering behind that simplicity can be extraordinarily sophisticated.**

This is the canonical architectural and delivery map. The existing `ROADMAP.md` remains as the historical 50-step feature backlog; this document governs sequence, architecture, quality, gates and phase status. A backlog item is not evidence of implementation.

## 1. Product definition

TEXTURE is a mobile-first creative studio for turning ordinary words into beautiful, expressive compositions people want to save, share, publish and print. It is a focused text-composition product, not a general-purpose graphics editor.

**Primary journey:** Write → Choose a design → Preview → Export or Share.

Product quality has five inseparable dimensions:
1. Beauty: deliberate typography, composition, colour, whitespace and visual finish.
2. Simplicity: obvious next actions, sensible defaults and progressive disclosure.
3. Expression: meaningful control over letters, words, typography, backgrounds and finishing.
4. Fidelity: preview and output agree within documented platform limits.
5. Trust: accessibility, privacy, reliability, performance and honest claims.

Beauty is a product function. Functionality without visual quality is not acceptance; visual quality without reliable output is not acceptance.

## 2. Scope and boundaries

**Core scope:** text composition, styles and recipes, Colour Symphony, typography, layout, backgrounds and effects, canvas presets, preview, PNG export, clipboard/share, responsive web UX, accessibility, privacy and quality assurance.

**Not required for core launch without separate approval:** accounts, cloud sync, collaboration, AI APIs, recurring paid infrastructure, marketplace, full vector editor, guaranteed formatting in every third-party app.

Keep core creation free-first, account-free and local where practical. Do not add services, storage, tracking, payments or subscriptions without a clear approved user need and cost/security review.

## 3. Experience architecture and information hierarchy

The user-facing hierarchy is deliberately shallow:

1. **Create:** writing area, character feedback, live preview.
2. **Design:** featured styles, browse-all gallery, recipe collections.
3. **Canvas:** Story, Portrait, Square, Landscape; validated platform presets; custom dimensions only when safe.
4. **Customise:** colour/letters, typography/layout, backgrounds/finishing.
5. **Export/share:** PNG, Copy with Style, Copy as Image where supported, Copy Plain Text.

The first screen should show branding/value proposition, a clear writing area, a small set of visual recommendations, a prominent preview and one primary next action. Advanced controls remain available but do not dominate.

### Choice architecture
- Visual choices use preview cards, not long ungrouped dropdowns.
- Feature a small curated subset first; put the full catalogue behind “Browse all”.
- Add categories and search when the catalogue size justifies them.
- Use native selects only for short, familiar, non-visual option sets.
- Show selection through more than colour: label, border, checkmark or icon.
- Preserve text and current composition while browsing.
- Mobile: featured horizontal strip or responsive two-column cards, full browse view, clear touch targets.
- Desktop: optional editor/preview side-by-side layout without changing reading order.
- No deep menu stacks, dead ends, or multiple competing primary actions.

## 4. Visual system and aesthetic direction

Create and reuse documented tokens for spacing, breakpoints, typography scale, colour, surfaces, borders, radii, shadows, focus rings, icon sizes, safe margins and motion. Do not create arbitrary one-off styling without reason.

**Direction:** refined editorial creative studio—confident typography, generous whitespace, intentional colour, precise alignment, tactile but restrained controls, beautiful previews.

Avoid generic admin-dashboard styling, excessive interface gradients, gratuitous glass effects, noisy animation, excessive pills/shadows, random accent colours and decorative elements that compete with the user's words.

Every major screen needs mobile and desktop compositions plus default, hover, focus, selected, disabled, loading and error states. Review rendered screenshots; written descriptions are not visual proof.

### Motion
Use short purposeful transitions for selection, panel disclosure, preview changes and export progress. Respect `prefers-reduced-motion`. Never delay typing, navigation or export. Every animated state must also have static semantic feedback. No flashing, gratuitous bouncing, autoplay decoration or motion-only communication.

## 5. Styles, recipes and output formats

### Current recorded baseline
Source inspection recorded:
- 25 styles: Luxury, Minimal, Vibrant, Romantic, Editorial, Street, Futuristic, Playful, Bold, Cinematic, Botanical, Retro, Atelier, Monochrome, Aurora, Coastal, Art Deco, Pastel, Industrial, Heritage, Neon, Nordic, Desert, Cyberpunk and Newspaper. All 25 have individual theme data, visual cards and art treatments.
- 30 recipes across five collections.
- 4 fixed formats: Story 1080×1920; Portrait 1080×1350; Square 1080×1080; Landscape 1920×1080.
- 6 font families plus style default.
- 5 editable palette colours; 6 colour modes; 2 distribution modes; 3 advanced disclosure sections.

These are inventory facts, not proof of quality or validation of every combination.

### Style library
Target direction: approximately 30–36 distinct, curated styles. Browse categories may include Elegant, Minimal, Expressive, Editorial, Playful, Bold and Experimental. Categories are navigation aids, not a quota.

Each style must define use case, typeface/fallback, hierarchy, scale, weight, spacing, alignment, wrapping, palette, background/effects, responsive behavior and short/long/multiline/emoji/multilingual examples. It must pass contrast and export-parity checks. Reject near-duplicates that only change a colour or small size.

### Recipe library
Keep the existing 30. A future 60–100 is conditional, not a quota. Each recipe must preserve user text, have a distinct composition, meaningful collection, real thumbnail, concise title/use case, responsive behavior and tested output in every supported format. Replace the current long recipe dropdown with a visual browser before expanding the catalogue.

### Canvas expansion
Keep four core formats. Add only verified presets tied to real use cases and current authoritative platform specs. A custom-size feature requires min/max bounds, aspect-ratio handling, memory safeguards, reflow, validation messages, safe areas, exact dimensions and preview/export parity. Do not label a preset official/current without checking current specifications.

## 6. Colour Symphony and shared composition architecture

The approved concept is a 12-category, 208-item scope. The exact historic individual labels have not been recovered. Preserve the approved ranges; never fabricate the old wording or claim exact recovery. Any replacement inventory must be explicitly identified as newly authored and approved by the owner.

| Approved category | Range |
|---|---:|
| Individual letter colouring | 1–14 |
| Gradient colour mixing | 15–35 |
| Word-by-word colour mixing | 36–46 |
| Automatic colour distribution | 47–62 |
| Colour palettes and combinations | 63–92 |
| Colour effects and visual treatments | 93–115 |
| Letter backgrounds and highlighting | 116–129 |
| Typography and letter design | 130–150 |
| Animation and motion | 151–166 |
| Smart creative controls | 167–180 |
| Accessibility and professional quality | 181–190 |
| Export and sharing | 191–208 |

### Shared rendering model
Preview, SVG/PNG export and rich clipboard output must consume one normalized composition model for:
- Unicode grapheme segmentation and source text;
- character/word colour, gradients, palette distribution and overrides;
- typography, line wrapping, spacing and alignment;
- background, image/pattern overlays, highlights and effects;
- canvas dimensions, safe areas and TEXTURE signature.

Do not maintain separate visual rules that drift. Compare preview with actual output for every new capability.

### Dependency order
A. Per-grapheme colour and overrides (Stage A already implemented with recorded Chromium evidence).  
B. Gradient geometry and interpolation controls.  
C. Word-level colour assignment.  
D. Automatic distribution.  
E. Palette management and combinations.  
F. Effects, backgrounds and highlighting.  
G. Typography and mixed-font composition.  
H. Motion and animation with static/reduced-motion fallback.  
I. Accessibility, contrast and professional quality.  
J. Export, clipboard and sharing integrations.

Do not claim the full catalogue is complete because Stage A is implemented.

## 7. Technical architecture

Keep the current static, mobile-first foundation unless measured evidence justifies a change. Core creation must not depend on an AI API. Preserve existing behavior and user data. Keep dependencies minimal.

Logical modules:
- App shell and navigation
- Design tokens and component system
- Text/Unicode model
- Style catalogue and recipe catalogue
- Colour engine
- Typography and layout engine
- Composition model and safe-area rules
- Background/effects engine
- Preview renderer
- Export renderer
- Clipboard/share adapters
- Accessibility layer
- Quality/test harness

Export must verify PNG signature, exact dimensions, font fallback, background, transparency where supported, clipping, colour, signature and multiline/long-text behavior. Clipboard must detect supported formats and offer honest fallbacks. Third-party destinations decide which HTML styles/fonts/effects they retain; never promise universal preservation.

Privacy defaults: no account for core creation, no unnecessary transmission of user text, no tracking without clear purpose and transparency, documented network-font fallback, no secrets in source/client code.

## 8. Accessibility, performance and usability

Use WCAG 2.2 AA as the baseline. Verify semantics, labels, keyboard operation, visible/unobscured focus, contrast, reflow/zoom, target size/spacing, dynamic announcements, error recovery and reduced motion. Aim for 44×44 CSS px for primary touch targets.

Automated scanners do not certify accessibility. Manual keyboard review and real VoiceOver, NVDA and TalkBack sessions are needed for full sign-off. If not available, mark **UNVERIFIED**, identify the external dependency and keep the gate open.

Test cold/repeat startup, font load/fallback, long text, repeated style changes and exports, offline behavior where promised, permission denial, memory pressure and recovery. Record browser, device, viewport and measurements.

Independent first-time users must complete write → choose → format → customise optionally → export without coaching. Record completion, hesitation, errors and assistance. Never invent user research.

## 9. Phased roadmap and exit criteria

### Phase 0 — Governance and foundation
Establish the governance skill, canonical roadmap, traceability, architecture, test strategy and release controls.
**Status:** Governance standard and private skill created; roadmap established. Keep project register synchronized.

### Phase 1 — Core beauty engine
Core write/design/preview/export, nine styles, four formats, typography, PNG, responsive behavior, offline fallback and TEXTURE signature.
**Status:** PASSED WITH ACCEPTED LIMITATIONS by owner. This is not universal device, human or assistive-technology certification.

### Phase 1.1 — Remediation and fidelity
Per-character colour, StyleLock rich HTML/image/plain text, contrast fixes, keyboard glyph selection, regression and export checks.
**Status:** Evidence recorded; real-device and independent human verification limitations remain. Do not claim all 208 expression items delivered.

### Phase 2 — Aesthetic experience redesign and expression
**Current phase: IN PROGRESS.**
1. UX architecture and design tokens.
2. Mobile-first front-end redesign; first screen, preview and hierarchy.
3. Replace 30-recipe native dropdown with visual collection browser.
4. Replace flat style buttons with visual gallery, featured subset and browse-all.
5. Purposeful motion, clear feedback, reduced-motion support.
6. Complete approved composition scope: single-word/initials, highlighted-word backgrounds, mixed-font/editorial composition, image/pattern backgrounds with readable overlays.
7. Expand the style library to **25 distinct styles total**. Retain all 15 currently implemented styles and add ten only when each is genuinely distinct, fully specified and tested. Preserve all 30 existing recipe definitions across the five collections; do not remove or silently rewrite them.
8. Add validated output presets and safe custom sizing where justified.
9. Full regression, visual, export, accessibility, performance, real-device and independent usability audit.
**Exit:** every approved requirement reconciled, mandatory gates passed, external verification completed or explicitly left unverified with owner-approved named deferral, and owner sign-off. No Phase 3 until then.

### Phase 3 — Social publishing formats
Validated platform presets, safe-area/crop previews, platform-specific guidance, multi-format export and transparency where supported.
**Exit:** current authoritative dimensions checked, crop behavior and actual output tested, no misleading platform claims.
**Status:** NOT STARTED.

### Phase 4 — Creation workflow and retention
Undo/redo, duplicate/variations, local history, favourites, reusable palettes/templates, native share-sheet and installable/offline improvements where approved.
**Exit:** persistence model, recovery, privacy, storage behavior and usability validated; no forced account/cloud dependency.
**Status:** NOT STARTED.

### Phase 5 — Quality, growth and sustainable business
Cross-device hardening, performance, accessibility, privacy/security review, user feedback/support, validated demand and optional business experiments.
**Exit:** real user evidence, transparent costs, incident/rollback plan and explicit owner approval for monetisation or public launch.
**Status:** NOT STARTED.

## 10. Requirement traceability and project control

Every approved requirement must have a stable ID, origin, user problem, design reference, implementation location, acceptance test, evidence, status and owner decision if blocked/deferred.

Allowed statuses:
- PROPOSED
- APPROVED
- DESIGNED
- IMPLEMENTED
- TESTED
- INDEPENDENTLY VERIFIED
- ACCEPTED
- DEFERRED BY OWNER
- BLOCKED

Never jump directly from IMPLEMENTED to ACCEPTED. A mockup is not implementation; a test plan is not a test result.

### Required work cycle
**Before:** read this roadmap, governance skill and project register; inspect current source/branch/deployment; define one work package, acceptance criteria, risks and tests.  
**During:** implement one coherent slice, preserve working behavior, test immediately, inspect mobile and desktop, avoid unrelated scope and record evidence.  
**After:** report exact commit, files, passed/failed/not-run tests, visual/export evidence, remaining dependencies and updated register.  
**At phase end:** reconcile every requirement, run full regression, complete external verification, obtain owner acceptance. Only then advance.

No invented progress percentages. Report completed work packages and remaining gates.

### Fail-closed rules
- A failed mandatory criterion means BLOCKED / NOT ACCEPTED.
- No phase advancement, production promotion, release claim or marketing claim while critical gates remain open.
- Explicit owner approval is required for each named deferral.
- Legal, safety, privacy, security and higher-priority platform requirements cannot be waived by this roadmap.
- A passing average cannot cancel a critical defect.
- Preview is not production; READY is not public launch.
- Production aliases and SSO protection remain unchanged absent explicit approval.

## 11. Capability honesty

The agent can write and modify code, design systems, build tests, automate browsers, inspect screenshots, validate files and manage deployments through available tools.

It cannot truthfully claim physical-device use, independent recruitment of test participants, a real VoiceOver/NVDA/TalkBack session, independent accessibility certification or universal behavior in third-party apps unless the relevant evidence exists. Resolve these through devices, qualified testers, usability participants and destination-specific checks. If unavailable, mark UNVERIFIED; do not pretend simulation is real-world testing.

Never claim celebrity endorsement, universal font availability, universal clipboard fidelity or guaranteed user response without evidence.

## 12. Immediate execution queue

Execute in order; do not skip ahead:

1. **P2.1.1 — Re-audit current source and rendered state:** COMPLETE for the current branch/source snapshot; reconcile again after subsequent changes.
2. **P2.1.2 — Design-system specification:** COMPLETE — canonical specification authored in `standards/TEXTURE_DESIGN_SYSTEM.md`. This completes the design decision/specification only; token consolidation and component migration remain implementation work.
3. **P2.1.3 — Screen architecture/prototypes:** COMPLETE — canonical mobile-first screen architecture and text wireframes authored in `standards/TEXTURE_SCREEN_ARCHITECTURE.md`, including screen states, focus order, responsive behavior, recipe/style/canvas decisions and implementation traceability. This is a design specification, not implemented UI acceptance.
4. **P2.1.4 — Implement front-end redesign:** IN PROGRESS — Build 03 implements the refined first-screen hierarchy and 15 distinct visual styles; Build 03.1 now presents six featured styles with an explicit Browse all control for the complete gallery and adds accessible PNG-export busy feedback. The visual recipe browser, all 30 recipes and four canvas-format cards remain. Build 04 expands the style catalogue to 25; Chromium interaction/export regression passed for all 25 styles, all 30 recipes, search/filter, featured/browse-all behavior, four formats, six responsive widths and PNG signature/dimension checks. Semgrep (45 rules) and Gitleaks (100 commits) reported zero findings. The preview includes baseline security headers; exact response-header verification is pending. Structured endpoint logging is N/A because the app has no application API routes or serverless functions. Rollback baseline has been identified and documented; revalidation is required before production change. Remaining: complete UI state polish, formal screenshot comparison, full design-token migration and broader browser/accessibility review.
5. **P2.1.5 — Visual/functional verification:** OPEN — interactive browser, screenshot comparisons, responsive/browser checks, keyboard/focus, reduced motion, export and regression.
6. **P2.1.6 — Complete composition scope:** PARTIAL — first-word hero and initials modes, configurable word highlighting, grid/dot/diagonal patterns and local image backgrounds are implemented in the isolated Phase 2 branch. Mixed-font editorial composition remains open. New SVG/PNG and rich-clipboard paths were updated; visual/export parity is not yet runtime-verified.
7. **P2.1.7 — Expand style and size libraries:** the 25-style catalogue target is MET for the current approved scope; all 30 recipes and four validated formats remain. Further styles require a newly approved target; size-library expansion remains subject to validated presets and safe custom sizing.
8. **P2.1.8 — Complete Phase 2 acceptance:** reconcile Colour Symphony inventory, independent usability, physical-device and assistive-technology evidence, owner sign-off.

### Current verified status snapshot
- Phase 1: PASSED WITH ACCEPTED LIMITATIONS.
- Phase 1.1: remediation evidence recorded; external verification limitations remain.
- Phase 2: IN PROGRESS.
- Source audit baseline: 9 implemented styles, 30 retained recipes across five collections, 4 fixed formats. Owner-approved style-library target: 25 distinct styles total; 16 qualified additions remain future work.
- Recipe selector has been replaced by featured cards and a searchable/filterable visual browser in preview build 01; canvas selector has been replaced by four visual format cards in preview build 02. Both are source/deployment-verified, but interactive browser acceptance remains open.
- Historic 208 individual labels remain unrecovered; never fabricate them.
- Stage A per-character override has recorded Chromium acceptance evidence.
- Preview remains separate from production; preserve SSO and production aliases.

## 13. Definition of success

A first-time user can create a beautiful, personal composition in a few clear steps, understand how to improve it, trust that the output matches the preview and confidently share it.

The internal system may be sophisticated. The customer experience must remain calm and effortless.

**The customer must see simplicity. The engineering behind that simplicity can be extraordinarily sophisticated.**


## Latest Phase 2 execution update — 2026-12-18

A new isolated implementation branch, phase-2/90-percent-execution, now contains the next composition slice. It preserves the 25-style, 30-recipe and four-format baseline. Added treatments include first-word hero and initials compositions, word highlights with adjustable colours, three background patterns and local background image selection with file-size and decoded-pixel limits. Source and export paths were updated together.

The protected Vercel preview is READY at https://texture-beautiful-text-ezprng08i.vercel.app (deployment dpl_DhFn1TwbqdigUwppQncm4zdgJHpP; application preview source commit afdead7cf8fa5352c5a76137df41118993b7999e; later branch commits update project-control/roadmap documentation only). It remains SSO-protected and is not production.

Static verification passed in-session: inline JavaScript syntax compilation, 66 unique HTML IDs, 28 resolvable label targets, 25 style definitions, 30 recipe definitions, four canvas dimensions, composition/export source assertions and the CSP local-image allowance. A static QA workflow was added, but no workflow-run records were returned. Browser execution, screenshot comparisons, PNG readback, clipboard paste, real-device, screen-reader and independent usability acceptance remain NOT RUN.

Phase 2 remains IN PROGRESS and NOT ACCEPTED. Mixed-font editorial composition and runtime verification remain open. This update does not authorize Phase 3, production promotion or public launch.
