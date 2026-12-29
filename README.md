# Andrii Tkachuk — Online CV

**Live:** https://andreatkachuk.github.io/AT/

A terminal-styled résumé website for a Full-Stack Developer, available in **Italian, English and Ukrainian**, with a one-click PDF export in the selected language.

## Features

- **Three languages** with their own shareable addresses: `/it` (default), `/en`, `/uk`
- **PDF download** in the active language, with clickable contact, project and certificate links
- **Interactive design:** a particle network that reacts to the cursor, a typewriter headline, tilting cards and scroll reveal
- **Responsive** layout for desktop and mobile, with reduced-motion support for the page animations
- **Static export:** pages and PDFs are generated at build time, with no server, database or API
- **Automatic deployment** to GitHub Pages on every push to `main`

## Tech stack

[Next.js 16](https://nextjs.org) (App Router, static export) · React 19 · TypeScript · Tailwind CSS 4 · [@react-pdf/renderer](https://react-pdf.org)

## Getting started

Requires Node.js 20.9 or newer (the deployment uses 24).

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Static export into `out/` |
| `npm run lint` | Lint the code |

## Project structure

```
app/[lang]/page.tsx        The CV page
app/[lang]/cv.pdf/         PDF for each language
app/(root)/                Sends "/" to the Italian page
.github/workflows/         Deployment to GitHub Pages
components/                Visual effects and language switcher
lib/i18n/                  All CV content
lib/pdf/CvDocument.tsx     PDF layout
```

## Editing the content

| File | Contains |
| --- | --- |
| `lib/i18n/shared.ts` | Contacts, links, skills and technologies (same in every language) |
| `lib/i18n/it.ts` | Italian texts |
| `lib/i18n/en.ts` | English texts, and the type the other languages must match |
| `lib/i18n/uk.ts` | Ukrainian texts |

The website and the PDF read the same files, so a change shows up in both.

## Deployment

A push to `main` runs [`deploy.yml`](.github/workflows/deploy.yml): it lints, builds and publishes `out/` to GitHub Pages.

One-time setup: in the repository open **Settings → Pages** and set **Source** to **GitHub Actions**.

### Custom domain

1. Buy the domain and add the DNS records from the [GitHub Pages documentation](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site).
2. Enter it under **Settings → Pages → Custom domain** and enable **Enforce HTTPS**.
3. Run the workflow again. The `/AT` prefix is dropped automatically, with no code changes.

## Contact

- [LinkedIn](https://www.linkedin.com/in/andrii-tkachuk-fs/)
- [GitHub](https://github.com/AndreaTkachuk/)
