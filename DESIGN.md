# DESIGN.md: Hadal (hadal.run)

Read this before every design. Use only what is written here.
Sources: `given` = client's brand / explicit instruction, `seen` = moodboard, `proposed` = to be approved.

## Direction

**In one sentence:** A pufferfish livery for a terminal tool: one bright toxic-yellow field of black ink and the install command, then a quiet off-white manual page with a single black terminal transcript.
**Made for:** Developers deciding in ten seconds whether to install a Rust coding agent from a one-line command.
**They should:** Copy the install command or read the source; then scan what is inside and the command sheet.
**Mode:** Persuade (product landing page), with reference-sheet precision after the fold.
**Moodboard:** None supplied. Direction derived from the product: the pufferfish mascot and fixed identity blue in `public/logo.svg`, the black terminal session, and the real feature/command text in `src/app/page.tsx`. One pass built from the client instruction "remake the whole thing / main page is about our TUI/CLI tool Hadal".

## Colours

| Name | Value | Used for | Source |
|---|---|---|---|
| Background | `#f0f1ed` | Page paper, sections, header | proposed |
| Hero signal | `#f5c518` | Full-bleed hero field only; black text on it | proposed |
| Terminal field | `#0f1211` | Terminal transcript block, install box, footer | proposed |
| Text | `#0e1110` | Ink on paper and yellow | proposed |
| Muted text | `#58615c` | Secondary body copy | proposed |
| Faint text | `#6d7570` | Tertiary captions only | proposed |
| Rule | `#c7ccc5` | Hairline section and row rules; never text | proposed |
| Accent (text) | `#7a5c00` | Hover text links / focus details on paper | proposed |
| On dark text | `#eef0e9` | Terminal and footer primary text | proposed |
| On dark muted | `#9aa39c` | Terminal dim lines, footer secondary | proposed |
| Status (copy) | `#f5c518` text on `#0f1211` | Copy confirmation, selected install tab | proposed |

## Type

| Style | Font and weight | Size | Line height | Letter spacing | Source |
|---|---|---|---|---|---|
| Hero title | Geist Sans, 800 | clamp(44px, 6.6vw, 88px) | 0.92 | -0.045em | proposed |
| Section title | Geist Sans, 750 | clamp(34px, 4.4vw, 56px) | 0.98 | -0.035em | proposed |
| Feature title | Geist Sans, 620 | 19px | 1.25 | -0.015em | proposed |
| Lead | Geist Sans, 430 | 18px | 1.55 | 0 | proposed |
| Body | Geist Sans, 430 | 15.5px | 1.6 | 0 | proposed |
| Label / meta | Geist Sans, 540 | 13px | 1.4 | 0 | proposed |
| Code / data / terminal | Geist Mono, 400/500 | 13.5px (code 12.5px) | 1.65 | 0 | proposed |

Why Geist: an engineering sans + its own mono superfamily already in the project (`geist` dependency); it replaces the small Fraunces/Newsreader literary voice that made the product page read like a lab note instead of a terminal tool. Old type files stay for inner research pages; the homepage and header/footer use Geist. Sentence case, no tracked caps.

## Space and shape

- Spacing steps: 8, 16, 24, 32, 48, 64, 80, 96 px.
- Grid: container cap 1240px centred; gutters 20px phone / 40px desktop. Feature lists 2 columns desktop, 1 below 800px; counts block 2 columns; command sheet 2 columns.
- Corners: 0 on hero, terminal, sections, rows; 6px on copy/install buttons only.
- Lines and shadows: 1px and 2px rules; no shadows; depth from field reversal (yellow hero, black terminal/footer) and air.

## Motion

- Tokens: `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`; 160ms colour/transform feedback.
- One authored moment: none on load beyond a short opacity/translate settle of the three title lines on first paint (total under 400ms, staggered 60ms). Reduced motion shows them immediately. No scroll-triggered reveals.

## Images

- Type: the terminal transcript block is the main image; it is built from HTML text (illustrative session, labelled as such) so it stays sharp and copyable.
- Existing brand asset `public/logo.svg` is a white wordmark for dark fields; not used above the fold, wordmark is typographic "Hadal".
- No photography, 3D or generated imagery.

## Components

- `src/app/page.tsx` — rebuilt homepage: hero/install, terminal preview, five capabilities, providers/models, four-step get started, command sheet, platforms/one binary, from the lab.
- `src/components/install-box.tsx` — black command box with Linux/macOS and Windows tabs, copy button, private script links.
- `src/components/navigation.tsx`, `src/app/layout.tsx` — sentence-case header/footer on the new tokens with Geist.
- `src/app/home.css` — homepage-scoped tokens and components; `src/app/globals.css` keeps inner-page styles but shares the refreshed tokens.

## Never

- Bone-paper serif literary letter sheet; tiny 1.5rem hero; Fraunces/Newsreader as the product voice.
- Dark neon terminal costume, gradients, glows, glass, pill buttons, card grids, uppercase tracked labels, section numbers (`§ 01`), emojis as icons, glued arrows or middle-dot meta strings.
- Hard offset decorative shadows, fake OS/browser window chrome, invented metrics/testimonials/logos.
- Scroll-reveal fade on every section.

## Missing from the client

- No real TUI screenshot image was supplied; the terminal transcript is an illustrative HTML rendering with example values, labelled as such.
- No release date or changelog copy for the homepage hero; version label stays `v0.3.1` from the existing page.

## Corrections

- 2026-12-28 — Earlier same-day deploy briefly served an archive research-lab homepage on hadal.run; rolled back and corrected the target to the Hadal terminal-agent homepage. The research-lab remake is preserved on local branch `research-sheet-wip`, not deployed.
