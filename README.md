# Maulidan — Personal Portfolio

Personal portfolio website showcasing projects, academic research, professional experience, and certifications in **data analytics**, **relational database management**, and **machine learning**.

## Tech Stack

- **Framework:** React 19 + Vite 8
- **Icons:** Lucide React
- **Styling:** Modular CSS with light/dark theme tokens (`Manrope` & `DM Sans`)
- **Linting:** Oxlint

## Features

- Dark and light themes with `localStorage` persistence and browser `theme-color` sync
- Sticky navigation with scroll-spy active section tracking and accessible mobile menu
- Interactive project case-study modal with keyboard focus trapping
- Searchable and filterable certification library with 29 embedded PDF credentials and Coursera verification links
- Direct email copy with clipboard fallback and social links

## Project Structure

```text
public/
  favicon.svg           # Custom M. brand monogram
  certificates/         # PDF certificates (Coursera & AMIKOM)
src/
  components/           # Shared UI components (Footer)
  data/                 # Structured data (profile, projects, experience, certifications)
  hooks/                # Reusable hooks (useModalAccessibility)
  sections/             # Page sections with colocated stylesheets
```

## Scripts

```bash
npm run dev      # Start local development server
npm run build    # Create production build in dist/
npm run preview  # Preview production build locally
npm run lint     # Run oxlint checks
```
