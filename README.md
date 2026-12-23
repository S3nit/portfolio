# Senithu Sethmin • Portfolio

Astro static pages, TypeScript, Tailwind CSS, Markdown and MDX. No application server is needed after building. Fonts are served locally via Fontsource. All project illustrations are editable SVGs.

## Run locally

Use Node.js 24 and npm. Open a terminal in the extracted directory containing package.json.

```sh
npm ci
npm run dev
```

Visit the address printed in the terminal. Stop with Ctrl+C. Before committing, run the following commands.

```sh
npm run check
npm run build
npm run preview
```

The build writes dist/ and defaults to http://localhost:4321/ for local metadata. For a local production simulation set SITE_URL to the full intended URL including any repository path and trailing slash before building and previewing. In PowerShell use `$env:SITE_URL="https://example.github.io/Portfolio/"`. In Bash use `export SITE_URL=https://example.github.io/Portfolio/`. Unset the variable to restore automatic detection. Serve dist over HTTP. The separately supplied single-file preview is a snapshot and does not update when you edit source.

## Personalize before publishing

1. Open src/data/profile.ts. Check name, location, course, university, introduction, story, skills, interests and beyond-engineering copy. Edit the curiosity question/answer pairs. Add confirmed activities in chronological order as objects with year, title and description. Empty lists stay hidden.
2. Set email to a plain email address and set GitHub, LinkedIn and Instagram to full HTTPS URLs. Empty values stay hidden. When email is set, the footer and About page include a copy button.
3. Add a square portrait to public/images and a PDF to public/documents. Set portrait to "images/portrait.webp" and cv to "documents/Senithu-CV.pdf". Use paths without a leading slash. Empty values use initials and hide the download. Review all public files for private information.
4. Review the three example projects and four sample articles. Replace or remove them, or set draft to true. Only turn off sample after verifying the content, dates, project status and tools. The dates are for ordering examples. No achievements are implied.
5. Adjust the light and dark variables in src/styles/site.css. Replace public/ssw.svg and public/images/share.png if changing identity. The latter is the 1200 × 630 social preview. Navigation labels and discussion settings live in profile.ts.

## Add work and writing

Create a uniquely named lowercase file, for example src/content/blog/quiet-machines.md or src/content/projects/sensor-board.mdx. The filename becomes the URL slug. Copy an example or use this article starter.

```yaml
---
title: Quiet machines
summary: A short description for the archive and search engines.
date: 2026-12-20
category: Design
tags: [interaction, design]
featured: false
draft: true
sample: false
discussion: quiet-machines
---
```

Write Markdown below the closing line. Start sections with ##. Three or more second-level headings produce a contents list. Reading time uses 210 words per minute. Add fenced code blocks with language names, inline math between single dollar signs, display math between pairs of dollar signs, and Markdown footnotes. See following-a-line.md and small-models.md. Use MDX only for trusted content. For an image with a caption in MDX use the following pattern.

```mdx
import { link } from '../../utils'

<figure>
  <img loading="lazy" src={link('images/board.webp')} width="900" height="600" alt="Sensor board wiring" />
  <figcaption>Sensor positions before calibration.</figcaption>
</figure>
```

For projects use the same header plus the following fields inside it. Replace example values and remove missing optional links or media. Technologies use tags. Only cover and status are additionally required.

```yaml
cover: images/board.webp
status: In development
repo: https://github.com/OWNER/PROJECT
live: https://example.org/
gallery:
  - image: images/detail.webp
    caption: Sensor layout
video: videos/demo.mp4
```

Use optimized covers near a 720 × 468 ratio. Put media under public, including diagram SVGs. A draft excludes the entry from generated pages, archives and RSS, but files under public and the contents of a public repository remain accessible. Dates do not schedule publication. Set draft to false to publish on the next build. The newest three featured projects and latest three articles appear on Home. The most recent featured article leads the archive. Filters come from your content. Validation is in src/content.config.ts.

## Deploy when ready

1. Sign in to GitHub and create an empty repository. Use USERNAME.github.io for the root website or a name such as Portfolio for USERNAME.github.io/Portfolio/. Choose public for a free public Pages site. Skip GitHub’s generated README. Do this only when ready to make the source public.
2. In Settings → Actions → General, allow GitHub Actions and the official Astro action. In Settings → Pages choose GitHub Actions as the publishing source. If the controls are unavailable until the first push, set them immediately afterward and rerun the workflow.
3. From the extracted project root, replace the two uppercase placeholders below. Include the hidden .github directory. Keep package-lock.json committed.

```sh
git init -b main
git add .
git commit -m "Add portfolio"
git remote add origin https://github.com/USERNAME/REPOSITORY.git
git push -u origin main
```

4. In Actions open Deploy portfolio. The main-branch push starts dependency installation, Astro validation, the official Astro build and artifact upload, then GitHub Pages deployment. The deploy job runs only after a successful build. To retry, use Run workflow on main. Check the deployment URL and reload an article and project directly. Subsequent pushes to main redeploy automatically.
5. The workflow reads GITHUB_REPOSITORY automatically. Leave SITE_URL unset for normal GitHub Pages hosting. If overriding, set Settings → Secrets and variables → Actions → Variables → New repository variable named SITE_URL with the complete public URL. Keep the repository name’s exact case. Use the link helper for new local paths.

## Connect comments, reactions and ideas

1. Choose a public GitHub repository. Enable Discussions under Settings → General → Features. Create an Announcements-format category named Portfolio for Giscus and an open discussion category named Ideas with slug ideas.
2. Visit https://github.com/apps/giscus and install the GitHub App for that repository. Check the repository at https://giscus.app/. Choose a specific term mapping and the Portfolio category. Enable reactions.
3. Copy the public attributes data-repo, data-repo-id, data-category and data-category-id from the generated snippet into repo, repoId, category and categoryId in the giscus object in src/data/profile.ts. Do not paste the script or any credentials. Set articles to true to enable comments on posts too.
4. Keep discussion unique and permanent inside each collection. Projects use projects- plus the key, articles use blog- plus the key. The filename is the fallback. Keep the key when renaming or moving a page to retain its thread. If restricting origins in giscus.json, allow the final site origin.
5. Rebuild and test on the deployed domain. Scroll to Discussion, sign in through GitHub, react and post a test reply. Confirm that another project has a separate thread. Try Suggest an idea and check the proposed title and body before posting. GitHub may vary which fields it honors. Moderate, lock or remove threads from GitHub Discussions. Check category permissions, app access and IDs if the embed cannot load.

No configuration means no remote comments or reactions. A local template can be copied but is never submitted or counted. Theme changes update the embedded Giscus frame. The offline preview cannot validate GitHub authentication.

## Custom domain later

Verify domain ownership in GitHub settings. Follow https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site for current DNS values. Add the domain under repository Settings → Pages, then configure DNS. For a www subdomain, point its CNAME to USERNAME.github.io without the repository path. Set SITE_URL to your new public URL, for example https://www.example.com/. Rerun the workflow, enable HTTPS once available, and verify canonical links, RSS, sitemap and Giscus origins.

## Reference

- https://docs.astro.build/en/guides/deploy/github/
- https://giscus.app/
- https://docs.github.com/en/discussions


## Chaos in the hero

One black bubble sits in the middle of two families of overlapping paths. Its outline and reflections change together as several waves drift in and out of phase. The bubble stays connected while the motion around it becomes turbulent.

Move the pointer over the artwork or drag a finger to shift the reflections. Clicking or tapping sends a brief pulse through the scene. The button at the lower right pauses and resumes it. Reduced motion starts paused. The effect sleeps offscreen or when the tab is hidden.

The artwork lives in src/components/Liquid.astro. The background is drawn with Canvas 2D. A small WebGL shader draws the main surface, with a simpler Canvas 2D fallback if WebGL is unavailable. The shader controls the outline and lighting. The render function controls the orbit paths and changing intensity.

## Glass finish

Adjust the shared highlights, rims and translucent surfaces in src/styles/glass.css. The navigation uses backdrop blur when supported, with an opaque fallback. The reflection on project images and hero actions runs only on hover-capable devices with motion enabled. The rest of the layout and typography live in src/styles/site.css.
