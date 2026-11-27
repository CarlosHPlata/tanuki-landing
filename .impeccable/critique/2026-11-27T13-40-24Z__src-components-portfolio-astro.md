---
target: Selected works gallery (Portfolio.astro)
total_score: 18
max_score: 28
na_heuristics: 7,9,10
p0_count: 0
p1_count: 3
target_identity: "file:/home/legion/projects/tanuki-landing/src/components/Portfolio.astro"
target_fingerprint: "sha256:681abe4c2fe848bef18239202105a6e7fa581509401f9ab01cced6db3982a11e"
target_path: /home/legion/projects/tanuki-landing/src/components/Portfolio.astro
timestamp: 2026-11-27T13-40-24Z
slug: src-components-portfolio-astro
closed: true
---
Method: dual-agent (A: independent design review · B: detector + browser evidence)

Target: Selected works gallery, src/components/Portfolio.astro. Viewed at 1440, 1366, 1024, 820, 390 px and reduced motion. No PRODUCT.md / DESIGN.md; code is the design authority.

## Design Health Score

| # | Heuristic | Score | Key issue |
|---|---|---|---|
| 1 | Visibility of System Status | 2 | No progress cue while pinned; a filter click jumps the scroll back up to ~600px unannounced |
| 2 | Match System / Real World | 3 | Prints-on-a-table reads well; "Irezumi" / "Neo-trad" rely on the previous section |
| 3 | User Control and Freedom | 2 | Cards can't be opened; filters rewind position; keyboard focus displaces the layout |
| 4 | Consistency and Standards | 2 | Cards lift on hover like the Flash cards (links) but do nothing |
| 5 | Error Prevention | 3 | A 3-card filter still pins for a pointless 173px |
| 6 | Recognition Rather Than Recall | 3 | Captions vanish on dimmed cards |
| 7 | Flexibility and Efficiency | n/a | Nine-item gallery section |
| 8 | Aesthetic and Minimalist Design | 3 | Strong start frame; ghosted top row, hollow end frame |
| 9 | Error Recovery | n/a | No error states |
| 10 | Help and Documentation | n/a | Landing-page section |
| Total | | 18/28 (64%) | Acceptable |

## Design Specificity Verdict

LLM assessment: half authored. The skin is the studio's; the skeleton (pinned sideways strip, tilted cards, pill filters, Instagram exit) is the stock agency-portfolio gallery. The one tattoo-native idea, the title "Healed & fresh", never reaches the cards: data is only {label, style}.

Deterministic scan: 1 finding in the file, bounce-easing at Portfolio.astro:171 (hover overshoot), a taste call. In-page detector: 21-23 findings page-wide, two touching this section (numbered eyebrow; hatched placeholder fill), both page-wide systems.

Visual overlays: none user-visible (headless browser).

## Overall Impression

The entry frame is a real moment. Then the section spends the pin protecting the headline at the expense of the work. Biggest opportunity: get the title out of the cards' path.

## What's Working

- The phone / reduced-motion wall is real design and shows the work bigger (300x450) than the reel (252x378).
- Restrained pin: about one viewport (1004px at 1440x900), reverses cleanly.
- Controls: real buttons with aria-pressed, 44px tall, visible focus ring, captions 5.7-6.9:1 on placeholders.

## Priority Issues

### [P1] Keyboard focus breaks the section
What: tabbing to "More on Instagram" scrolls the overflow-hidden section sideways ~1000px, pushing heading and filters off screen; a residual 58px shift persists until reload.
Fix: overflow: clip on #portfolio.is-reel; on focus of .works-more scroll the page to the end of the pin.
Command: /impeccable harden

### [P1] The headline wins and the work loses
What: five of nine cards spend the left third of their on-screen life at 20% opacity under the title; card 0 is fully lit for the first 7% of travel; at 1024x600 the end frame has four ghosted cards and two lit.
Fix: shrink the title to a compact top rail once pinned, or give it its own column and start the strip at its right edge; add a min-height gate so short viewports fall back to the grid.
Command: /impeccable layout

### [P1] No way to look at a piece
What: cards are 252px wide on desktop, 167px on phones, non-interactive; hover lift promises a pick-up; Instagram href is the bare https://instagram.com.
Fix: make each card a button opening a large view with caption and a "Book something like this" link to #contact; otherwise remove the hover and enlarge the cards.
Command: /impeccable shape

### [P2] Captions will fail on real photos
What: scrim is ~30% opaque behind the label; on a mid skin tone label 2.4:1, style tag 3.2:1; on a bright photo both ~1.3:1.
Fix: taller, steeper scrim (~80% solid behind both lines), or move the caption below the photo as Flash does.
Command: /impeccable polish

### [P2] Filters are rough and disconnected
What: mid-travel click makes cards swing right then settle (Flip state captured before the rewind); 3-card result still pins; Styles "See irezumi work" links land unfiltered; no screen-reader announcement.
Fix: rewind first then animate (or cross-fade); skip the pin when the strip fits; let Styles links preset the pill; add a hidden role=status line.
Command: /impeccable harden

## Persona Red Flags

Jordan: cards tilt then ignore the click; filter click teleports the strip; "Healed & fresh" raises a question no card answers; section ends off-site with no route to booking.
Casey: 167px photos, no tap-to-zoom; filters only at the top of an 1890px grid; "Neo-trad" orphans onto a second row; only exit bounces into Instagram.
Sam: focus-scroll breakage; no announcement on filter; dimmed-card captions ~1.2-2.4:1; alt defaults to empty.

## Minor Observations

- At 820px the Instagram link ends flush against the right edge; eyebrow wraps to two lines.
- Instagram pill has no fill; the lily's stamens run through its label in the end frame.
- Unpressed pill borders are 1.6:1.
- Forced 2:3 crop will butcher landscape pieces.
- Pin length grows with card count: thirty works is ~3.5 viewports with no progress cue.
- On phones the ninth card sits alone; four captions wrap to two lines.

## Questions to Consider

- If the cards ran full width and the title shrank once pinned, would anyone miss the 86px headline?
- What if "Healed & fresh" were the mechanism (fresh then healed on hover/tap) and style the secondary cut?
- What does the reel give someone choosing a tattooist that the wall does not?
