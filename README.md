# Simple Static Website

A minimal, responsive static website template built with HTML, CSS, and vanilla JavaScript.

This project demonstrates a small studio-style site pattern you can reuse or extend for
personal portfolios, small agencies, or demos. It focuses on clear structure, accessibility,
and lightweight interactivity without any build tooling.

## Overview

- `index.html` — Homepage with an eye-catching hero, services section, and responsive layout.
- `about.html` — Company description and skills.
- `projects.html` — Project showcase with client-side filtering and keyboard support.
- `contact.html` — Contact form with client-side validation and success feedback.
- `styles.css` — Theme variables, responsive breakpoints, and utility components.
- `theme.js` — Handles dark/light mode persistence and mobile navigation toggle.
- `filters.js` — Implements the project filter buttons and accessible keyboard navigation.
- `validation.js` — Simple contact form validators and UI feedback.

## Key Features

- Light / dark theme persisted via `localStorage`.
- Mobile-first responsive layout with a hamburger navigation.
- Accessible controls: ARIA states on interactive elements, keyboard navigation for filters.
- Small, dependency-free JavaScript modules for common UI patterns.

## Usage

1. Clone or download the repository.
2. Open any of the `.html` files in a browser (no server required for static preview).

Example (serve locally with Python):

```bash
python -m http.server 8000
# then open http://localhost:8000 in your browser
```

## Responsive & Accessibility Notes

- The layout uses CSS grid and flexbox with breakpoints to stack content on smaller screens.
- The hamburger menu appears on narrow viewports and toggles the primary navigation.
- Filter buttons include `aria-pressed` and support arrow/enter keys for keyboard users.

## Contribution

If you'd like to contribute small fixes or improvements (copy edits, accessibility tweaks, layout
polish), open a pull request or submit an issue describing the change.

## License

This repository is provided as-is for learning and prototyping. Include a license of your choice
if you plan to publish or share widely.

---
Updated: README expanded with project description, usage, and contribution guidance.
