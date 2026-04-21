# Transformers Car Audio — Website

Static single-page website for **Transformers Car Audio**, located at
**19144 W Little York Rd, Suite F, Katy, TX 77449**.

## Files

- `index.html` — markup for the full single-page site
- `styles.css` — theme, layout, and responsive styles
- `script.js` — mobile nav toggle, footer year, contact form stub

## Running locally

No build step required. Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## What to customize before going live

1. **Phone number** — `index.html` has placeholder `tel:` links. Fill in the shop's number.
2. **Hours** — confirm the hours shown in the Contact section are correct.
3. **Photos** — replace the gradient placeholders in the gallery with real shop photos. Swap the `.gallery-placeholder` divs for `<img>` tags.
4. **Contact form** — `handleQuoteSubmit` currently shows a success message only. Wire it to an email service (Formspree, Netlify Forms, EmailJS, etc.) or a custom backend.
5. **Social links / reviews** — add Google, Facebook, Instagram links in the footer if desired.
6. **Favicon** — add a `favicon.ico` or `favicon.svg` and link it from `<head>`.
7. **Analytics** — drop in Google Analytics / Plausible if you want tracking.

## Tech notes

- Pure HTML/CSS/JS — no framework, no build step.
- Google Fonts: Orbitron (headings) + Inter (body).
- Embedded Google Maps iframe points at the shop's address.
- Fully responsive down to mobile; respects `prefers-reduced-motion`.
