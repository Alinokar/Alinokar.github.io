# Ali Nokar: academic and technical portfolio

A static site built with **Astro** and deployed to **GitHub Pages** with GitHub Actions. Content comes from `Ali_Nokar_CV.pdf`; nothing was added that is not in the CV. Anything still missing is marked `PLACEHOLDER`.

## Run locally

Requires Node.js 22.23.4 or newer.

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # production build into dist/
npm run preview    # serve dist/
npm run check      # type check
npm run linkcheck  # check internal links and anchors in dist/ (run after build)
```

## Publish on GitHub

1. Create a **public** repository named exactly `YOUR-USERNAME.github.io`.
2. Push this folder to its `main` branch.
3. In the repository, open **Settings > Pages** and set **Source** to **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` builds and publishes on every push. The site appears at `https://YOUR-USERNAME.github.io/`.
5. Custom domain: add it under Settings > Pages, create the DNS record at your registrar, and add a repository variable `SITE_URL` with `https://your-domain`. This keeps canonical URLs, the sitemap and RSS correct.

Update the site by editing files and pushing to `main`.

## Where to edit things

| What | File |
|---|---|
| Name, email, links, optional services, navigation | `src/data/site.ts` |
| Summary, education, experience, skills, awards, certificates | `src/data/cv.ts` |
| Publications (BibTeX is generated from these) | `src/data/publications.ts` |
| Projects and their pages | `src/content/projects/*.mdx` |
| Notes (Markdown or MDX, with math and code) | `src/content/notes/*.mdx` |
| Colors and palettes | `src/styles/global.css` (top of file) |
| Portrait | add `src/assets/profile.jpg` (or .png/.webp); it appears in the hero |
| CV PDF | add `public/cv/Ali_Nokar_CV.pdf`; the download buttons appear automatically |

## Placeholders to fill in

- GitHub, Google Scholar and ORCID links (`links` in `site.ts`). Empty links are hidden.
- CV PDF and portrait (see above).
- Project results, methodology details and downloads: marked with a dashed "Placeholder" box on each project page. Set `github:` in a project's front matter to show a repository link.
- Replace the sample note `robust-optimization-in-one-page.mdx` with your own writing.
- Open Graph image: `public/og-default.png` is generated; replace it with a 1200x630 image if you like.
- Phone number: intentionally not published. Add it yourself if you want it public.

## Optional external services

The site is fully functional without any of these. Each is off until you fill in its value in `site.ts`.

| Feature | Why a service is needed | Provider | Setup | Privacy note |
|---|---|---|---|---|
| Contact form | Static hosting cannot receive form posts | Formspree | Create a form, copy its ID into `services.formspree` | Messages pass through Formspree. A honeypot field is included. |
| Analytics | No server logs on Pages | GoatCounter | Create a site, put its code in `services.goatcounter` | No cookies, no personal data. |
| Comments on notes | No database on Pages | Giscus (GitHub Discussions) | Enable Discussions, install the Giscus app, copy the four values from giscus.app into `services.giscus` | Visitors sign in with GitHub. |

No API keys are used or stored in the repository.

## Architecture

- **Astro 7**, static output, a single framework with no React/Next.js layer. Interactivity is plain TypeScript in small scripts.
- **Content collections** for notes and projects (MDX), **typed data files** for CV content and publications.
- **Math and code:** KaTeX (build-time rendering) and Shiki syntax highlighting with light and dark themes.
- **Search:** a build-time `search.json` queried by the Ctrl+K command palette. No search service.
- **Styling:** one CSS file with custom properties. Light, dark and system mode, seven accent palettes, remembered in `localStorage`. Fonts are self-hosted (Newsreader, IBM Plex Sans, IBM Plex Mono), so no third-party font requests.
- **SEO:** Open Graph and Twitter tags, canonical URLs, JSON-LD for the person, sitemap (`@astrojs/sitemap`), `robots.txt`, RSS at `/rss.xml`.
- **Links:** `scripts/check-links.mjs` verifies internal links and anchors on every deploy. `external-links.yml` checks outbound links weekly.

## Known limits

- **PWA:** a web manifest is included, but there is no service worker, so there is no offline mode. This was a deliberate trade-off to keep the site simple.
- **Google Scholar and ORCID:** links only. Scholar has no public API, and ORCID data is not fetched live.
- **Last updated** is the build date, not the date of the last content edit.
- **Interactive demo:** the playground uses hand-written SVG rather than Plotly or D3 to keep the page light.
- **Workflows:** `deploy.yml` and the link checker script were verified by a local build. The GitHub Actions files themselves, including `external-links.yml`, have not been run yet.
