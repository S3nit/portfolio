# Senithu Sethmin • Portfolio

## Editing projects and articles

- [Projects](content/projects) use `content/projects/<slug>/index.md`.
- [Articles](content/articles) use `content/articles/<slug>/index.md`. For MDX, use `index.mdx` instead.
- Use one entry per folder. The folder name is the permanent URL slug. Keep it lowercase and hyphenated. Keep existing slugs and `discussion` keys unchanged to preserve links and threads.
- Add an `images/` or `documents/` directory beside the entry for its own files. [PLANTY](content/projects/planty) shows both. The published URLs still begin with `images/` or `documents/`, so give files unique names, for example `planty-report.pdf`. Duplicate paths stop the build.
- Shared files stay in `public/`. For example, the line robot project and its companion article both use `public/documents/line-follower.pdf`. All media is public, including media in draft folders.
- Restart the local dev server after adding or renaming media. Committing to main triggers a fresh Pages build.

## Images inside the text

In a project or article, upload an image to the entry's `images/` folder. In `index.md` or `index.mdx`, put the image on its own line with a blank line before and after it.

```md
![Soil moisture forecast](/images/planty-forecast.png "Measured soil moisture and the predicted drying trend.")
```

Use a unique filename and keep the leading slash in `/images/`. The brackets describe the image for screen readers. The quoted caption is optional. Readers can select the image to enlarge it. Repeat anywhere in the text, independently of the slideshow.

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

## PDF documents

Add files under `documents/` beside the entry or `public/documents/` for shared PDFs. In any project or article Markdown front matter, add one list item per PDF.

```yaml
pdfs:
  - title: Line follower field notes
    file: documents/line-follower.pdf
```

Use paths starting with `documents/` or direct HTTPS URLs. External servers must allow cross-origin reads for inline viewing. Open PDF remains available when previews fail. The reader loads near the viewport and supports page changes, zoom and expanded view. Omit `pdfs` to hide it.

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
