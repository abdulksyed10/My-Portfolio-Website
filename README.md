# abdulkalamsyed.com

Abdul Kalam Syed's portfolio: a race circuit that spells a name, projects as a soccer squad, skills as a cricket scorecard, a career as a hiking trail, and a thesis you can play.

React and Vite generate finished HTML at build time. React never runs in the browser. Plain JavaScript modules add the interaction, and the page still reads in full without them.

```bash
npm install
npm run dev       # development server, without the contact endpoint
npm run build     # writes the site to dist/
npm test          # also checks the built pages, so build first
npm run lint
```

- `src/data/portfolio.js`: projects, skills and trail stops
- `src/sections/`: the markup of each section
- `src/client/`: the behavior of each section. `track.js` holds the circuit's shape, and `answer.js` holds what the team radio knows
- `src/styles/`: one stylesheet per section
- `src/render.jsx`: the list of pages, their titles and descriptions
- `api/contact.js`: emails contact form messages through Resend. It needs `RESEND_API_KEY` and `TO_EMAIL` in the hosting settings
- `public/images/`: screenshots of the real products, using demo data

Font licenses are in `src/fonts/LICENSE.txt`.
