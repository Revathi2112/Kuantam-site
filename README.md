# Kuantam Solutions — Redesigned Website

Bright, light design built only from the logo's colours: plum, violet, magenta and soft lavender/pink tints. No dark section backgrounds.
Stack is unchanged: **React 18 + Vite 5 + Tailwind CSS 3** (no new runtime dependencies). Node.js 18+.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build -> dist/
npm run preview    # serve the production build locally
```

## Project structure
| What | Where |
|---|---|
| **All website text (unchanged, verbatim)** | `src/content.js` |
| Subscribe-form mail endpoint | `src/config.js` (see `GOOGLE_MAIL_SETUP.md`) |
| Design tokens (colour, type, spacing, motion) | `src/styles/tokens.css` |
| Base, accessibility, reveal animation | `src/styles/base.css` |
| Per-section styles | `header.css`, `hero.css`, `points.css`, `steps.css`, `features.css`, `footer.css`, `widgets.css` |
| Components | `src/components/` (`Header`, `Hero`, `Sections` = Points/Steps/Features, `Footer`, `Logo`, `GemMark`, `icons`, `Toast`, `ScrollToTop`, `SectionHead`) |
| Scroll-reveal hook | `src/hooks/useReveal.js` |
| Self-hosted fonts (OFL licensed) | `public/fonts/` |

## Design system
- **Type:** Outfit (headings) + Plus Jakarta Sans (body), self-hosted variable WOFF2, preloaded.
- **Colour:** plum `#46304F`, violet `#7F3F98`, magenta `#C42B8F`; tints lavender `#F8F4FC` / `#EFE3F7`, blush `#FDEEF7`, white. Gradient = the gem's violet → magenta.
- **Motion:** CSS only. Scroll reveals, bar/line draw in the hero, hover and tab transitions. All disabled under `prefers-reduced-motion`; content is never hidden without JavaScript running.

## Notes
- Hero background: `public/hero-bg.webp` (desktop, 1920x1080) and `public/hero-bg-mobile.webp` (900x1200). Replace these two files with your own photo to change it; keep the same names. A light veil in `hero.css` keeps the text readable.
- Logo is served as `logo-480.webp` (PNG fallback). The original `KuantomSol-02.png` is kept because `docs/Code.gs` loads it in notification mails.
- "About Us" points to `#aboutus`, which has no target section — same as the original site. Add a section with `id="aboutus"` when that content exists.
- The subscribe form logic and Apps Script URL are unchanged.
