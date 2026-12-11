# Shukhrat Malikov — Portfolio

Personal portfolio of **Shukhrat Malikov**, frontend developer (React · Next.js · React Native · TypeScript), Tashkent, Uzbekistan.

**Live:** https://malikovsh.vercel.app

## Stack

- **React 19** + **TypeScript** on **Vite 8**
- **Tailwind CSS 4** (`@tailwindcss/vite`), CSS-variable theming with light/dark modes
- **Motion** for scroll reveals and page-load choreography
- **i18next** — English and Uzbek, bundled so translations never flash
- **lucide-react** icons
- Self-hosted variable fonts (Fontsource): Bricolage Grotesque, Onest, JetBrains Mono — no third-party request before first paint

## Structure

```
src/
  components/   Header, Hero, Experience, Projects, Skills, Education, Contact, Footer
  data/         profile, experience, projects, skills — content as typed data
  hooks/        useTheme, useCopy, useInView
  lib/          cn, date helpers
  locales/      en.json, uz.json
public/
  projects/     live screenshots of each platform (WebP)
resume/         source of the resume PDF: resume.html, fonts, photo, build script
```

Content lives in `src/data/*` and the copy in `src/locales/*`, so adding a project or a job means editing data, not components.

## Development

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # typecheck + production build to dist/
npm run preview   # serve the production build
```

## Resume

`public/Shukhrat_Malikov_Resume.pdf` is generated from `resume/resume.html`. Edit the HTML, then rebuild the PDF with headless Chromium (needs Playwright):

```bash
node resume/build.cjs
```

## Deployment

Deployed on Vercel from `main`; every push produces a new deployment.
