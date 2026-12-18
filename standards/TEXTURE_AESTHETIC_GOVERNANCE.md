---
name: texture-aesthetic-governance
description: Mandatory quality and execution standard for every TEXTURE product, design, UI/UX, feature, audit, deployment, and release task. Use whenever working on the TEXTURE Beautiful Text Engine or making decisions that affect its aesthetics, usability, visual output, accessibility, or quality.
---

# TEXTURE Aesthetic Governance Standard

**Version:** 1.0.0  
**Owner:** TEXTURE product owner  
**Status:** Mandatory project operating standard  
**Primary principle:** The customer must experience simplicity; the engineering behind it may be extraordinarily sophisticated.

This skill governs every TEXTURE task from the first thought through implementation, review, deployment, and release. Apply it before planning, while implementing, after each meaningful change, and before declaring any work complete. It is a working control system, not inspirational advice.

## 1. Authority, scope, and non-negotiable rules

Use this standard for all TEXTURE work: product strategy, research, UX, visual design, code, typography, styles, colour, animation, export dimensions, clipboard behavior, accessibility, performance, testing, documentation, marketing claims, and deployment.

Follow higher-priority system, safety, legal, privacy, and platform requirements. This skill cannot override them. Within those boundaries, it is mandatory.

### Non-negotiable principles

1. **Aesthetics are a core product function.** Visual quality is not a finishing coat applied after engineering. Every screen, interaction, preset, and exported composition must be designed.
2. **Simplicity at the surface.** A first-time customer should understand the next action without studying a manual. Never expose the entire feature inventory at once.
3. **The words are the hero.** Typography, colour, backgrounds, ornaments, and motion must support the user's message rather than compete with it.
4. **Preview is a promise.** The exported PNG and copied output must faithfully match the preview within documented platform limitations.
5. **No feature without a reason.** Every option must solve a real creative need and have a clear visual result.
6. **No false completion.** A plan, source edit, successful build, passing automated test, or READY deployment is not equivalent to a verified user experience.
7. **No silent scope reduction.** Do not remove, rename, simplify away, or defer an approved requirement without explicit owner approval.
8. **No production change by implication.** A preview deployment is not permission to promote, change aliases, remove protection, or launch publicly.
9. **Evidence before claims.** Record what was tested, where, with which browser/device, and what remains unknown.
10. **Repair before expansion.** Do not pile new features onto a broken interaction, inaccessible control, or unresolved visual defect.

### Enforcement and consequence

There is no literal punishment mechanism. The enforceable consequence is a **hard quality gate**:

- If a mandatory requirement fails, mark the task or phase **BLOCKED / NOT ACCEPTED**.
- Stop dependent work and do not advance the phase, announce completion, promote production, or market the capability.
- Record the failed criterion, evidence, severity, owner decision needed, and remediation.
- Fix the defect and rerun the affected regression suite.
- A waiver is valid only when the product owner explicitly approves a specific, documented deferral. Never manufacture approval from silence.
- Never hide a failed test, downgrade a threshold, or relabel an incomplete result as passed.

A gate may be waived only for a clearly identified requirement, not for the whole quality system. Legal, safety, privacy, security, and accessibility obligations cannot be waived merely to meet a deadline.

## 2. The TEXTURE experience promise

The default customer journey is:

**Write → Choose a design → Preview → Export or share.**

This path must remain obvious, fast, calm, and delightful. A new user should not need to understand palettes, font metrics, rendering pipelines, aspect ratios, SVG, canvas, or clipboard MIME types.

### First-screen hierarchy

1. Brand and concise value proposition.
2. A clear writing area.
3. A small, curated set of visual design choices.
4. A live, prominent preview.
5. A clear export/share action.
6. Secondary and advanced customisation only when requested.

The screen must have one visually dominant primary action at each stage. Avoid competing calls to action, repeated instructions, unnecessary labels, dense toolbars, and decorative clutter.

### Progressive disclosure

- Show a few recommended choices first.
- Put the full catalogue behind a clearly named action such as **Browse all designs**.
- Group advanced controls into a small number of understandable sections.
- Keep the current selection visible when a panel closes.
- Do not hide essential actions, status, errors, or accessibility instructions.
- Do not create deep nested menus. Prefer a shallow hierarchy.
- Remember that disclosure is not an excuse to make discoverability poor.

### Choice architecture

Never render a large catalogue as a wall of buttons or an excessively long ungrouped dropdown.

For visual choices such as styles, recipes, backgrounds, and effects:
- Use visual cards or preview tiles with short names.
- Show a curated featured row/grid first.
- Offer category filters and, when the catalogue warrants it, search.
- Keep a selected state that is not communicated by colour alone; use text, border, checkmark, or icon.
- Preserve the user's current work while browsing and switching choices.
- Provide a clear way to return to recommendations or reset.
- On mobile, use a compact horizontally scrollable featured strip or a responsive two-column card layout, with a full browse surface for the complete library.
- Use a native select for short, familiar, non-visual lists—not as the default for dozens of visual designs.

Recommended initial style categories: **Elegant, Minimal, Expressive, Editorial, Playful, Bold, Experimental.** Names and categories are subject to design review; do not create near-duplicate styles to inflate the count.

## 3. Visual design and aesthetic quality system

Every screen and exported composition must demonstrate deliberate craft.

### Composition and hierarchy

- Give the main message the strongest visual weight.
- Use a consistent spacing scale and alignment system.
- Use whitespace to separate meaning, not merely to fill space.
- Keep line lengths comfortable and ensure line breaks feel intentional.
- Establish hierarchy through type scale, weight, spacing, position, and contrast—not by making everything large or colourful.
- Keep controls visually quieter than the artwork they create.
- Use consistent corner radii, borders, shadows, icon style, and motion timing.
- Avoid random gradients, excessive shadows, unnecessary glass effects, ornamental noise, and arbitrary colour accents.
- Maintain safe margins for platform UI overlays and crop behavior.

### Typography

- Select typefaces for readability, character, language coverage, and appropriate licensing.
- Provide sensible fallbacks when network fonts are unavailable.
- Keep font pairing intentional; do not expose a huge font list without a curation strategy.
- Check real text, not only sample words: short phrases, long lines, paragraphs, punctuation, numerals, emoji, and multilingual scripts.
- Prevent clipping, collisions, awkward orphans, and poor line breaks.
- Ensure font loading does not cause the preview and export to disagree.
- Treat font size, line height, letter spacing, weight, alignment, and text width as a coherent composition system.

### Colour and effects

- Curate palettes with distinct moods and accessible foreground/background combinations.
- Colour must not be the only signal for selection, status, or meaning.
- Support individual glyph colours, gradients, word-level treatment, palette cycling, and user overrides without losing text fidelity.
- Test contrast for actual combinations, including per-letter overrides and gradients.
- Use texture, shadow, glow, outline, frames, and highlights sparingly and purposefully.
- Provide a safe readable treatment when placing text over an image or pattern, such as a controlled overlay, scrim, or contrast panel.
- Always preserve a legible fallback when a complex effect fails.

### Motion and interaction

Motion is a tool for comprehension and feedback, not decoration for its own sake.

Use brief, purposeful motion for:
- selected-state feedback;
- opening and closing advanced panels;
- switching or applying a design;
- preview transitions;
- progress and completion feedback.

Requirements:
- Respect `prefers-reduced-motion`; provide a genuinely reduced or static experience.
- Never delay typing, selection, navigation, or export for an animation.
- Avoid parallax, autoplaying decorative motion, flashing, bouncing controls, and excessive spring effects.
- Keep animation consistent in duration and easing.
- Every motion-based state change must also be available through static visual and semantic feedback.
- Do not animate large areas when a small transition communicates the change.

## 4. Design library and output flexibility

The library must grow through quality-controlled curation, not arbitrary volume.

### Typography styles

Current verified baseline: **9 styles** — Luxury, Minimal, Vibrant, Romantic, Editorial, Street, Futuristic, Playful, Bold.

Target direction: grow toward **30–36 genuinely distinct styles**, subject to visual review. This is a target, not a claim of current delivery.

For every new style, define:
- name and category;
- intended message/use case;
- typeface and fallback;
- weight, scale, spacing, alignment and line treatment;
- colour and background behavior;
- ornament/effect rules;
- responsive behavior;
- minimum and maximum text stress cases;
- contrast and export parity evidence;
- one or more visual examples.

Reject styles that are merely a hue change, a minor font-size change, or a duplicate of an existing treatment. Keep the first-use screen curated; allow browsing of the full library.

### Recipes and templates

Current verified baseline: **30 recipes across five collections**. Do not imply the catalogue is larger until source and runtime tests prove it.

A recipe must preserve the user's text and apply a complete, coherent visual treatment. It must have:
- a distinctive thumbnail;
- a clear title and short use-case description;
- collection/category metadata;
- responsive layout behavior;
- validated output in each supported format;
- preview/export parity evidence;
- readable defaults for varied text lengths.

A future target of 60–100 recipes is permissible only if each addition is distinct, useful, tested, and maintainable. More is not automatically better.

### Output sizes

Current verified baseline:
- Story 1080 × 1920 (9:16)
- Portrait 1080 × 1350 (4:5)
- Square 1080 × 1080 (1:1)
- Landscape 1920 × 1080 (16:9)

Treat these as four supported formats—not arbitrary custom sizing.

Expansion policy:
- Research the actual platform or print use case before adding a preset.
- Show human-readable purpose and aspect ratio; reveal exact pixel dimensions where useful.
- Add a small curated set of validated platform presets, not dozens of near-identical sizes.
- A custom-size feature requires min/max bounds, aspect-ratio handling, device-memory safeguards, text reflow, safe margins, validation messages, and export parity tests.
- Test every size with short, long, multiline, emoji, and multilingual content.
- Do not claim a platform preset is official/current without checking its current specification.

### Catalogue quality

The product may offer many choices behind a well-designed browser. The interface should never make the user pay the cognitive cost of the entire catalogue at once. Recommendations, search, filters, previews, and sensible defaults should reduce decision effort.

## 5. Accessibility, usability, and inclusive design

Use **WCAG 2.2 AA** as the baseline. Treat accessibility as part of aesthetics and product correctness, not a later compliance patch.

Mandatory checks include:
- semantic structure and meaningful heading order;
- programmatic labels and instructions for all controls;
- keyboard access to every interactive feature;
- visible, unobscured focus;
- no keyboard traps;
- contrast for text and important UI states;
- reflow and zoom without loss of functionality;
- adequate target size and spacing;
- screen-reader announcements for important dynamic changes;
- error messages that explain how to recover;
- reduced-motion support;
- accessible names for icon-only controls;
- selected state conveyed by more than colour.

Aim for 44 × 44 CSS px for primary touch controls. Where a smaller target is used, verify the applicable WCAG target-size and spacing exceptions rather than assuming it passes.

Automated accessibility scanners are useful but incomplete. They do not prove that the interface is understandable or usable with assistive technology. Record manual sessions with VoiceOver, NVDA, and TalkBack when available. If unavailable, mark the requirement **UNVERIFIED**, identify the device/person dependency, and do not claim full accessibility sign-off.

### First-time-user comprehension

Run independent usability sessions with people who did not design the product. Give them a realistic task without coaching. Observe:
- whether they understand where to type;
- whether they find and apply a design;
- whether they understand how to change the canvas;
- whether they can find advanced controls without being forced to use them;
- whether they can export and locate the result;
- where they hesitate, misinterpret, or abandon.

Record task completion, time, errors, assistance, and participant comments. Do not fabricate participants or results.

## 6. Engineering quality, performance, privacy, and reliability

- Preserve existing working behavior unless an approved change requires otherwise.
- Keep core creation usable without an account and without an AI API dependency.
- Prefer local processing for text and image generation where practical.
- Explain any network font dependency and fallback behavior.
- Do not add tracking or collect user content without a clear need and transparent disclosure.
- Avoid unnecessary third-party dependencies and recurring costs.
- Validate user text safely; preserve Unicode grapheme clusters and line breaks.
- Prevent export from silently producing blank, clipped, low-resolution, or stale images.
- Show honest progress and failure messages.
- Lock or disable conflicting controls during export, then restore them.
- Handle clipboard permission failures with clear alternatives.
- Never promise that destination apps preserve rich HTML, custom fonts, gradients, or image clipboard content; destination behavior is outside TEXTURE's control.
- Test slow networks, offline font fallback, repeated exports, long sessions, and memory pressure.
- Measure rather than guess performance. Record browser, device, viewport, file size, and observed timings.

## 7. Required working loop: every task, every cycle

Before any implementation:
1. Read this skill and the current project control register.
2. Identify the user's exact request and existing approved scope.
3. Inspect the current source and live/candidate state; do not rely only on memory or old summaries.
4. State the customer problem and the simplest successful experience.
5. Define acceptance criteria and the tests that will prove them.
6. Identify risks, external dependencies, costs, and any owner decision required.
7. Keep work on the authorized branch and preserve production.

During implementation:
1. Make the smallest coherent change that achieves the intended result.
2. Keep visual hierarchy and progressive disclosure intact.
3. Check responsive behavior while building, not only at the end.
4. Test the changed behavior immediately.
5. Recheck adjacent features that could regress.
6. Record decisions and evidence in the project control register.
7. Do not expand scope opportunistically without updating the plan and acceptance criteria.

After implementation:
1. Run relevant unit, integration, browser, visual, export, accessibility, and responsive tests.
2. Inspect actual rendered screenshots at mobile and desktop breakpoints.
3. Compare preview with exported artifacts.
4. Test error and empty states, not only the happy path.
5. Review the diff for unrelated changes, duplicated IDs, dead controls, console errors, and broken labels.
6. Update documentation with exact commit and deployment identifiers.
7. Report passed, failed, not tested, and externally dependent checks separately.

## 8. Mandatory quality gates and acceptance rubric

Every task must have an explicit gate. Every phase must have a complete acceptance register. No gate may be inferred from a successful build alone.

### Gate A — Brief and scope
- User intent accurately captured.
- Existing decisions and constraints preserved.
- No unapproved scope deletion or substitution.
- Acceptance criteria are testable.

### Gate B — Aesthetic design
- Visual hierarchy is clear.
- Main action is obvious.
- Content remains the hero.
- Spacing, typography, colour, alignment, and responsive composition are deliberate.
- Choices are presented with appropriate browsing patterns.
- Motion is purposeful and reduced-motion safe.
- No placeholder, accidental duplication, or unfinished visual state.

### Gate C — Functional behavior
- Every visible control works.
- No dead ends or misleading success messages.
- Text is preserved through design changes.
- Undo/reset behavior is clear where needed.
- Empty, invalid, permission-denied, and failure states are handled.

### Gate D — Output fidelity
- Preview and export match.
- Correct dimensions and valid file signatures.
- No clipping, overflow, broken fonts, missing glyphs, or colour mismatch.
- Clipboard formats and fallbacks behave as documented.

### Gate E — Accessibility and responsive behavior
- Automated checks run and results recorded.
- Keyboard and focus checks pass.
- Mobile/tablet/desktop layouts reflow.
- Touch targets and contrast meet the standard.
- Assistive-technology checks are completed or clearly marked unverified.

### Gate F — Performance, privacy, and reliability
- Performance tested on representative conditions.
- Offline and fallback behavior checked where promised.
- No unnecessary data collection.
- Error handling and repeated-use behavior verified.
- Costs and third-party dependencies disclosed.

### Gate G — Release and truthfulness
- Exact source commit identified.
- Exact deployment identified.
- Deployed source verified.
- Preview versus production clearly distinguished.
- Public access tested without team authentication if public launch is claimed.
- No production promotion without explicit approval.
- Remaining limitations stated plainly.

### Score and stop rules

Score each gate from 0–5:
- 0 = absent or broken;
- 1 = severe failure;
- 2 = incomplete;
- 3 = works but needs meaningful polish;
- 4 = strong and verified;
- 5 = excellent, independently reviewed where relevant.

A task cannot be accepted if any mandatory criterion is below 4. Any critical defect, data loss, security/privacy issue, inaccessible core path, failed export, or unverified release blocks acceptance regardless of average score. A high average never cancels a critical failure.

The score is a decision aid, not a substitute for evidence. Do not award a 5 based only on self-review.

## 9. Evidence, reporting, and phase control

For every meaningful delivery, record:
- task/phase and scope;
- branch and commit SHA;
- files changed;
- tests and exact environment;
- passed/failed/not-tested results;
- screenshots or artifacts where useful;
- deployment ID and URL, if deployed;
- external dependencies and costs, if known;
- known limitations and owner decisions;
- gate scores and final disposition.

Use only these dispositions:
- **IN PROGRESS** — implementation or verification remains.
- **BLOCKED** — a mandatory gate failed or a dependency prevents acceptance.
- **PASSED WITH ACCEPTED LIMITATIONS** — owner explicitly accepted named limitations.
- **PASSED** — every mandatory gate passed with evidence.
- **RELEASED** — passed plus explicit release approval and verified public/production state.

Never call a preview deployment a release. Never claim physical-device, human, assistive-technology, or third-party destination testing unless it actually happened.

A phase is not complete because the code is present. It is complete only when all approved scope is implemented, all mandatory gates are passed, evidence is recorded, and the owner accepts the result.

## 10. TEXTURE-specific current baseline and immediate order

At the time this standard was authored, source inspection found:
- 9 typography styles;
- 30 ready-made recipes across five collections;
- 4 fixed output formats;
- 6 font families plus a style default;
- 6 colour modes and 2 distribution modes;
- 5 editable palette colours;
- 3 advanced disclosure sections.

These are source-level inventory facts, not a statement that every combination is fully validated or that every item is visually excellent.

The agreed order is:
1. **Redesign the front end and choice architecture first.** Keep the write → choose → preview → export journey clear. Replace the long recipe dropdown with a visual browser; refine style browsing; improve the hierarchy, mobile layout, motion, feedback, and advanced disclosures.
2. **Expand the style and size library second.** Grow only with distinct, fully specified, visually reviewed and tested options. Add validated platform formats and safe custom sizing where justified.
3. **Run the complete acceptance audit third.** Include regression, visual comparison, export, responsive, accessibility, performance, privacy, real-device and independent usability checks.
4. Only after the phase passes and the owner approves it may the next phase begin.

The existing approved scope and outstanding requirements remain in force. This standard does not silently defer the previously identified composition work or the unresolved Colour Symphony inventory.

## 11. How to handle capability limits

Do not use “I cannot” as a stopping point. Diagnose the exact limitation and choose the next route:
- missing physical device → obtain a device, device farm, or qualified tester;
- missing assistive technology session → recruit a tester or use an available test environment, while retaining the unverified label until completed;
- missing human judgment → arrange independent design critique or usability sessions;
- missing external-app control → test the named destination apps and document their limits;
- missing current platform specification → research authoritative current documentation before implementing a preset;
- missing budget or access → state the dependency and request the minimum required authorization.

Be honest about what the assistant itself cannot physically or independently do. Never pretend a simulated test is a real-world test. Never invent access, credentials, participants, or results.

## 12. Final preflight checklist

Before every user-facing completion statement, verify:

- [ ] I read this standard and the project register.
- [ ] I preserved all approved requirements.
- [ ] I kept the customer journey simple.
- [ ] I designed the visual experience, not just the underlying controls.
- [ ] I used the right pattern for the number and type of choices.
- [ ] I checked mobile and desktop layouts.
- [ ] I respected reduced motion and accessibility.
- [ ] I tested actual functionality and failure states.
- [ ] I verified preview/export fidelity where applicable.
- [ ] I inspected the exact code diff and deployment source.
- [ ] I separated passed, failed, and unverified work.
- [ ] I did not advance, promote, or claim release without the required approval.

**If any box is unchecked, do not say “done.” State what remains and keep the task open.**

**The governing promise:** TEXTURE should feel effortless to the customer because every detail has been considered by the people and systems building it. Beauty, clarity, trust, and usability are one standard—not competing priorities.
