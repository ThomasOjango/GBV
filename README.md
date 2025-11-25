# Vivasafe

Vivasafe is a survivor-centered web experience that helps women impacted by gender-based violence to:

- capture and store a case report locally before sharing it with trusted authorities
- discover trauma-informed counselors, shelters, legal aid, and empowerment programs
- learn essential GBV knowledge through an accessible education hub
- craft and save a personal safety plan with trusted contacts and safe locations
- leave the site quickly via a “Quick Exit” panic button

## Getting started

This project is a lightweight static site—no build tooling is required.

1. Download or clone the `GBV` folder.
2. Open `index.html` in any modern browser (Chrome, Edge, Firefox, Safari).

All data stays inside the browser via `localStorage` until the survivor chooses to copy or download the generated report.

## Tech stack

- Semantic, accessible HTML
- Modern CSS (utility tokens, responsive grid, sticky header)
- Vanilla JavaScript modules for interactivity, storage, and filtering

## Key files

- `index.html` – layout and content sections (reporting, support, education, safety plan)
- `styles.css` – theming, responsive layout, cards, typography
- `script.js` – report generation, resource filtering, accordions, safety plan persistence, quick-exit logic

## Safety considerations

- Reports and safety plans never leave the device automatically.
- Call/SMS/WhatsApp links surface official emergency contacts.
- The Quick Exit button instantly navigates away from the site.



