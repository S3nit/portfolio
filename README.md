# Senithu Sethmin Warnakulasooriya · Portfolio

[Live site](https://senithusethmin.social/) · [Projects](https://senithusethmin.social/projects/) · [Articles](https://senithusethmin.social/blog/) · [About](https://senithusethmin.social/about/) · [Deployments](https://github.com/S3nit/portfolio/actions/workflows/deploy.yml)

This Astro site publishes one project or article per folder. For most updates, edit the entry’s `index.md` and upload its assets in the same folder. A push to `main` starts the GitHub Pages build.

| I want to… | Start here |
| --- | --- |
| Publish a project or article | [Quick start](#quick-start) · [Folder structure](#folder-structure) · [Field reference](#field-reference) |
| Write a section or add an image | [Markdown and equations](#markdown-and-equations) · [Images inside the text](#images-inside-the-text) |
| Add a team, photos or a video | [Project media and repository links](#project-media-and-repository-links) · [Slideshow](#project-image-slideshow) · [Contributors](#project-contributors) |
| Explain how it works | [Workflow diagrams](#project-workflows) · [Development timeline and downloads](#project-timeline-and-downloads) |
| Embed a document or demo | [PDFs](#pdf-documents) · [3D models](#interactive-3d-models) · [Simulations](#simulations) |
| Update the rest of the site | [Profile and settings](#profile-and-settings) · [Discussions](#discussions) |
| Test or publish changes | [Local preview](#local-preview) · [Deployment and maintenance](#deployment-and-maintenance) · [Troubleshooting](#troubleshooting) |

## Quick start

1. Copy the [project template](content/templates/project.md) or [article template](content/templates/article.md). On GitHub, choose **Add file → Create new file** and enter the whole path, such as `content/projects/motor-driver/index.md`.
2. Paste the template. Replace the sample content and leave `draft: true` while preparing the entry. Use lowercase folder names with hyphens. The folder name becomes the URL.
3. Upload the entry’s files with **Add file → Upload files**. For a project, start with `cover.webp` next to `index.md`. Articles need no cover.
4. Uncomment the optional blocks you want and update their paths. Keep one YAML block at the top of the file. Use two spaces per level and quote values containing a colon followed by a space or starting with `#`.
5. Set `draft: false` to include the page in the local build. Preview it, then commit the folder and its assets together. If editing on a branch, merge into `main` to publish.

**Keep private material out of the repository.** Drafts hide pages from the site. Their source and uploaded assets can still be public.

### Minimal project

Save as `content/projects/motor-driver/index.md` with a real `cover.webp` beside it. Replace the example date and text.

```markdown
---
title: Motor driver
summary: A small controller for comparing motor speed under different loads.
date: 2026-12-01
category: Electronics
tags: [PWM, Motors, Control]
status: In progress
featured: true
draft: true
---

## Overview

What problem does the controller solve?

## Hardware

Describe the circuit and your contribution.

## Results

Explain what you measured and what you would change.
```

### Minimal article

Save as `content/articles/reading-a-sensor/index.md`.

```markdown
---
title: Reading a sensor
summary: How I checked a sensor reading against a reference.
date: 2026-12-01
category: Engineering
tags: [Sensors, Calibration]
draft: true
---

## The measurement

Describe the setup and the reference value.

## What changed

Explain the result and its limitations.
```

## Folder structure

Only create the folders you use. Each entry needs one `index.md` or `index.mdx`. Keep related files together so two projects can safely use the same filenames.

```text
content/
  projects/
    motor-driver/
      index.md
      cover.webp
      thumbnail.webp
      images/
        01.webp
        02.webp
        results.png
        contributors/
          member.webp
      documents/
        report.pdf
      videos/
        demo.mp4
      models/
        assembly.glb
      simulations/
        speed/
          index.html
          style.css
          script.js
      downloads/
        frame.step
        results.csv
  articles/
    reading-a-sensor/
      index.md
      images/
        calibration.png
  templates/
    project.md
    article.md
public/
  profile.jpg
  cv.pdf
  credentials/
  achievements/
```

| Source | Published location |
| --- | --- |
| `content/projects/motor-driver/index.md` | `/projects/motor-driver/` |
| `content/articles/reading-a-sensor/index.md` | `/blog/reading-a-sensor/` |
| `public/cv.pdf` | `/cv.pdf` |
| `content/templates/` | Templates only |

Use `./images/results.png` for an entry asset. Front matter can also reference a shared file such as `/documents/guide.pdf` under `public/`. Older paths without a prefix check the entry first, then shared files. Direct HTTPS URLs work for supported media. Custom simulations require local files. Match filename case and avoid `../`.

Keep published folder names stable. A rename changes the URL, and can change the discussion thread. Edit the title to rename what readers see.

### Examples in this repository

- [PLANTY](content/projects/planty/index.md) combines a carousel, contributors, a workflow, a results image, a simulation, a timeline and grouped downloads.
- [Line Following Robot](content/projects/line-robot/index.md) shows a 3D assembly and steering controls.
- [Teaching a Robot to Follow a Line](content/articles/following-a-line/index.md) shows an article with a PDF and a sensor simulation.

## Field reference

Put YAML fields between the opening and closing `---`. The rest of the file is Markdown. The examples below are independent snippets. Merge fields into your existing header and add list entries under one key.

### Syntax at a glance

| Where | Syntax | Effect |
| --- | --- | --- |
| Body | `## Results` | Adds a section and creates a link target such as `#results`. |
| Body | `![Alt text](./images/result.png "Caption")` | Places an expandable image between paragraphs. |
| Body | `::model[robot]` | Places the model with ID `robot`. |
| Body | `::simulation[moisture]` | Places the simulation with ID `moisture`. |
| YAML | `autoCarousel: true` | Builds a slideshow from numbered project photos. |
| YAML | `downloads: {}` | Lists supported files in the project’s `downloads/` folder. |
| YAML | `pdfs: []` or `models: []` | Disables automatic readers or viewers. |
| YAML workflow connections | `a -> b, c` and `c ~> a` | Branches forward and adds feedback. |

### Both projects and articles

| Field | What it does |
| --- | --- |
| `title` | Required page title. The layout supplies the H1. |
| `summary` | Required introduction. Featured project cards and the Projects grid and list show up to **two lines**, with an ellipsis only when needed. The full text stays available to search and on the detail page. |
| `date` | Required publication date in `YYYY-MM-DD` format. Entries sort newest first. A future date does not schedule publication. |
| `category` | Required category string, used by filters and related content. |
| `tags` | Required list, such as `[Arduino, C++, Sensors]`. Use `[]` for none. Reuse spellings to keep filters consistent. |
| `featured` | Defaults to `false`. Home shows up to three featured projects, prioritizing non-samples. The article archive highlights the newest featured article. Home lists the three newest articles. |
| `draft` | Defaults to `false`. Set `true` to exclude the entry from published pages and lists. |
| `sample` | Defaults to `false`. Marks illustrative content, requests no indexing and omits the detail page from the sitemap. Samples remain visible. |
| `discussion` | Optional stable thread key using lowercase letters, numbers and hyphens. Defaults to the folder name. |
| `pdfs`, `models`, `simulations` | Lists of embedded resources. See the examples below. |

### Projects only

| Field | What it does |
| --- | --- |
| `status` | Required display text, such as `In progress` or `Completed team project`. |
| `period` | Optional display range, such as `February–March 2026`. The date still controls sorting. |
| `cover`, `thumbnail`, `coverFit` | Detail image, card illustration and fit mode. A published project must resolve a cover. |
| `repo`, `live`, `contributors` | Repository, live demo and team shown on the full project page. |
| `autoCarousel`, `projectCarousel` | Numbered photos or a manually ordered slideshow. |
| `gallery`, `video` | Captioned images and video after the main content. |
| `workflow` | System diagram with optional branches and feedback. |
| `timeline`, `downloads`, `sidebar` | Milestones, files and their placement. Omit them for a centered page. |

The [content schema](src/content.config.ts) defines every accepted field. The [asset resolver](src/utils/entry-media.ts) selects local files and the [media publisher](content-media.mjs) handles development and production URLs.

## Markdown and equations

Use `##` for sections and `###` for subsections. **On this page** appears with at least three level-two entries. Inline project panels count toward that total. Use a blank line around headings, standalone images, code fences and custom markers.

````markdown
## Hardware

Use **bold**, *emphasis*, `inline code` and [a section link](#results).

- First observation
- Second observation

> Record the units alongside every measurement.

| Sensor | Reading |
| --- | --- |
| Left | 20 |
| Right | 80 |

```cpp
int error = right - left;
```

Inline math uses $V = IR$. Display math goes on its own lines.

$$
P = I^2 R
$$

## Results

Explain what the values mean.
````

Use `.md` for ordinary writing. MDX also accepts components and expressions. Keep literal braces and angle brackets in code spans or fenced blocks when using MDX.

## Asset discovery

| Files beside `index.md` | Behavior |
| --- | --- |
| `cover.webp` or `images/cover.webp` | Used when `cover` is omitted. Next choices are the first numbered photo, first image, then thumbnail. |
| `thumbnail.webp` or `images/thumbnail.webp` | Card art. If absent, cards use the cover. |
| `images/01.webp`, `images/02.webp` | Numbered images in natural order when `autoCarousel: true`. |
| `documents/*.pdf` | Automatic readers unless you specify `pdfs`. Use `pdfs: []` to hide them. |
| `models/robot.glb` | Automatic model with ID `robot`. Use lowercase filenames and `models: []` to hide viewers. |
| `simulations/speed/index.html` | Requires a `simulations` item. The folder alone does not add a demo. |
| `downloads/` | Add `downloads: {}` to list all supported files, or specify `downloads.items`. |

The build publishes supported files even if the page hides their panels. Keep secrets, raw archives and private documents outside the published folders.

## Images inside the text

Put the image in its own paragraph where it belongs, including between paragraphs in a results section. This works in projects and articles.

```markdown
## Results and prediction

The readings fell as the soil dried.

![Soil moisture over time](./images/planty-forecast.png "Measured readings and the projected drying trend.")

The forecast depends on sensor calibration.
```

The bracketed text describes the image for screen readers. The quoted caption is optional. The site gives standalone images an enlarged view. Linked images and inline icons stay in the text. Use WebP, PNG, JPEG, AVIF, GIF or SVG.

## Project media and repository links

```yaml
cover: ./images/prototype.webp
thumbnail: ./thumbnail.webp
coverFit: contain
repo: https://github.com/S3nit/A17-COM_PROJ
live: https://example.com/demo
video: ./videos/demo.mp4
gallery:
  - image: ./images/results.png
    caption: Measurements from the final run
```

Replace example URLs and omit unused keys. `coverFit: cover` fills the frame and may crop edges. `contain` shows the entire image. Local video supports MP4 and WebM. Gallery images appear after the text. Use standalone Markdown images when placement matters.

## Project image slideshow

For a simple slideshow, put numbered files in `images/` and set `autoCarousel: true`. For exact ordering, alt text and captions, use this block instead. A manual carousel takes priority.

```yaml
projectCarousel:
  autoplay: true
  interval: 5000
  slides:
    - image: ./images/01.webp
      alt: Assembled circuit on the test bench
      caption: First prototype
      fit: contain
    - image: ./images/02.webp
      alt: Revised board with the motor connected
      fit: cover
```

Each slide requires `image`. The other slide fields are optional. The default fit is `contain`. The interval accepts 2000–60000 milliseconds and defaults to 5000. Set `autoplay: false` for manual browsing. The first slide appears after the introduction. A separate thumbnail can still represent the project on cards.

## Project contributors

```yaml
contributors:
  - name: Alex Silva
    linkedin: https://www.linkedin.com/in/example-profile/
    avatar: ./images/contributors/alex.webp
  - name: Sam Perera
  - https://www.linkedin.com/in/another-example/
```

Replace these examples with verified names and profile URLs. A person needs a name or a personal LinkedIn URL. Photos are optional. Use a local image or a direct HTTPS image URL with permission to display it. The site uses initials for named contributors without photos and shows the profile handle for URL-only entries. It does not fetch LinkedIn photos. On mobile, extra contributors open in a list after the first three. Omit the key, use `contributors: false` or use `contributors: []` to hide the group.

## Project workflows

Place the following YAML inside the existing front matter (between the two `---` lines) of a project in `content/projects/<slug>/index.md`. The connections are a literal text block, so arrows never affect Markdown, code samples or math in the body.

```yaml
workflow:
  title: Line follower control loop
  steps:
    - id: position
      title: Line position
      detail: Weight each sensor by its line strength.
    - id: quality
      title: Line strength
      detail: Sum the readings to check visibility.
    - id: steer
      title: Steer
      detail: If visible, multiply the offset by the gain.
    - id: recover
      title: Recover
      detail: If lost, search briefly, then stop.
    - id: drive
      title: Drive
      detail: Apply the left and right motor speeds.
  connections: |
    position -> steer
    quality -> steer, recover
    steer -> drive
    recover -> drive
    drive ~> position, quality
  feedback: After the wheels move, measure both position and strength again.
```

- Each step needs a title. Details are optional. Choose unique IDs using lowercase letters, digits, underscores or hyphens, starting with a letter.
- `a -> b, c` sends a forward connection to both destinations. Use separate lines with the same destination to merge branches.
- `d ~> a, b` draws two feedback arrows in purple. Put one source on each line. Use a line starting with `#` for a comment.
- With explicit connections, `feedback` is just a caption. Without connections, steps link in order and adding a feedback caption closes the loop. Simple lists need no IDs.
- Add at least two steps. The build rejects duplicate IDs, duplicate connections and unknown endpoints. Omit the workflow to hide it.
- The graph adjusts to screen size. Zoom, drag, swipe, use arrow keys or select Fit diagram to see the whole graph.

## Project timeline and downloads

Add either block to the YAML at the top of a project's `index.md`. Both are optional. See [PLANTY](content/projects/planty/index.md) for an example using existing files and section links.

```yaml
sidebar:
  position: right
  sticky: true
timeline:
  title: Development timeline
  placement: sidebar
  collapsed: false
  limit: 3
  description: From concept to field testing
  steps:
    - title: Assemble prototype
      date: "March 2026"
      status: completed
      description: Connected the sensors and verified their readings.
      link: "#hardware"
    - title: Field tests
      status: active
downloads:
  title: Project files
  description: Drawings and measurement data
  placement: sidebar
  collapsed: false
  limit: 3
  items:
    - title: Assembly drawing
      file: ./downloads/frame.step
      group: CAD
      version: v1.2
      description: Frame and mounting points
    - title: Test measurements
      file: ./downloads/results.csv
      group: Data
```

- At 1100 px and wider, panels share a sticky right sidebar. Set `sidebar.position` to `left` or `right` and `sidebar.sticky` to `false` to scroll with the page. Narrower layouts use buttons alongside Share and Copy link at the end of the project that open full lists in bottom sheets.
- Each panel defaults to `placement: sidebar`, `collapsed: false` and `limit: 3`. Change the limit to any positive integer. View all reveals the remaining items on desktop. Link a milestone to a section heading, such as `"#hardware"`, to highlight the step while reading.
- To keep a panel in the main column, use `placement: inline` with `position: before` or `position: after` (default). Older blocks with an explicit position and no placement stay inline. Only inline panels appear in the project index.
- Timeline steps follow the order you write. Only the step title is required. Quote dates and anchor links. Use `completed`, `active` or `planned` for status. Links can point to a heading on the page or an HTTPS URL.
- Each download needs a title and file. Optional group names create headings in first-seen order. Add a description, version or panel description as needed. Local sizes and file icons are automatic. HTTPS links open externally and can include a manual `size` such as `12 MB`.
- To list files automatically, use `downloads: {}` and place files under `downloads/` beside `index.md`. An explicit `items` list overrides discovery. You can reuse files in `documents/`, `images/`, `models/` and `videos/` without copying them.
- The downloads folder supports ZIP, 7Z, PDF, CSV, JSON, TXT, XLSX, STL, STEP, STP, OBJ, GLB, DXF, DWG, KiCad PCB and schematic files, PNG, JPEG, WebP, INO, PY, CPP and H. Use simple filenames with letters, digits, underscores, hyphens, spaces and dots. ZIP multi-file projects. Restart the dev server after adding assets.
- All supported files in that folder are published even if omitted from the list. Keep private files outside the content tree.

## PDF documents

Use `documents/` for automatic discovery. To select PDFs, change their order or assign titles, supply the complete list.

```yaml
pdfs:
  - title: Project report
    file: ./documents/report.pdf
  - title: Shared reference
    file: /documents/reference.pdf
```

Each item requires `title` and `file`. A shared reference belongs in `public/documents/`. Direct HTTPS PDF URLs need cross-origin access for the embedded reader. If a preview fails, try **Open PDF**. The reader provides page controls, zoom and an expanded view. Use `pdfs: []` to disable readers while keeping a file available as a download.

## Placing interactive blocks

Add the resource to YAML, then put its marker in a standalone paragraph in the body. Use each marker once, outside code fences, lists and links. Leave blank lines around it.

```markdown
## Mechanical design

::model[robot]

## Try the controller

::simulation[moisture]
```

The two markers above match the YAML examples below. The marker must match the resource ID exactly. Use lowercase letters, digits, hyphens and underscores. IDs must be unique within each resource list. Without a marker, the viewer appears after the text. Models and simulations work in both projects and articles.

## Interactive 3D models

Add a self-contained GLB to `models/` in a project or article. Use lowercase names such as `robot.glb`. The filename without the extension becomes its ID. The viewer waits for a click before fetching the renderer or model. Set `models: []` to hide all models, or specify the list for custom titles, images and annotations.

```yaml
models:
  - id: robot
    title: Line follower
    file: ./models/robot.glb
    poster: ./images/robot.svg
    autoRotate: false
    annotations:
      - name: Sensor array
        position: 0.026m 0.018m 0.083m
        description: These sensors measure the line position.
```

Put `::model[robot]` on a line by itself between blank lines, outside code blocks. Each ID should appear once. Unplaced models appear after the text. Positions are in the model’s own coordinates. Use uncompressed GLB with embedded textures for a self-contained viewer. The animation button appears when the model has a clip. See [the line follower](content/projects/line-robot/index.md).

## Simulations

Projects and articles use the same custom HTML loader. Each demo keeps its settings in its own HTML and its behavior in JavaScript. The Markdown file controls placement, title, height and Miu’s description.

- [Line follower](content/projects/line-robot/simulations/steering) runs a simplified PID controller at 60 steps per second. Adjust the gains and speed, then watch the error graph. Retry keeps the settings. Reset restores defaults.
- [Sensor array](content/articles/following-a-line/simulations/offset) estimates position from three strengths. A total of 5 or less indicates a lost line.

### Custom HTML simulations

Copy the [PLANTY demo](content/projects/planty/simulations/moisture) into the entry folder under `simulations/moisture/`. Keep its `index.html`, scripts, styles and data together. Add this to the frontmatter of the project or article. If you already have a `simulations` list, append the item.

```yaml
simulations:
  - id: moisture
    type: custom
    title: Soil moisture prediction
    source: ./simulations/moisture/index.html
    height: 420
    description: Adjust the drying rate to try a different forecast.
```

Place `::simulation[moisture]` on its own between blank lines. Unplaced demos follow the text. Each folder name and ID can use lowercase letters, digits, hyphens and underscores. Height is optional (180–1400 pixels, default 450). Miu can use the optional description. See [PLANTY](content/projects/planty/index.md).

### Simulation lifecycle

Use relative URLs such as `./style.css` and `./script.js` in a standard HTML document. The site loads the demo when it enters view, preserves its state when expanded and reloads it on Reset. To respond to the site theme or visibility, use the event inside the demo’s own script.

```js
window.addEventListener("portfolio:simulation", ({ detail }) => {
  const { visible, reducedMotion, theme } = detail
  // Pause expensive animation while hidden and honor reduced motion.
  // The loader also updates document.documentElement.dataset.theme.
})
```

Use `:root[data-theme="dark"]` in the demo stylesheet. The loader serves the HTML as JSON and runs it in a scripts-only sandboxed iframe. The iframe cannot read the parent DOM or its storage. Network requests are still possible. Review code before publishing and keep credentials out of client files.

Bundle scripts for the browser. Local assets support JS, MJS, CSS, JSON, CSV, WASM, BIN, GLB, GLTF, PNG, JPEG, WebP, GIF, AVIF and WOFF2. Use simple filenames without spaces. Modules, fetch calls and WebGL textures need CORS for an opaque origin. Test on the deployed host. There is no server-side runtime.

## Profile and settings

| Task | Where to edit |
| --- | --- |
| Name, introduction, skills, roles, navigation and social defaults | [src/data/profile.ts](src/data/profile.ts). Keep roles newest first. Identical organization strings form one promotion timeline. |
| Home copy and achievements | [src/pages/index.astro](src/pages/index.astro). Upload photos under `public/achievements/` and populate `achievements` with `image`, `alt` and `caption`. An empty list shows samples. |
| About biography, education, ORCID and organization mapping | [src/pages/about.astro](src/pages/about.astro) and [organizationLogos.ts](src/data/organizationLogos.ts). Check page-specific fallback links when changing contact details. |
| Profile photo | Replace `public/profile.jpg` or change `profile.portrait`. Paths in this file are relative to `public/`. |
| Downloadable CV | Upload `public/cv.pdf`. The button stays locked until a build finds a PDF header and end marker. Change `profile.cv` to use another filename. |
| Credentials and Credly | [src/data/credentials.ts](src/data/credentials.ts) and [Credentials.astro](src/components/Credentials.astro). Store public logos and images in `public/credentials/`. |
| Page shell, metadata and theme | [Base.astro](src/layouts/Base.astro) and [site.css](src/styles/site.css). Light is the default. Dark mode lasts for the browser session. |
| Cards and full pages | [Entries.astro](src/components/Entries.astro) controls card previews. [Detail.astro](src/layouts/Detail.astro) controls full projects and articles. |
| Miu and seasonal artwork | [Miu.astro](src/components/Miu.astro), [miu-index.mjs](miu-index.mjs) and [seasons.js](src/scripts/seasons.js). Rebuild after changing content. |
| Search and shortcuts | [CommandPalette.astro](src/components/CommandPalette.astro). Open it with Ctrl+K or Command+K. |
| Error and maintenance pages | [404.astro](src/pages/404.astro) and [maintenance.html](maintenance.html). The maintenance page is standalone. |

### Adding a credential

Insert an object in the `credentials` array. Replace all example values, link to a public verification page and mark genuine records with `sample: false`.

```ts
{
  name: "Course name",
  issuer: "Issuing organization",
  issued: "March 2026",
  logo: "credentials/issuer.svg",
  image: "credentials/course.webp",
  url: "https://example.com/verify/record",
  sample: false,
  skills: [{ label: "Electronics", href: "#skill-electronics" }],
},
```

### Previewing seasons

Open the home page with `/?season=christmas`, `/?season=new-year`, `/?season=vesak` or `/?season=off`. Remove the query to restore automatic selection. Check the Vesak date table in `Miu.astro` when updating the calendar.

## Discussions

Project discussions use Giscus and GitHub Discussions. The `giscus` settings in [profile.ts](src/data/profile.ts) select the repository and whether articles have comments. Set `articles: true` to enable them for articles.

1. For a new repository, enable Discussions and give the Giscus app access. Match the General, Ideas and Bugs categories to [the topic settings](src/utils/discussions.ts).
2. Keep `discussion: motor-driver` stable after publishing. If omitted, the folder name is used. The site combines the collection, key and topic to identify separate threads.
3. Rebuild after repository or category changes. Check all three tabs. If Bugs is absent it falls back to General with its own thread. Visitors sign in through GitHub to comment.

## Local preview

Use Node.js 24, matching the deployment workflow. Run these commands from the repository root.

```sh
npm ci
npm run dev
```

Open the URL printed by Astro, usually [localhost:4321](http://localhost:4321/). Restart the development server after adding, moving or renaming assets. Before publishing, run the checks in order.

```sh
npm run check
npm run build
npm run preview
```

The build writes `dist/`. Edit the source folders and commit those changes. Generated files are replaced on the next build.

## Deployment and maintenance

[Deploy portfolio](.github/workflows/deploy.yml) runs on pushes to `main` and manual dispatch. GitHub Pages serves the generated static site. A normal build uses the repository’s `SITE_URL` variable when set, otherwise [astro.config.mjs](astro.config.mjs) chooses the site URL. This repository defaults to [senithusethmin.social](https://senithusethmin.social/).

1. Check the [Actions run](https://github.com/S3nit/portfolio/actions/workflows/deploy.yml) for both build and deploy completion.
2. Open the public page. Test image links, downloads, mobile controls and the dark theme. Check the [sitemap](https://senithusethmin.social/sitemap.xml) and [article RSS feed](https://senithusethmin.social/rss.xml) when needed.
3. To preview maintenance without replacing the site, open [maintenance.html](https://senithusethmin.social/maintenance.html).
4. To switch the live site into maintenance, set the repository Actions variable `MAINTENANCE_MODE` to `on` and run the workflow. To restore the portfolio, remove the variable or set it to `off` and run the workflow again. Changing the variable alone does not deploy.

## Troubleshooting

| Symptom | What to check |
| --- | --- |
| Entry missing | Check the folder depth, `index.md` or `index.mdx` name, `draft` flag and most recent deployment. |
| Card cuts off the description | Two lines are intentional. Put the key result first. The full introduction is on the project page. |
| Build reports a missing asset | Check capitalization, the `./` prefix, supported extensions and the folder containing the file. Confirm that you committed the asset. |
| Image shows in a card but the carousel is empty | Use numbered files with `autoCarousel: true` or define `projectCarousel.slides`. |
| A marker appears as plain text | Match the YAML ID, use a separate paragraph, remove formatting and enable JavaScript. |
| A file still appears after removing its YAML | Automatic discovery resumes when the key is absent. Use `pdfs: []` or `models: []`. |
| No sidebar | Add timeline steps or downloadable files. Below 1100 px, check the bottom action bar. Inline panels stay in the reading column. |
| CV button locked | Confirm the PDF is complete, public, correctly named and included in the latest build. |
| Workflow fails to build | Check unique step IDs, arrow spelling, duplicate edges and matching endpoints. |
| Wrong domain or broken absolute URLs | Check `SITE_URL` and the Pages custom domain, then rerun the workflow. |
