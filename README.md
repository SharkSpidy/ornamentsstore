# Auréline — Ornaments E-Commerce Site

An elegant, minimalist multi-page storefront for a jewelry brand (rings,
necklaces, earrings), built with React + TypeScript + Vite + Tailwind CSS v4.

## Setup

```bash
# 1. Scaffold (already done for you in this project — shown for reference)
npm create vite@latest ornament-store -- --template react-ts
cd ornament-store

# 2. Install dependencies
npm install
npm install react-router-dom
npm install -D tailwindcss @tailwindcss/vite

# 3. Run the dev server
npm run dev

# 4. Build for production
npm run build

# 5. Preview the production build locally
npm run preview
```

> This project uses **Tailwind CSS v4**, which is configured via the
> `@tailwindcss/vite` plugin in `vite.config.ts` and a single `@import
> "tailwindcss";` line in `src/index.css` — no `tailwind.config.js` or
> `postcss.config.js` needed.

## Zipping the project

```bash
node generate-zip.js
```

This uses the OS's native `zip` command to package everything except
`node_modules`, `dist`, and `.git` into `../ornament-store.zip`.

## Project structure

See the folder tree in the delivery notes / chat response.

## Design tokens

- Background: `#FAF7F2` (ivory) / `#F1EAE0` (deep ivory)
- Accent surfaces: `#E4D3C8` (blush)
- Text: `#2B2521` (charcoal) / `#58504A` (soft charcoal)
- Gold accents: `#B08D57` / `#C9A467` / `#8A6D3B` (deep gold)
- Display font: Cormorant Garamond (serif)
- Body font: Inter (sans-serif)
