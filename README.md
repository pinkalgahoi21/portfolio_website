# Pinkal Gahoi’s portfolio

A single-page portfolio for SDE-1 recruiting. Each project opens inline to show the supplied engineering details and an architecture diagram. The site exports plain static files and includes no analytics or contact backend.

## Run locally

Use Node.js 22 LTS and npm. From this directory run:

```sh
npm install
npm run dev
```

Open http://localhost:3000. Run `npm run lint` and `npm run build` before deployment. The build type-checks the app and generates `out/`. To inspect that directory locally, run `npx serve out`.

## Edit the portfolio

- `src/data/portfolio.ts` holds the profile, navigation, links, skills, education, certification, and projects. Update the three profile URLs in `links` with personal profile URLs. Fill in each project's optional `github` and `demo` fields to show its links. Omit the optional `architecture` property to hide its diagram.
- Replace `public/Pinkal_Gahoi_Resume.pdf` with the real PDF, keeping its filename or updating `links.resume`. Public assets use root-relative URLs without the public directory in their URL.
- `src/app/` contains the page, theme tokens, metadata, robots and sitemap. `src/components/` holds interaction and artwork. The favicon and social preview live in `public/`. Refresh the preview artwork if the name or role changes.
- Set `NEXT_PUBLIC_SITE_URL` to the deployment origin (for example, `https://yourname.dev`) at build time. Set `NEXT_PUBLIC_BASE_PATH` only for a subdirectory deployment. Rebuild after changing either.

## Deploy to Vercel (recommended)

1. Push these source files and the lockfile to a Git repository.
2. Import the repository as a new Vercel project. Choose Next.js and the directory containing package.json.
3. Set the build command to `npm run build` and output directory to `out`.
4. Add the production origin as `NEXT_PUBLIC_SITE_URL`, leave the base path empty, and deploy. If using the assigned Vercel domain, update the origin to that domain and redeploy.
5. Open the deployed page, download the resume, and check the URLs in sitemap.xml.

## Deploy to GitHub Pages

1. Push the repository to GitHub. In Settings → Pages select GitHub Actions.
2. Add the workflow below as `.github/workflows/pages.yml`. Adjust the branch name and repository path to match the repository.
3. For a project site, use the repository name with one leading slash for the base path, and the account's Pages origin without the repository name for the site URL. For a root user site or root custom domain leave the base path empty.
4. Push the workflow, wait for the deployment job, then open the Pages URL. The workflow uploads the contents of the static export.

```yaml
name: Deploy portfolio
on:
  push:
    branches: [main]
  workflow_dispatch:
permissions:
  contents: read
  pages: write
  id-token: write
concurrency:
  group: pages
  cancel-in-progress: false
jobs:
  deploy:
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.publish.outputs.page_url }}
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - uses: actions/configure-pages@v5
      - run: npm ci
      - run: npm run build
        env:
          NEXT_PUBLIC_SITE_URL: https://YOUR_ACCOUNT.github.io
          NEXT_PUBLIC_BASE_PATH: /YOUR_REPOSITORY
      - uses: actions/upload-pages-artifact@v3
        with:
          path: out
      - id: publish
        uses: actions/deploy-pages@v4
```

## Assumptions & things to personalise

- The resume PDF and three personal profile destinations come from the supplied final resume. Set the origin again if you move hosts. Project repository and demo links are optional.
- Visitors see their saved theme, then their system color preference. Dark is the stylesheet default. Geist is self-hosted with next/font.
- Email opens the visitor’s mail application. Clipboard copying requires HTTPS or localhost. The address remains visible for manual copying.
- The supplied project results are reproduced as provided. The Contact section includes a tap-to-call link using the phone number in the portfolio data.

