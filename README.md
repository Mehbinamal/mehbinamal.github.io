# Amal Mehabin P — Portfolio

A React and Vite portfolio built with plain CSS.

## Run locally

```sh
npm install
npm run dev
npm run build
```

## Update the portfolio

- **Portfolio content:** edit `src/data.js` to update the bio, education, experience, projects, skills, links and other copy. Project entries with an `href` link to the project; `repoHref` adds a separate source-code link.
- **Achievement:** add or edit entries in `portfolio.achievements.entries`. The current “2nd Place” card is a placeholder for event details.
- **Photo:** replace `public/amal.webp` with an optimized WebP portrait (under 200 KB) and `public/amal.jpg` with a JPEG fallback. Keep these filenames, or update the paths in `PhotoTile` in `src/components/Portfolio.tsx`.
- **Colors:** edit the light and dark CSS variables at the top of `src/index.css`. The lime accent is shared by both themes.

The theme follows the device preference until the visitor chooses a theme with the header toggle.
