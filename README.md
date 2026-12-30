# abdulkalamsyed.com

Abdul Kalam Syed's portfolio. React and Vite generate every page as finished HTML at build time, so the site works without JavaScript.

```bash
npm install
npm run dev       # development server
npm run build     # writes the site to dist/
npm test          # checks the built pages, so build first
npm run lint
```

- `src/data/site.js`: text and links
- `src/pages/`, `src/components/`: page markup
- `src/styles/site.css`: colors, type and layout
- `src/render.jsx`: the list of pages, their titles and descriptions
- `public/images/`: screenshots of the real products, using demo data

The typeface is Atkinson Hyperlegible Next, under the license in `src/fonts/LICENSE.txt`.
