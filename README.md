# Rama Sivaji — React Portfolio

A frontend portfolio for a computer science graduate seeking an entry-level Python backend role. Built with React, Vite, CSS animations, and Lucide.

## Local development

Use Node.js 24. From the repository root, run:

```sh
npm ci
npm run dev
```

## Netlify

For Git-based deployments, use the repository root as the base directory. The included `netlify.toml` configures Node.js 24, runs `npm run build`, and publishes `dist`. Section links use URL fragments. The portfolio runs as static files with no backend or API credentials.

To preview the production build locally:

```sh
npm run build
npm run preview
```

For a manual Netlify deployment, upload the generated `dist` folder.

## GitHub Pages

Every push to `main` runs `.github/workflows/pages.yml`, which builds the site for the `/myprofile/` path and publishes it to https://ramsivaji.github.io/myprofile/. In the repository's Pages settings, **Source** must be set to **GitHub Actions**.
