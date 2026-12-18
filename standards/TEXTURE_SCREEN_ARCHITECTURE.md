# TEXTURE Screen Architecture & Experience Prototypes

**Status:** DESIGNED — P2.1.3 architecture/prototype specification complete; not a claim that every screen has been implemented or browser-accepted.  
**Product:** TEXTURE — Words, with feeling.  
**Branch baseline:** `phase-1/undeferred-remediation`.  
**Source inspected:** `index.html` current branch snapshot.  
**Companion standard:** `standards/TEXTURE_DESIGN_SYSTEM.md`.

## 1. Experience contract

The product's primary journey is:

**Write → Choose a design → Preview → Export or Share.**

The user should never need to understand rendering engines, colour distribution algorithms, SVG, canvas dimensions or clipboard MIME types to create something beautiful.

### Core principles

1. The writing field is the first and most obvious action.
2. Show a small number of curated visual starting points; let users browse more when they want.
3. Keep the live composition visible as the user's work develops.
4. Make the next step clear without turning the interface into a wizard.
5. Keep advanced controls optional and grouped by the user's intent.
6. Preserve the user's words when changing a style, recipe, palette or format.
7. Make output dimensions and copy limitations understandable before export.
8. Keep the core experience local-first: no account, upload or AI dependency.

## 2. Information architecture

### Primary workspace

- **Create:** text input, character count, starter inspiration.
- **Design:** visual style gallery and recipe browser.
- **Canvas:** four validated output formats.
- **Customise:** colour, individual letters, typography/layout, finishing.
- **Preview:** live composition, status and export details.
- **Export/share:** Download PNG, Copy with Style, Copy as Image, Copy Plain Text.

These are conceptual areas within one continuous workspace, not necessarily separate routes. Avoid navigation that forces the user through multiple pages for a simple creation.

### Advanced control groups

1. **Colour & individual letters** — colour treatment, distribution, palette, per-grapheme override.
2. **Typography & layout** — font, alignment, size, line height, weight, spacing, background and text colour.
3. **Textures, decoration & signature** — surface, decoration, signature.

Each disclosure must have a clear summary and preserve state when opened or closed. Advanced controls must not displace the writing field or make the primary path feel technical.

## 3. Primary responsive prototype

### 3.1 Mobile-first screen (single column)

The intended order is:

```text
┌────────────────────────────────┐
│ TEXTURE                 WORDS… │
├────────────────────────────────┤
│ Your words                     │
│ ┌────────────────────────────┐ │
│ │ Write your thought…        │ │
│ └────────────────────────────┘ │
│ Character count                │
├────────────────────────────────┤
│ A little inspiration           │
│ [Featured recipe] [Featured]   │
│ [Featured recipe]              │
│ Browse all designs             │
├────────────────────────────────┤
│ Choose your beauty             │
│ [Style card]    [Style card]   │
│ [Style card]    [Style card]   │
│ Browse remaining styles       │
├────────────────────────────────┤
│ Where will it live?            │
│ [Story]         [Portrait]     │
│ [Square]        [Landscape]    │
├────────────────────────────────┤
│ Optional customisation         │
│ [Colour & individual letters]  │
│ [Typography & layout]          │
│ [Textures & signature]         │
├────────────────────────────────┤
│ Your live creation             │
│ ┌────────────────────────────┐ │
│ │                            │ │
│ │       ARTWORK PREVIEW      │ │
│ │                            │ │
│ └────────────────────────────┘ │
│ Export dimensions               │
│ [Download PNG]                  │
│ [Copy with Style]               │
│ [Copy as Image] [Copy Plain]   │
└────────────────────────────────┘
```

**Mobile behavior**
- One column; no forced side-by-side editor/preview.
- Style and recipe cards use compact grids/carousels only where scrolling affordance is clear. No clipped controls or hidden essential labels.
- Keep the preview large enough to inspect. Do not shrink it to a thumbnail merely to fit it above the fold.
- The primary export action is visually dominant; other copy actions remain available but quieter.
- Avoid sticky bottom actions until usability testing proves they help and they do not cover content or focus.
- On small screens, preserve natural document scrolling. Do not create nested scroll traps.

### 3.2 Desktop screen (two-column workspace)

```text
┌────────────────────────────────────────────────────────────────────┐
│ TEXTURE                                           WORDS, WITH FEELING│
├───────────────────────────────────┬────────────────────────────────┤
│ CREATE & CUSTOMISE                │ YOUR LIVE CREATION              │
│                                   │                                │
│ Your words                        │          ARTWORK               │
│ [Writing field]                   │          PREVIEW               │
│                                   │                                │
│ A little inspiration              │ Export dimensions              │
│ [Featured recipes]                │ [Download PNG]                 │
│ [Browse all]                      │ [Copy with Style]              │
│                                   │ [Copy as Image] [Plain Text]    │
│ Choose your beauty                │                                │
│ [Visual style gallery]            │                                │
│                                   │                                │
│ Where will it live?               │                                │
│ [Four format cards]               │                                │
│                                   │                                │
│ Optional customisation            │                                │
│ [Three advanced disclosures]      │                                │
└───────────────────────────────────┴────────────────────────────────┘
```

**Desktop behavior**
- Editor and preview are separate columns with a stable, readable width.
- Preview may be sticky within the workspace only if it does not overlap controls, footer content or keyboard focus.
- The editor column remains the primary scroll surface; avoid independently scrolling nested cards.
- At intermediate widths, collapse to one column before either column becomes cramped.

## 4. Screen and component specifications

### 4.1 Header and brand

**Purpose:** identify the product without consuming the user's attention.

- Wordmark and tagline only; no crowded utility navigation in the core experience.
- Header remains visually quiet and compact.
- Do not make the logo the only way to navigate or communicate product state.

**States:** default, narrow-width wrapping, focus if any header action is introduced.

### 4.2 Writing field

**Purpose:** let the user begin immediately.

- Visible label: “Your words”.
- Placeholder should invite any kind of text without prescribing a template.
- Character counter updates while typing and states the 1,200-character limit clearly.
- Preserve line breaks, punctuation, emoji and Unicode grapheme clusters.
- Text edits invalidate character-position overrides only according to the documented text-model rules; communicate this behavior if a user's custom per-letter choices are cleared.
- Empty text is a valid state, but export/copy actions must explain why no content is available rather than producing a misleading success.

**States:** empty, focused, populated, near limit, limit reached, multiline/long content, input error if any.

### 4.3 Inspiration / recipe browser

**Purpose:** give users a fast visual starting point without requiring design knowledge.

- Keep five collections and all 30 existing recipe definitions.
- Show a small featured selection first; browse-all reveals the full collection.
- Search and collection filtering belong inside browse-all, not as permanent clutter above the writing field.
- Each card shows a visual palette cue, recipe name and collection. Style name may be metadata but should not dominate.
- Applying a recipe changes the visual treatment and preserves the user's exact text.
- The browser must expose result count, no-results state and selected/applied feedback.
- The target of 25 styles does not change the recipe count or silently replace recipe content.

**States:** featured, browse collapsed, browse expanded, searching, filtered, no results, applied, keyboard focus.

### 4.4 Style gallery

**Purpose:** choose the overall visual personality.

- The gallery currently presents 25 distinct styles: the original nine, six Build 03 additions and ten Build 04 additions. Six featured cards are visible initially; Browse all reveals the full 25-card catalogue.
- Present a limited featured set initially, with a deliberate “Browse all styles” affordance.
- Each card uses a representative sample that communicates its actual composition, not merely the letters “Aa” in a different colour.
- Each style must have a short human-readable description and an identifiable visual signature.
- A style choice updates preview immediately and does not change the user's text.
- Distinguish selection with border/check/selected label as well as colour.
- The browse-all gallery may add search or category filters only if the catalogue becomes difficult to scan.

**States:** featured, browse all, selected, hover, focus, empty filtered results (if filtering is added).

**Catalogue integrity:** do not count colour-only or font-only duplicates as separate styles. Each new style needs a documented use case, composition, typography, responsive behavior and export verification.

### 4.5 Canvas selector

**Purpose:** choose where the composition will be published.

Retain the four validated choices:
- Story — 1080 × 1920
- Portrait — 1080 × 1350
- Square — 1080 × 1080
- Landscape — 1920 × 1080

Each option shows its name, ratio silhouette and exact pixel dimensions. Selection updates the active state, preview and export dimensions together. Keep the hidden compatibility state synchronized until the renderer is safely refactored.

**States:** selected, unselected, focus, narrow layout, update in progress if rendering becomes asynchronous.

### 4.6 Advanced controls

**Purpose:** allow expressive customisation without burdening first-time users.

- Use three descriptive disclosure groups as defined in the information architecture.
- Keep controls in a predictable order and use labels that describe the result, not internal implementation.
- Show current values for range controls.
- Palette controls should remain visually grouped and clearly numbered.
- Individual letter controls must identify the selected grapheme and its position; do not require precision tapping on tiny glyphs.
- Provide clear reset actions and explain their scope.
- Preserve settings when panels open/close and when the user changes between compatible choices.

**States:** collapsed, expanded, modified, reset, disabled/not applicable, contrast warning, validation error.

### 4.7 Live preview

**Purpose:** make the output tangible and trustworthy.

- Label as “Your live creation” and indicate live updates without excessive animation.
- Preview is the visual centre of the output side.
- Use a neutral surround so the artwork—not the app chrome—owns the colour.
- Preserve the selected canvas ratio and show the complete composition without clipping.
- When content is empty, show a calm empty prompt rather than a fake finished artwork.
- On rendering failure, keep the user's text and controls intact and provide recovery feedback.

**States:** empty, rendering, ready, updated, font fallback, overflow/fit fallback, error.

### 4.8 Export and copy actions

**Purpose:** help the user take the finished work out of TEXTURE.

Action hierarchy:
1. **Download PNG** — primary, predictable output.
2. **Copy with Style** — rich HTML plus plain-text fallback where supported.
3. **Copy as Image** — PNG clipboard where supported.
4. **Copy Plain Text** — reliable text fallback.

Rules:
- State the current dimensions near the primary export action.
- Disable or guard actions when there is no text or no valid composition.
- Show a busy state during file creation and prevent duplicate requests.
- Only show success after the browser confirms the operation.
- For clipboard failures, give a useful fallback (e.g. Download PNG or Copy Plain Text).
- Explain briefly that the destination application controls which rich formatting it retains.
- Never promise that every external app preserves fonts, gradients, backgrounds or effects.

**States:** ready, empty, preparing, success, unsupported, permission denied, failed/retry.

## 5. Navigation and focus order

The primary journey is one continuous page, so the DOM and focus order must match the visible reading order:

1. Brand/header.
2. Writing label, field and character feedback.
3. Featured inspiration and browse-all controls.
4. Style gallery.
5. Canvas selector.
6. Advanced disclosure groups and their contents when expanded.
7. Preview.
8. Export details and actions.
9. Footer.

Keyboard requirements:
- Tab order follows the sequence above.
- Cards use native buttons or equivalent complete keyboard behavior.
- Selected state is exposed programmatically.
- Disclosure summaries work with Enter and Space.
- Focus is never moved unexpectedly when the preview updates.
- Export status is announced without stealing focus.
- Avoid positive tabindex and hidden focusable compatibility controls.

## 6. Responsive behavior and breakpoints

Use content-driven breakpoints. The current source uses a desktop two-column transition around 800px; preserve only if visual testing supports it. Verify at minimum 320, 360, 390, 768, 1024 and 1280 CSS px, and test intermediate widths.

Acceptance:
- no horizontal page overflow;
- no clipped labels, card titles or buttons;
- all controls reachable by scroll and keyboard;
- preview aspect ratio preserved;
- no sticky element obscures focus;
- touch targets aim for 44×44 CSS px;
- zoom/reflow does not remove functionality.

## 7. Content and microcopy rules

- Use plain language: “Choose your beauty”, “Where will it live?”, “Your live creation”.
- Avoid technical terms such as MIME, SVG, grapheme segmentation, render pipeline or rasterisation in customer-facing copy.
- Use short helper text only when it prevents a likely mistake.
- Describe what a control does, not how the code works.
- Avoid exclamation marks and promotional hype in routine interface feedback.
- Error messages should state what happened and what the user can do next.
- Do not call a style “new” unless it is genuinely new in the catalogue.

## 8. Accessibility and reduced-motion behavior

- Follow the companion design-system specification and WCAG 2.2 AA baseline.
- Every card, input, button, disclosure and slider has a meaningful accessible name.
- Selection is communicated with text/state and not colour alone.
- Preview updates do not create noisy screen-reader announcements on every keystroke; announce meaningful milestones and errors.
- Keep focus visible and unobscured.
- Ensure text contrast and control boundaries remain perceivable.
- Reduced-motion users receive immediate or near-immediate state transitions without nonessential movement.
- Manual VoiceOver, NVDA and TalkBack sessions remain required evidence; automated scans do not certify assistive-technology usability.

## 9. Data and state preservation

- Changing style, recipe or canvas must not alter the user's text.
- Recipe application must not reset text, cursor position or unrelated settings unless the recipe explicitly owns that setting and behavior is documented.
- Opening/closing advanced panels must not reset their values.
- Export actions must use the same current composition settings shown in preview.
- Clear/reset controls must state whether they reset one control, one group or the whole composition.
- Do not add cloud persistence or user accounts as a prerequisite for this workflow.

## 10. Prototype-to-implementation traceability

| ID | Area | Prototype decision | Current source baseline | Implementation work remaining |
|---|---|---|---|---|
| P2.1.3-01 | Workspace | Mobile single column; desktop editor/preview split | Existing responsive workspace | Reconcile exact DOM/focus order and validate screenshots |
| P2.1.3-02 | Writing | First action, visible counter and 1,200 limit | Existing textarea/counter | Refine hierarchy, empty/limit states and microcopy |
| P2.1.3-03 | Recipes | Featured cards + searchable collection browser | 30 recipes, 5 collections, visual browser | Visual polish, state and interactive acceptance |
| P2.1.3-04 | Styles | Featured gallery + browse-all for 25 | 25 visual style cards in Build 04; six featured, 25 on expansion | Catalogue target met; future additions require new owner-approved scope |
| P2.1.3-05 | Canvas | Four ratio cards with dimensions | 4 visual format cards | Browser interaction and accessibility acceptance |
| P2.1.3-06 | Advanced | Three optional intent-based disclosures | Three advanced groups | State, keyboard, spacing and responsive refinement |
| P2.1.3-07 | Preview | Large, central, ratio-preserving artwork | Existing live preview | Improve visual hierarchy and all rendering states |
| P2.1.3-08 | Export | Primary PNG; secondary copy choices | Existing four actions | Loading/error/unsupported states and browser regression |
| P2.1.3-09 | Accessibility | Logical focus, announcements, reduced motion | Partial source support | Full rendered DOM and manual AT verification |

## 11. Acceptance checklist for P2.1.3

- [ ] Mobile and desktop screen architecture documented.
- [ ] All primary screens/areas and states specified.
- [ ] User journey and action hierarchy defined.
- [ ] Recipe preservation (30 definitions) recorded.
- [ ] Style target (25 total) and browse-all model recorded.
- [ ] Four canvas formats and compatibility state documented.
- [ ] Advanced panels and reset/state behavior documented.
- [ ] Preview and all export/copy states documented.
- [ ] Focus order, keyboard behavior and responsive rules documented.
- [ ] Design-system companion standards referenced.
- [ ] Source implementation gaps mapped to stable traceability IDs.
- [ ] GitHub read-back and project-control entry completed.

**P2.1.3 completion boundary:** this document completes the architecture and prototype specification. It does not mean the current UI has been fully redesigned, that all states are implemented, or that browser/visual/accessibility acceptance has passed. Those belong to P2.1.4 and P2.1.5.

## 12. Next implementation order

1. P2.1.4a — Refine first-screen hierarchy: writing field, inspiration and style choice.
2. P2.1.4b — Implement featured/browse-all style gallery architecture without deleting existing styles.
3. P2.1.4c — Align mobile/desktop workspace and preview hierarchy with this prototype.
4. P2.1.4d — Implement explicit empty, selected, busy, success, unsupported and error states.
5. P2.1.4e — Apply the design-system tokens consistently and remove visual drift.
6. P2.1.5 — Run real interactive browser, screenshot, responsive, keyboard, reduced-motion, export and regression checks before acceptance.

**The customer must see simplicity. The engineering behind that simplicity can be extraordinarily sophisticated.**
