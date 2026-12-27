# Senithu Sethmin • Portfolio

## Editing projects and articles

1. Copy the [project template](content/templates/project.md) or [article template](content/templates/article.md). Create `content/projects/<slug>/index.md` or `content/articles/<slug>/index.md`. For MDX use `index.mdx` instead.
2. Choose a lowercase, hyphenated folder name. It becomes the permanent URL under `/projects/` or `/blog/`. Keep existing slugs and discussion keys unchanged.
3. Replace the example fields and date. Add files beside the entry as described below. [PLANTY](content/projects/planty) is a working example.
4. Set `draft: false` to publish. Run `npm run check` and `npm run build` with Node 24 after `npm ci`, or commit on GitHub and check Actions. Drafts are hidden from listings, but the repository and uploaded media are public.
5. Restart the local server after adding or renaming media. Run `node check-media.mjs` to test discovery.

### Asset discovery

Paths beginning with `./` are relative to the entry. Two entries can both use `images/01.webp`. A leading slash in front matter refers to a shared file in `public/`, for example `/documents/line-follower.pdf`. Older unprefixed paths check the entry first and then public files. Direct HTTPS links work in media fields.

| Add to the entry | What appears |
| --- | --- |
| `cover.webp` or `images/cover.webp` | Project cover. If omitted, the first numbered photo, first image or thumbnail is used. |
| `thumbnail.webp` | Project card illustration. Without one, the cover is used. |
| `images/01.webp`, `images/02.webp` | Set `autoCarousel: true` to show numbered images in natural order. A manual `projectCarousel` takes priority. |
| `documents/*.pdf` | Each PDF gets a reader. Set `pdfs` for custom titles and order, or `pdfs: []` to hide them. |

Images may also use PNG, JPEG, AVIF, GIF or SVG. For local videos, use `video: ./videos/demo.mp4` or WebM. Explicit paths override automatic selection.

## Images inside the text

In a project or article, upload an image to the entry's `images/` folder. In `index.md` or `index.mdx`, put the image on its own line with a blank line before and after it.

```md
![Soil moisture forecast](./images/planty-forecast.png "Measured soil moisture and the predicted drying trend.")
```

Use `./images/` for files beside the entry. The brackets describe the image for screen readers. The quoted caption is optional. Readers can select the image to enlarge it. Repeat anywhere in the text, independently of the slideshow.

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

Add files under `documents/` beside the entry or `public/documents/` for shared PDFs. In any project or article Markdown front matter, add one list item per PDF.

```yaml
pdfs:
  - title: Line follower field notes
    file: /documents/line-follower.pdf
```

Use local paths starting with `./documents/`, shared files starting with `/documents/` or direct HTTPS URLs. External servers must allow cross-origin reads for inline viewing. Open PDF remains available when previews fail. The reader loads near the viewport and supports page changes, zoom and expanded view. Omit `pdfs` to hide it.

## Project media and repository links

Place images under `images/` beside the entry; set `cover` to the relative file path. Add `coverFit: contain` for photographs that should not be cropped. Optionally set `thumbnail` to a separate image for project cards while retaining the original `cover` on the detail page. Add a `repo` HTTPS URL to any project to show a repository link on its detail page. Optional gallery figures appear beneath the project content.

```yaml
cover: images/planty.webp
coverFit: contain
repo: https://github.com/S3nit/A17-COM_PROJ
gallery:
  - image: images/planty-temperature-humidity.png
    caption: Temperature and relative humidity trends
```

Leave `repo` out when no source repository is available.

## Project image slideshow

To replace the single image after a project's summary with a swipeable slideshow, add this unique `projectCarousel` YAML block to the existing front matter in any project `.md` file. The order of `slides` determines the order shown, starting with the first image.

```yaml
projectCarousel:
  interval: 5000
  autoplay: true
  slides:
    - image: images/planty.webp
      alt: PLANTY prototype
      caption: Original prototype
      fit: contain
    - image: images/planty-temperature-humidity.png
      caption: Temperature and humidity results
      fit: contain
```

- Upload local image files into `images/` beside the entry. Reference paths like `images/my-project/photo.webp`. Direct HTTPS image URLs are also supported; use the image file URL, not a webpage or private sharing URL. The remote host must allow embedding.
- Each slide needs an `image`. `alt` describes the image to screen readers; `caption` is optional visible text. `fit: contain` (default) keeps the whole image visible; `fit: cover` fills the frame and may crop the edges.
- `interval` is in milliseconds (2000–60000, default 5000). Set `autoplay: false` to start paused. The gallery loops forward and backward, with touch swipes, mouse dragging, arrows, dots and keyboard navigation. Autoplay pauses on hover, keyboard focus, off-screen and hidden tabs, and starts paused for reduced-motion visitors.
- One slide shows a single image without slideshow controls. Omit the entire block to keep the existing `cover` behavior. `thumbnail`, `cover` and the below-content `gallery` remain separate features.

## Project contributors

Add the optional `contributors` list to a project's existing front matter. Its presence enables contributor circles next to the repository button. Link-only entries are accepted using this shorthand:

```yaml
contributors:
  - https://www.linkedin.com/in/contributor-one/
  - https://www.linkedin.com/in/contributor-two/
```

For an exact name on hover and a real photo, use the expanded form (replace the example names and paths with actual contributor-provided information):

```yaml
contributors:
  - linkedin: https://www.linkedin.com/in/contributor-one/
    name: Contributor One
    avatar: images/contributors/contributor-one.webp
  - linkedin: https://www.linkedin.com/in/contributor-two/
    name: Contributor Two
    avatar: https://example.com/contributor-two.jpg
```

You can mix both forms. Put local photos under `public/images/contributors/`, or use a direct public HTTPS image URL with permission to display it. LinkedIn's member profile API is restricted; the website does not scrape private profiles or assume a profile URL exposes a name or photo. A link-only entry shows a neutral LinkedIn circle and the profile handle on hover; a named entry without a usable photo uses initials. Entries with a LinkedIn URL are clickable; a name-only entry (for example `- name: Contributor Three`) shows initials and a name tooltip without linking. All circles are accessible by keyboard. Set `contributors: false`, use an empty list, or omit the field to hide the feature.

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

- Use a standard HTML document with a head and relative URLs like `./script.js`. Make the layout responsive. Reset reloads the demo. Expand keeps its state.
- Bundle browser-ready scripts locally. The publisher includes JS, MJS, CSS, JSON, CSV, WASM, BIN, GLB, GLTF, PNG, JPEG, WebP, GIF, AVIF and WOFF2 assets. Use simple filenames without spaces. Restart the dev server after adding files.
- The iframe loads on first view. Use CSS `:root[data-theme="dark"]` and listen for `window.addEventListener("portfolio:simulation", ({ detail }) => { /* theme, visible, reducedMotion */ })` to adapt animations. Pause expensive rendering when `detail.visible` is false.
- Publish only reviewed code and public assets. The build serves HTML as JSON for an isolated scripts-only iframe. It has no direct access to the parent DOM or its storage. Network requests are still possible. Modules, fetch and WebGL textures need CORS for the sandbox's opaque origin. Test asset loading on the deployed host. No server-side runtime is provided.
