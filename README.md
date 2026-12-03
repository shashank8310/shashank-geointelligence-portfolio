# Shashank Geointelligence Portfolio

A responsive GIS and remote-sensing portfolio built with React, TypeScript, Vite, Tailwind CSS, and Framer Motion.

## Development

```sh
npm install
npm run dev
```

## Validation

```sh
npm run lint
npm run build
```

## Cloudflare Pages

The project is a Vite single-page application. Connect the GitHub repository
containing this project to Cloudflare Pages and use these build settings:

| Setting | Value |
| --- | --- |
| Framework preset | Vite |
| Root directory | `/` |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node.js | `22.12.0` or newer in the Node 22 line |

The root `.nvmrc` pins Node 22.12.0, which meets Vite 8's `^20.19.0 || >=22.12.0`
engine requirement. In Cloudflare Pages, set the `NODE_VERSION` build environment
variable to `22.12.0` if the build image does not honor `.nvmrc`.

### Environment variables

The canonical production origin is
`https://shashank-geointelligence-portfolio.pages.dev`. It is configured in
`.env.production` for production builds and `.env.example` for local setup.
The SEO generator reads Vite's production environment files and uses this
origin to generate canonical URLs, Open Graph/Twitter URLs, `robots.txt`, and
`sitemap.xml`.

Set the same value in Cloudflare Pages under **Settings → Environment
variables** for both production and preview builds:

| Variable | Required | Purpose |
| --- | --- | --- |
| `VITE_SITE_URL` | Yes for production SEO | `https://shashank-geointelligence-portfolio.pages.dev` (HTTPS origin only; no path or trailing slash). |
| `VITE_RESUME_PDF_PATH` | No | Optional path override for the bundled resume PDF. Defaults to `/resume/Shashank_Hattalageri_Resume.pdf`, served from `public/resume/Shashank_Hattalageri_Resume.pdf`. |

The build validates `VITE_SITE_URL` and emits the sitemap and canonical metadata
for this production origin. Copy `.env.example` to `.env.local` for local work;
the `.env.local` file is ignored by Git.

### GitHub connection and build

1. In Cloudflare, open **Workers & Pages → Create → Pages → Connect to Git**.
2. Authorize GitHub and select the repository containing this portfolio.
3. Choose the production branch used by that repository.
4. Select the Vite preset and confirm `/`, `npm run build`, and `dist` as the
   root, build command, and output directory.
5. Add `NODE_VERSION=22.12.0` and set
   `VITE_SITE_URL=https://shashank-geointelligence-portfolio.pages.dev` for
   production and preview builds.
6. Save and allow Cloudflare to build the selected branch. This repository's
   build produces the app, SPA fallback, security headers, canonical metadata,
   `robots.txt`, and sitemap.

The `public/_redirects` rule rewrites unknown paths to `index.html` with a 200
status so React Router can resolve routes on direct navigation and refresh.
`public/_headers` sets security headers and a CSP allowing only the existing
GitHub API, OpenStreetMap tiles, NASA GIBS imagery, and raw GitHub demo media
needed by the app. Cesium's current runtime also requires `'unsafe-eval'`;
this is explicitly allowed in `script-src` so the 3D Earth continues to work.
That directive reduces CSP's protection against script injection and should be
removed only if Cesium is replaced or upgraded to a build that works without
runtime evaluation. The policy also permits blob workers and WebAssembly.
Leaflet and Cesium remain lazily loaded as before.

### Future custom domain

If you add a custom domain later, add it from the Pages project's **Custom
domains** panel and follow Cloudflare's DNS and certificate instructions. Then
update `VITE_SITE_URL` in `.env.production`, `.env.example`, and Cloudflare's
environment settings to the chosen canonical HTTPS origin, and rebuild.

Deployment itself is a separate step and has not been performed.

## Routes

- `/` — portfolio homepage
- `/projects` — relevant GitHub projects
- `/projects/:slug` — verified project case studies

The project list uses GitHub's public API without an API key. Case-study pages are curated from the corresponding public repository READMEs and source files; unverified results are not presented as facts.

## Resume PDF

The verified resume PDF is available at
`public/resume/Shashank_Hattalageri_Resume.pdf` and is served at
`/resume/Shashank_Hattalageri_Resume.pdf`. The homepage's existing Resume section
embeds a PDF preview and provides actions to open the PDF in a new tab or
download it. It is generated from
`public/resume/Shashank_Hattalageri_Resume_ATS 12(1).docx`, which is retained as
the source document. `VITE_RESUME_PDF_PATH` is optional and can override the
default site path if the PDF is moved.

## Certificates

The Certifications section includes previews and view/download actions for
these bundled certificate files:

- GraphGeo Certificate of Internship — `public/certificates/graphgeo-internship-certificate.pdf`
- Esri — Getting Started with Spatial Analysis — `public/certificates/esri-spatial-analysis-certificate.pdf`
- Earth Sessions — Python for Earth Data — `public/certificates/Attendance_Certificate_Corrected_Name.pdf`
- National Space Day 2024 — Poster Presentation Competition — `public/certificates/national_space_day_certificate_transparent.png`

The certificate PDFs are previewed in the section and served from
`/certificates/` using their matching filenames. The National Space Day PNG
retains its transparency and opens at its original resolution.

## Languages

The interface supports English (default), Kannada, and Hindi. The selected language is saved in browser storage and remains active while navigating between routes.
