# Accessibility audit: Tanuki landing page

**Audited:** the single landing page in all six locales (`/`, `/en/`, `/sv/`, `/no/`, `/de/`, `/va/`), production build served with `astro preview`
**Date:** 2026-11-27
**Target:** WCAG 2.1 AA (WCAG 2.2 AA and AAA items are labelled where they come up)
**Branch:** `chore/update-deps`, including the uncommitted change in `src/pages/[...lang].astro`

---

## 1. Executive summary

The page starts from a solid base. Every text colour pair passes AA, focus rings are visible everywhere, and `<html lang>` is right in every locale (including `nb` and `ca-valencia`). The piece viewer is a native `<dialog>` and gives focus back when it closes. The filters use `aria-pressed` with a `role="status"` counter, and most of the scroll choreography switches off under `prefers-reduced-motion`. axe-core found **no WCAG violations** in any locale or viewport tested.

The real problems are in the parts automated tools can't see: keyboard behaviour and layout. The side menu is still in the tab order and the accessibility tree when it's closed. When it's open, it doesn't behave as a modal. In the piece viewer, pressing Tab gets stuck on the close button. At a 320 px width, the menu button is pushed off screen.

| Severity | Count |
|---|---|
| P0 Critical | 0 |
| P1 Important | 4 |
| P2 Minor | 7 |
| P3 Polish | 6 |

**Top 3 priorities**
1. Take the closed side menu out of the tab order and the accessibility tree, and make the open menu modal (A1, A2).
2. Let keyboard users reach every control in the piece viewer (A3).
3. Keep the header controls on screen at 320 px (A4).

---

## 2. Methodology

| Stage | What was done | Coverage |
|---|---|---|
| Automated | axe-core 4.10 (tags wcag2a/aa, wcag21a/aa, wcag22aa, best-practice), injected after scrolling the whole page so the animated states settle | es desktop 1440×900, es mobile 390×844, en desktop with `reduce` motion, va desktop |
| Keyboard | Scripted Tab, Shift+Tab, Enter, Escape and arrow keys in headless Chromium 131 (Playwright), recording focus target, visibility, opacity and outline for each step | Page tab order (45 stops), side menu, language list, piece viewer |
| Visual | Contrast worked out from the design tokens; reflow at 320 px; 200% zoom approximated with a 640×450 viewport; screenshots of sections | Desktop and 320 px |
| Motion | Computed styles under `reducedMotion: 'reduce'` | Keep-scrolling button, scroll behaviour, hero |
| No JS | Page loaded with JavaScript disabled | Hero |
| Code review | Every `.astro` component and the i18n files | Whole page |

### Gaps (not tested; affected sections are noted)
- **No real screen reader was used** (NVDA, VoiceOver, TalkBack). Screen reader findings come from the DOM, the accessibility tree and axe, not from listening. What announcements actually sound like (the filter status, the viewer's `aria-live` counter, how kanji are read) is **unverified**.
- No colour-blindness simulation, no text-spacing (1.4.12) override test, no Windows High Contrast / forced-colors test.
- Lighthouse and WAVE were not run; axe-core (Lighthouse's engine) was.
- The 200% zoom check used a 640 px viewport rather than real browser zoom.
- Headless Chromium had no CJK fonts installed, so kanji rendering in the screenshots doesn't show what users will see (see A17).

---

## 3. Findings by WCAG principle

| Principle | Findings |
|---|---|
| Perceivable | A4, A8, A10, A11, A16, A17 |
| Operable | A1, A2, A3, A5, A9, A12, A13, A15 |
| Understandable | A7, A14 |
| Robust | A1, A2, A6 |

---

## 4. Important findings (P1)

### A1. The closed side menu is in the tab order and the accessibility tree
- **WCAG:** 2.4.3 Focus Order, 2.4.7 Focus Visible, 1.3.2 Meaningful Sequence
- **Where:** `src/components/SideMenu.astro`
- **Found:** On page load, the **first 9 Tab stops** are the closed menu's close button, its 6 section links and its 2 Instagram links. All of them are off screen, at opacity 0. Keyboard users press Tab nine times with no visible focus before reaching the logo. Screen readers also read the whole menu (`<aside>` + `<nav>`) as page content, before the header.
- **Fix:** Put `inert` on `#side-menu` while it's closed. Remove it in `openMenu()` and add it back in `closeMenu()`, after the 500 ms transition. `inert` removes the menu from both the tab order and the accessibility tree.
- **Effort:** under 1 h

### A2. The open side menu isn't modal and doesn't report its state
- **WCAG:** 2.4.3 Focus Order, 4.1.2 Name, Role, Value
- **Where:** `SideMenu.astro`, `#menu-button` in `src/pages/[...lang].astro`
- **Found:** Opening the menu moves focus to Close (good). From there, 8 Tabs take focus out of the menu to the header controls behind it, which are covered by the panel. `#menu-button` has no `aria-expanded` or `aria-controls`. After Escape, focus isn't sent back to the menu button.
- **Fix:** While the menu is open, set `inert` on `#header`, the hero, `main` and `#keep-scrolling` (or rebuild the panel as a `<dialog>` opened with `showModal()`, as the piece viewer does). Toggle `aria-expanded` on `#menu-button` and point `aria-controls` at `menu-panel`. When the menu closes via Close, Escape or the backdrop, focus `#menu-button`. When it closes via a section link, let the jump happen and move focus to that section's heading (`tabindex="-1"`).
- **Effort:** 1–2 h

### A3. Piece viewer: Tab gets stuck on the close button
- **WCAG:** 2.1.1 Keyboard, 2.4.3 Focus Order
- **Where:** `src/components/Portfolio.astro`, the `#work-view` dialog and its `focusout` handler
- **Found:** Opening a piece focuses Close. Close is the **last** element in the dialog, so Tab goes to the browser chrome. The `focusout` handler sees `relatedTarget === null` and puts focus back on Close. 8 Tabs in a row stayed on "Cerrar". Shift+Tab does reach "Pieza siguiente", "Pieza anterior", "Curado" and "Fresco", and the arrow keys step between pieces, but neither is something a user would guess.
- **Fix:** Move the close button to the start of the dialog in the DOM (absolute positioning keeps it where it is visually). Tab then runs Close → switch → prev → next, and the existing handler gives a natural wrap. Consider adding a visually hidden hint that ← and → also step between pieces.
- **Effort:** under 1 h

### A4. At 320 px the header pushes the menu button off screen
- **WCAG:** 1.4.10 Reflow
- **Where:** `#header` in `[...lang].astro`
- **Found:** At a 320 px viewport, the header's control row ends at x=350, so `#menu-button` sits mostly off screen (`overflow-x: hidden` on `body` clips it). The menu is the only way into the section navigation. 390 px and wider are fine.
- **Fix:** Below about 360 px, make the booking pill icon-only (the link already has `aria-label={t.book.instagram}`, so wrap the visible text in `max-[359px]:sr-only`), or reduce the header padding and gaps.
- **Effort:** under 1 h

---

## 5. Minor findings (P2)

### A5. The keep-scrolling button bounces forever, even with reduced motion
- **WCAG:** 2.2.2 Pause, Stop, Hide (A); 2.3.3 Animation from Interactions (AAA)
- **Found:** `animate-bounce-pulse` (2 s, infinite) keeps running under `prefers-reduced-motion: reduce` and can't be paused. The button also stays fixed over the content on every section, including the last one, where it does nothing.
- **Fix:** Use `motion-safe:animate-bounce-pulse`. Hide the button (`hidden` / `inert`) once the hero has been scrolled past, or when there is no next section.

### A6. Without JavaScript the `<h1>` and tagline are hidden
- **WCAG:** 1.3.1 Info and Relationships, 4.1.2 (robustness)
- **Found:** `#hero-entrance { visibility: hidden }` is in the page CSS, and only GSAP reveals it. With JS off, or if the GSAP bundle fails to load, the page's only `<h1>` (and "Tattoo Studio") is invisible **and** missing from the accessibility tree.
- **Fix:** Only hide it once JS has run, for example `html.js #hero-entrance { visibility: hidden }` with a one-line inline script that adds the `js` class.

### A7. Japanese text has no `lang="ja"`
- **WCAG:** 3.1.2 Language of Parts
- **Found:** The eyebrows ("私たち", "地図", "作品", "流派", "流れ") and the visible kanji labels in Styles (漫, 光, 他) inherit the page language. A Spanish or English voice will misread or skip them.
- **Fix:** Wrap the Japanese in `<span lang="ja">`. Where a glyph is purely decorative, `aria-hidden="true"` is also fine (the large outline kanji already have it).

### A8. Long style names are clipped or overlap the collage on desktop
- **WCAG:** 1.4.4 Resize Text / 1.4.10 Reflow (content loss)
- **Found:** At 1440 px, the style heading "NEO TRADICIONAL" is cut off by the section's `overflow-hidden`, and "OTROS TRABAJOS" runs into the photo collage. German and Valencian names are likely worse. 200% zoom will make this worse.
- **Fix:** Add `overflow-wrap: anywhere` / `hyphens: auto` to `.style-name`, cap its `clamp()` by the column width (container query units such as `cqi`), or let the text column grow.

### A9. The language list stays open when focus leaves it
- **WCAG:** 1.4.13 / 2.4.3 (expected disclosure behaviour)
- **Found:** After opening the globe menu and tabbing through all six languages, focus moves to the menu button but the list stays open and covers content. It only closes on click or Escape.
- **Fix:** Add a `focusout` listener on `#lang-switch` that closes the list when `relatedTarget` is outside it. Also change `aria-current="true"` to `aria-current="page"` on the current language link, since it is a page link.

### A10. Placeholder content is exposed to assistive technology
- **WCAG:** 1.1.1 Non-text Content, 2.4.4 Link Purpose
- **Found:** Screen readers read "[Photo: studio interior at night, neon sign on]", "[Map — dark style, grayscale]", "[Flash art]" and "[PRICE]" aloud, and the portfolio names are "[Anime piece 1]" and so on. A flash card's whole link name is "狸 [Flash art] Maneki tanuki [PRICE] ~10 cm". Every Instagram link points to `https://instagram.com`.
- **Fix (before launch):** Replace the placeholders with real images and `alt` text. The Portfolio build check already requires `alt`; add the same rule for the who-we-are photo, the style tiles and the flash art. Give flash links a short name (`aria-label="Maneki tanuki, 10 cm, 80 €, book on Instagram"`) and drop the kanji from it.

### A11. Content outside landmarks; footer isn't a contentinfo landmark
- **WCAG:** 1.3.1 (best practice; axe `region`)
- **Found:** The hero `<h1>` sits outside `<main>`. The `<footer>` is nested inside `<section id="outro">`, so it doesn't count as a page footer landmark. There is no skip link (2.4.1). It matters less here, because there are only 5 header controls, as long as A1 is fixed.
- **Fix:** Move the hero inside `<main>` (or wrap it in a `<section aria-label>`). Move the footer out to sit beside `<main>`. Optionally add a "Skip to content" link as the first element.

---

## 6. Polish (P3)

| # | Finding | Fix |
|---|---|---|
| A12 | `html { scroll-behavior: smooth }` isn't turned off under reduced motion (2.3.3 AAA) | `@media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto } }` |
| A13 | Links open in a new tab without saying so (3.2.5 AAA) | Add visually hidden text such as "(opens Instagram in a new tab)" to the shared Instagram link, or keep it in the same tab |
| A14 | "→" in text links ("Ver trabajos de anime →") is read as "right arrow" | Wrap the arrow in `<span aria-hidden="true">` |
| A15 | The fixed, transparent header covers content while scrolling, so a focused element can end up under it (2.4.11 Focus Not Obscured, WCAG 2.2) | `scroll-padding-top` on `html` equal to the header height |
| A16 | Background garden motifs (gold ginkgo) sit behind text in places. Paper text on ginkgo gold is 1.83:1 and muted text on it is 1.29:1. No current overlap clearly hurt readability in the desktop screenshots, but positions are percentages and mobile wasn't checked | Keep motifs out of text columns, or lower the ginkgo opacity where they cross text |
| A17 | The Google Fonts `text=` subset for Noto Serif JP lacks 漫 and 他 (Styles labels), so those two fall back to whatever font the system has | Add them to the `text=` parameter in `Layout.astro` |

---

## 7. Passing checks worth keeping

- **Contrast (1.4.3):** paper/ink 16.8:1, muted/ink 7.1:1, muted/panel 6.7:1, ember/ink 5.9:1 (14 px eyebrows), accent/ink 5.6:1, ink on accent hover 5.6:1, `#5b534e` on paper 6.4:1, "Reservado" overlay 7.6:1. All pass AA.
- **Non-text contrast (1.4.11):** the unpressed filter border is 3.2:1 and the focus ring (accent on ink) is 5.6:1. Both pass.
- **Focus visible (2.4.7):** every stop showed a 2 px accent outline.
- **Target size:** header controls, filters and language links are at least 44 px.
- **Piece viewer:** native `showModal()`, `aria-labelledby`, Escape closes it, focus returns to the piece that was open, and the counter is `aria-live`.
- **Filters:** `role="group"` plus `aria-pressed`, and the result count is announced through `role="status"` (announcement unverified, see gaps).
- **Language switcher:** `aria-expanded`/`aria-controls`, `hreflang` and `lang` on every option, and Escape gives focus back to the button.
- **Reduced motion:** the hero dive, pins, reel, garden and flash deal-out all fall back to static states.
- **Decorative art:** the garden, glows, outline kanji and icon SVGs are all `aria-hidden`, and the hero art is `alt=""`.

---

## 8. WCAG 2.1 AA scorecard

| Criterion | Result | Notes |
|---|---|---|
| 1.1.1 Non-text content | Partial | Decorative content handled well; placeholders (A10) |
| 1.2.x Media | N/A | No audio or video |
| 1.3.1 Info and relationships | Partial | A6, A11 |
| 1.3.2 Meaningful sequence | Fail | A1 |
| 1.3.4 Orientation | Pass | |
| 1.4.1 Use of color | Pass | |
| 1.4.3 Contrast | Pass | |
| 1.4.4 Resize text | Partial | A8 |
| 1.4.10 Reflow | Fail | A4 |
| 1.4.11 Non-text contrast | Pass | |
| 1.4.12 Text spacing | Not tested | |
| 1.4.13 Content on hover/focus | Partial | A9 |
| 2.1.1 Keyboard | Fail | A3 |
| 2.1.2 No keyboard trap | Pass | Viewer: Shift+Tab and Escape get out |
| 2.2.2 Pause, stop, hide | Fail | A5 |
| 2.3.1 Three flashes | Pass | |
| 2.4.1 Bypass blocks | Partial | A11 (becomes a pass once A1 is fixed) |
| 2.4.2 Page titled | Pass | |
| 2.4.3 Focus order | Fail | A1, A2 |
| 2.4.4 Link purpose | Partial | A10 |
| 2.4.6 Headings and labels | Pass | |
| 2.4.7 Focus visible | Fail | A1 (invisible focus stops) |
| 2.5.x Input modalities | Pass | |
| 3.1.1 Language of page | Pass | |
| 3.1.2 Language of parts | Fail | A7 |
| 3.2.x Predictable | Pass | |
| 3.3.x Input assistance | N/A | No forms |
| 4.1.2 Name, role, value | Fail | A2 (`aria-expanded` missing) |
| 4.1.3 Status messages | Pass (unverified) | |

---

## 9. Remediation roadmap

**Phase 1 (about half a day):** A1, A2, A3 and A4. These are mostly in `SideMenu.astro`, `[...lang].astro` and the dialog markup in `Portfolio.astro`.
**Phase 2 (about half a day):** A5, A6, A7, A8 and A9.
**Phase 3 (before launch, content):** A10. Replace the placeholders with real photos, alt text, prices and the real Instagram URL.
**Phase 4:** A11–A17. Then test with a real screen reader (VoiceOver + Safari on iOS is the most likely audience for a studio site), and add an axe check to CI with `@axe-core/playwright` against `astro preview`.

### Tracker

| ID | Sev | WCAG | File | Effort | Status |
|---|---|---|---|---|---|
| A1 | P1 | 2.4.3, 2.4.7 | SideMenu.astro | S | Fixed |
| A2 | P1 | 2.4.3, 4.1.2 | SideMenu.astro, [...lang].astro | M | Fixed |
| A3 | P1 | 2.1.1 | Portfolio.astro | S | Fixed |
| A4 | P1 | 1.4.10 | [...lang].astro | S | Fixed |
| A5 | P2 | 2.2.2 | Layout.astro | S | Fixed |
| A6 | P2 | 1.3.1 | [...lang].astro | S | Fixed |
| A7 | P2 | 3.1.2 | WhoWeAre, WhereWeAre, Portfolio, Styles, Process | S | Fixed |
| A8 | P2 | 1.4.4 | Styles.astro | S | Fixed |
| A9 | P2 | 1.4.13 | LangSwitch.astro | S | Fixed |
| A10 | P2 | 1.1.1, 2.4.4 | Flash, Styles, WhoWeAre, WhereWeAre, Portfolio | Content | Open (content) |
| A11 | P2 | 1.3.1, 2.4.1 | [...lang].astro, Outro.astro | S | Partly fixed (footer still nested) |
| A12, A14, A17 | P3 | 2.3.3, 1.3.1 | Layout, Styles, WhereWeAre | S | Fixed |
| A13, A15, A16 | P3 | 3.2.5, 2.4.11, 1.4.3 | various | S | Open (design decision) |
| A18 | P2 | 2.5.3 Label in Name | [...lang].astro | S | Fixed |

---

## Appendix: raw data

- axe-core violations: `region` (moderate) on `#hero-text`, in all 4 configurations. Nothing else.
- axe-core incomplete: `color-contrast` on 52–54 nodes. axe couldn't determine the background because of images, gradients or `background-clip:text`. These were checked by hand against the tokens above.
- Page tab order (es, 1440 px): 9 hidden menu stops → logo → Reservar → map → language → menu → hero CTA → directions → 4 filters → 9 pieces → Instagram → 3 style links → 8 flash cards → Instagram → footer Instagram → keep-scrolling.

---

## Remediation log (2026-11-27)

**Found during the fixes:** A18. The header booking pill showed "Reservar" but its `aria-label` was "Reserva por Instagram", so the visible word wasn't part of its accessible name (2.5.3; voice-control users couldn't say "click Reservar"). The `aria-label` is gone; the name is now the visible text plus hidden "(Instagram)".

**Re-test (same scripts, after rebuilding):** axe-core reports no violations in any of the 4 configurations (the `region` violation is gone).
- Tab order starts with the skip link, then the header.
- The open menu keeps Tab inside itself and sets `aria-expanded`. Escape and Close return focus to the menu button; a section link moves focus to that section.
- The piece viewer's Tab order is Close → Fresh → Healed → Prev → Next, then wraps.
- The language list closes when focus leaves it.
- With JS off, the `<h1>` is visible.
- The keep-scrolling button is hidden at the end of the page and doesn't animate under reduced motion. `scroll-behavior` is `auto` under reduced motion.
- No overflow at 320 px.
- No style name overflows its column (es, de and va at 1440 and 390 px).

**Still open:** A10 (placeholder photos, prices and Instagram URL: content), the footer landmark part of A11, A13, A15 and A16. A real screen reader pass is still outstanding.
