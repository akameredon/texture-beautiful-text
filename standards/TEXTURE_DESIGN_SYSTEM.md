# TEXTURE Design System Specification

**Status:** DESIGNED — specification approved for implementation work; not evidence of a complete code refactor.  
**Product:** TEXTURE — Words, with feeling.  
**Scope:** Phase 2, P2.1.2.  
**Baseline inspected:** `phase-1/undeferred-remediation`, Build 04 source snapshot.  
**Current implementation:** `index.html`; this document describes the target system and records the existing foundation.

## 1. Purpose and design principles

The design system makes the product feel like one calm, coherent creative studio rather than a collection of unrelated controls.

1. **Words first.** The writing surface and resulting composition are the primary content.
2. **Editorial restraint.** Use deliberate typography, whitespace, contrast and alignment. Avoid ornamental UI that competes with the user's words.
3. **Progressive disclosure.** Show the next useful decision first. Keep specialist controls grouped and optional.
4. **Visual choice.** Styles, recipes and canvas formats are visual decisions; present them as preview cards, not long native dropdowns.
5. **One source of truth.** Shared tokens and component states must govern all screens. Preview and exported output must continue to use the same composition settings.
6. **Accessible by design.** Semantic controls, visible focus, readable contrast, keyboard operation, touch-sized targets and reduced motion are baseline requirements.
7. **Mobile first.** The core journey must remain understandable and usable at narrow widths before desktop enhancements are added.

## 2. Brand and visual language

- Product name: **TEXTURE**
- Tagline: **WORDS, WITH FEELING.**
- Voice: confident, warm, concise, creative and never pushy.
- Primary surface: warm paper rather than stark white.
- Primary text: deep charcoal rather than pure black where practical.
- Accent: restrained indigo-violet for selection, focus and primary creative actions.
- Supporting colours: neutral stone, muted grey and white surfaces.
- Colourful expression belongs mainly in the user's composition, palettes, recipes and style previews—not in every application control.

Do not use the accent as a substitute for semantic success, warning or error colours. Status must also be conveyed by text or iconography, not colour alone.

## 3. Token architecture

Use semantic tokens in components. Component CSS must not repeatedly invent unrelated colour, spacing, radius, shadow or motion values. Tokens should be grouped by role and may reference primitive tokens.

### 3.1 Existing token foundation

The current source already includes this partial token layer:

| Token | Current value | Intended role |
|---|---|---|
| `--tx-paper` | `#f7f5f0` | Main application canvas |
| `--tx-ink` | `#191817` | Primary text |
| `--tx-muted` | `#69655f` | Secondary text |
| `--tx-line` | `#e7e2d9` | Subtle borders |
| `--tx-accent` | `#5b4bce` | Selection and primary accent |
| `--tx-accent-soft` | `#f5f2ff` | Selected/soft accent surface |
| `--tx-surface` | `#ffffff` | Raised content surface |
| `--tx-radius-sm` | `9px` | Small controls |
| `--tx-radius-md` | `13px` | Cards and medium controls |
| `--tx-radius-lg` | `20px` | Major panels |
| `--tx-space-1…6` | `4, 8, 12, 16, 20, 24px` | Base spacing scale |
| `--tx-focus` | `0 0 0 3px rgba(91,75,206,.2)` | Focus halo |

These values are the starting point, not permission to leave the rest of the CSS ungoverned.

### 3.2 Required semantic token groups

The implementation refactor must define and use the following groups:

- **Colour:** page, surface, surface-subtle, surface-selected, text-primary, text-secondary, text-inverse, border-subtle, border-strong, accent, accent-hover, accent-soft, focus, success, warning, danger.
- **Typography:** family-display, family-ui, family-mono (only if a real use case exists); size-xs/sm/md/lg/xl/display; weight-regular/medium/semibold/bold; line-height-tight/normal/relaxed; tracking-tight/normal/wide.
- **Spacing:** 4px base scale, extending consistently to larger section gaps; avoid arbitrary one-off values.
- **Radius:** control, card, panel, pill, circular.
- **Elevation:** none, card, floating; shadows remain subtle and must not reduce edge clarity.
- **Motion:** duration-fast/standard/slow and easing-standard/emphasized; motion must be optional under reduced-motion preferences.
- **Layout:** content max-width, editor column, preview column, gutter, sticky-header offset, safe-area padding and responsive breakpoints.
- **Focus:** visible outline colour, width, offset and halo.

Semantic names are mandatory in component rules. Primitive hex values and pixel values should be centralised, not scattered across component styles.

## 4. Typography system

### 4.1 Roles

- **Display/editorial heading:** Playfair Display, used sparingly for expressive page and section headings.
- **UI/body:** DM Sans, for controls, labels, explanatory text and general interface copy.
- **Creative output families:** Space Grotesk, Oswald, Cormorant Garamond, Manrope, Playfair Display and DM Sans. These remain user-facing composition choices, not mandatory UI fonts.

### 4.2 Hierarchy

Use a restrained responsive type scale:

| Role | Target range | Usage |
|---|---:|---|
| Display | 42–68px | Main page statement; fluid with viewport |
| Section heading | 20–22px | Major editor sections |
| Panel heading | 14–16px | Panel and preview titles |
| Body | 14–16px | Writing and explanatory copy |
| Control | 12–13px | Buttons and control labels |
| Supporting | 10–12px | Hints, metadata and captions |

Rules:
- Keep long-form explanatory text at a comfortable line length and line height.
- Do not use tiny text for essential instructions or actions.
- Use weight and spacing before adding more colours or decorative elements.
- Do not allow style names, dimensions or status text to truncate in a way that changes meaning.
- Preserve font fallback and offline behavior. Never promise that a network font is always available.

## 5. Spacing, layout and responsive behavior

Use a 4px base spacing rhythm. Common values are 4, 8, 12, 16, 20, 24, 32, 40 and 48px. Larger gaps should be intentional section spacing, not ad hoc padding.

### Layout rules

- Main content should remain centred with a comfortable maximum width.
- Desktop: editor and preview may sit side by side; preview may remain sticky only when it does not obstruct keyboard navigation or reduce usable space.
- Tablet and mobile: use a single-column flow with the editor controls before the preview/export area unless usability evidence supports another order.
- At narrow widths, cards must reflow without horizontal scrolling; preserve useful card labels and selection state.
- Respect device safe areas and browser zoom/reflow.
- Avoid fixed heights for content panels. Scroll long catalogues inside a clearly labelled region only when necessary.

### Responsive checkpoints

At minimum, verify 320, 360, 390, 768, 1024 and 1280 CSS-pixel widths. These are test checkpoints, not the only supported widths. Test intermediate widths when layout transitions appear.

## 6. Surfaces, cards and controls

### Surfaces

- Page surface: warm paper.
- Main editor and preview panels: white, subtle border, soft elevation, consistent large radius.
- Nested/advanced surfaces: neutral or very lightly tinted; avoid stacking multiple competing gradients.
- Creative preview stage: neutral surround that frames the actual artwork without competing with it.

### Cards

All choice cards must share:
- consistent padding, radius, border and focus treatment;
- a clear title and concise descriptor;
- a meaningful visual sample where the choice is visual;
- a selected state conveyed by at least two cues (e.g. border plus checkmark or selected text);
- keyboard operation and an accessible name;
- responsive sizing and no clipped essential text.

Use distinct card variants for style, recipe and canvas choices, but preserve common interaction patterns.

### Controls

- Text entry: clear label, comfortable padding, readable placeholder, visible focus and understandable character feedback.
- Buttons: one primary action per decision area; secondary actions visually quieter; destructive actions clearly differentiated.
- Selects: reserved for short non-visual lists. Do not use them for visual style, recipe or canvas browsing.
- Range controls: visible labels and current values where the value matters; keyboard-operable and touch-usable.
- Disclosure panels: descriptive summaries, clear open/closed state, logical keyboard behavior, and no important feature hidden without a discoverable label.
- Feedback: use concise status messages for applied recipes, export completion and recoverable failures. Never show success before the operation succeeds.

## 7. Interaction states

Every interactive component must specify and implement these applicable states:

- default;
- hover (pointer-capable devices only; never the sole indication);
- focus-visible;
- pressed/active;
- selected;
- disabled;
- loading/busy;
- success;
- warning/error;
- empty/no-results.

Selected state must not rely on colour alone. Disabled controls must remain understandable and must not be used to hide required information. Busy states must prevent duplicate operations while keeping status understandable to assistive technology.

## 8. Motion and feedback

- Use short, purposeful transitions for selection, disclosure and feedback.
- Motion must clarify cause and effect; do not animate merely for decoration.
- Avoid layout-shifting transitions and excessive bounce.
- Respect `prefers-reduced-motion: reduce` by removing non-essential movement and shortening transitions.
- Provide immediate visual state changes for selection; announce meaningful asynchronous outcomes in a live status region.
- Motion is never required to understand a state or complete an action.

## 9. Accessibility requirements

Use WCAG 2.2 AA as the baseline, with manual review still required.

- Semantic HTML and logical heading order.
- Explicit labels and accessible names.
- Full keyboard operation with visible, unobscured focus.
- Contrast verified for text, controls, borders and selected states.
- Reflow and zoom without loss of information or function.
- Primary touch targets aim for at least 44×44 CSS px.
- Status and errors are announced appropriately.
- Do not encode meaning through colour alone.
- Reduced-motion support.
- Test the actual rendered DOM; source-string scans alone do not prove accessible behavior.

Automated scans are necessary but not certification. VoiceOver, NVDA, TalkBack and independent first-time-user testing remain separate evidence requirements. Mark unavailable sessions UNVERIFIED.

## 10. Product-specific choice architecture

- **Styles:** visual gallery with featured choices and browse-all. Do not expose the entire library as a dense wall of equal-weight buttons.
- **Recipes:** retain all 30 current definitions and five collections. Preserve search/filter and featured cards. Applying a recipe must preserve user text.
- **Style library target:** 25 distinct styles total. Build 04 completes the catalogue: the original nine and the six Build 03 additions remain, plus Coastal, Art Deco, Pastel, Industrial, Heritage, Neon, Nordic, Desert, Cyberpunk and Newspaper. All 25 have individual theme definitions, gallery cards and visual treatments. Future additions require a separately approved target and the same distinctness, use-case, typography, responsive and preview/export qualification.
- **Canvas:** retain the four validated formats: Story 1080×1920, Portrait 1080×1350, Square 1080×1080 and Landscape 1920×1080. New presets require current authoritative platform evidence and output tests.
- **Advanced tools:** remain grouped under descriptive progressive disclosures; preserve a clear first-use path.

The target of 25 is a catalogue goal, not a quota that overrides quality. A style that fails distinction or output validation does not count.

## 11. Composition and export integrity

The interface design system must not create a separate rendering truth. Preview, PNG, rich clipboard and plain text must consume the same normalized composition settings wherever the output format supports them.

- Keep user text intact when changing styles or recipes.
- Preserve Unicode grapheme clusters and line breaks.
- Test short, long, multiline, emoji and multilingual text.
- Verify exact canvas dimensions, valid PNG signature, readable contrast, no clipping, font fallback, background/effects and signature behavior.
- Explain clipboard capability limits; destination applications decide which rich formatting survives.
- Never claim export parity until actual artifacts have been compared with the preview.

## 12. Governance and implementation checklist

Before marking a component compliant:
- [ ] Uses semantic tokens rather than scattered visual constants.
- [ ] Matches typography and spacing roles.
- [ ] Has consistent surface, border, radius and elevation.
- [ ] Defines default, focus, selected, disabled and feedback states as applicable.
- [ ] Works with keyboard and touch.
- [ ] Reflows at narrow widths and zoom.
- [ ] Passes contrast checks.
- [ ] Respects reduced motion.
- [ ] Has accessible labels and status feedback.
- [ ] Has visual regression evidence at mobile and desktop sizes.

Before marking the design-system refactor complete:
- [ ] Inventory current CSS values and map them to tokens.
- [ ] Remove conflicting/duplicated token declarations.
- [ ] Migrate shared components to semantic tokens.
- [ ] Verify all screens and advanced panels.
- [ ] Capture rendered mobile and desktop screenshots.
- [ ] Run automated accessibility and functional regression checks.
- [ ] Record manual and external checks as passed or UNVERIFIED.
- [ ] Update the project control register with exact commit and evidence.

**This specification completes P2.1.2 as a design decision.** Token consolidation, component migration, visual implementation and verification are separate implementation/acceptance work and must not be represented as completed by this document alone.
