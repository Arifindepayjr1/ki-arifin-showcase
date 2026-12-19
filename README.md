# Ki Arifin's portfolio

My portfolio, designed as a 1997 anime film. Built with React, TypeScript, Tailwind CSS, Framer Motion and Vite, and hosted on Cloudflare Pages.

**[Visit the site](https://www.arifin.live)**

```bash
npm install
npm run dev
```

Facts, dates and links are in `src/data/profile.ts`, and the scene text is in `src/pages/Index.tsx`. The painted scenes in `src/assets/art` are original. Tool logos come from [Simple Icons](https://simpleicons.org). The CV page at `/cv` uses the same text: after changing it, open `/cv`, print it to PDF and save it as `public/Ki-Arifin-CV.pdf`.

## Merl 1 Jivit

The movie app at `/merl/` is a Flutter web build kept in `public/merl`. Its requests go through `functions/api/tmdb`, which needs a Cloudflare Pages secret called `TMDB_TOKEN` (a TMDB read access token).
