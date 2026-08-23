# Tasha Rodriguez — Developer Portfolio

An interactive, fully responsive portfolio for a computer science student training as a full stack developer. Built with **React 19, TypeScript, Vite and Tailwind CSS**, with a live GitHub feed, dark/light theming, a command palette and a working contact form.

![Tech](https://img.shields.io/badge/React-19-61dafb) ![Tech](https://img.shields.io/badge/TypeScript-strict-3178c6) ![Tech](https://img.shields.io/badge/Tailwind_CSS-3-38bdf8) ![Tech](https://img.shields.io/badge/Vite-8-646cff)

---

## Features

| Area              | What it does                                                                                     |
| ----------------- | ------------------------------------------------------------------------------------------------ |
| Hero              | Typewriter role cycling, animated stat counters, live "config file" code card                     |
| About             | Bio, quick facts, and a "learning right now" list                                                 |
| Skills            | Tabbed categories (Frontend / Backend / Tools & CS) with animated proficiency bars and a marquee  |
| Projects          | Category filters + live text search across titles and stacks, plus a full case-study modal        |
| Live GitHub       | Fetches your profile stats and six most recently pushed repos from the GitHub REST API            |
| Journey           | Work, school and milestone timeline with certifications sidebar                                    |
| Contact           | Validated form that composes an email, one-click email copy, and social links                     |
| Global            | Dark/light theme toggle, scroll progress bar, scroll-spy nav, ⌘K/Ctrl+K command palette, back-to-top |
| Accessibility     | Semantic landmarks, skip link, focus rings, ARIA labels, `prefers-reduced-motion` support          |

Every section is keyboard navigable, and every async state (loading, empty, error) has a designed view.

---

## Quick start

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production bundle in dist/
npm run preview  # preview the production build
```

Requires Node.js 18+.

---

## Make it yours

Almost everything lives in one file: **`src/data/portfolio.ts`**.

1. `profile` — name, school, email, GitHub URL and username, stats, bio paragraphs.
2. `skillGroups` — categories and honest proficiency levels.
3. `projects` — one object per project: problem, build, outcome, highlights, stack, repo/demo links, card gradient.
4. `timeline`, `certifications`, `learningNow` — experience, school, credentials.
5. `navLinks` — section order in the navigation.

Change `profile.githubUser` and the Live GitHub section instantly pulls that account's repositories.

**Colors:** edit the HSL custom properties in `src/index.css` (`:root` for light, `.dark` for dark).
**Fonts:** Clash Display (display) + Satoshi (body) + JetBrains Mono, loaded in `index.html`.

---

## Project structure

```
src/
├── data/portfolio.ts      # all editable content
├── hooks/index.ts         # theme, scroll reveal, scroll spy, count-up, typewriter, GitHub fetch
├── components/
│   ├── Nav.tsx  Hero.tsx  About.tsx  Skills.tsx
│   ├── Projects.tsx  ProjectModal.tsx  GithubPanel.tsx
│   ├── Journey.tsx  Contact.tsx  Footer.tsx
│   ├── CommandPalette.tsx  BackToTop.tsx  Background.tsx
│   ├── Section.tsx  Logo.tsx  BrandIcons.tsx
│   └── ...
├── index.css              # Tailwind layers + design tokens
└── App.tsx
```

---

## Deploy

Static output — any host works.

- **Vercel / Netlify:** import the repo, build command `npm run build`, output directory `dist`.
- **GitHub Pages:** set `base: '/<repo-name>/'` in `vite.config.ts`, then publish `dist`.

---

## Notes

- The contact form opens the visitor's mail client with the message prefilled; nothing is stored or sent to a third party. Swap in Formspree, Resend or your own API in `src/components/Contact.tsx` if you want server-side delivery.
- The unauthenticated GitHub API allows 60 requests per hour per IP. The panel handles the rate-limit case with a retry and a link to the profile.
- Placeholder content (LinkedIn URL, resume link, demo links) is marked with `#` in `src/data/portfolio.ts` — replace as you go.

## License

MIT © Tasha Rodriguez
