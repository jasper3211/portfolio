# Ryan Jasper Macapobre — Portfolio

Personal portfolio of a Software QA Engineer and AI-Driven Product Engineer.

**Live:** <https://portfolio-ryanjasper.vercel.app>

## Stack

Plain HTML, CSS and JavaScript — no framework, no build step, no runtime dependencies.

| File | Purpose |
| --- | --- |
| `index.html` | All page content |
| `styles.css` | Design tokens, base, navigation, hero |
| `sections.css` | Strengths band, projects, about |
| `profile-sections.css` | Experience, awards, skills, testimonials, contact |
| `hero-motion.css` / `hero-motion.js` | Hero objects, mouse parallax, CI status card |
| `intro.css` / `intro.js` | First-visit intro (once per session, skippable) |
| `design-refinements.css` | Section openings, QA motifs, CI card, lighter testimonial band |
| `main.js` | Navigation, scroll reveals, timeline, metrics, certificate viewer |
| `ecosystem.js` | Skills: where each tool was used |
| `qa-sample/` | Sample QA report (SauceDemo) |

## Accessibility & motion

- `prefers-reduced-motion` skips the intro and all ambient motion.
- The intro can be skipped with the button or `Esc`, and never traps focus.
- All content is visible with JavaScript disabled.

## Deploy

Vercel deploys automatically on every push to `main` (static site, no build step).
