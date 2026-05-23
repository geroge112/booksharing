# CV Website Integration Notes

The current CV website project was found at:

```txt
C:\Users\Гера\OneDrive\Документы\GitHub\CV_website
```

The path `CV_website-main (3)` was not present on disk during preparation.

## Current CV Website Format

Projects are stored in:

```txt
src/data/projects.js
```

Each project object currently uses fields like:

```txt
slug
title
eyebrow
type
layout
theme
year
shortDescription
description
repoUrl/liveUrl/localPath
techStack
metrics
accent
themeStyle
preview
blocks
workflow optional
```

Cards and project pages are rendered through:

```txt
src/components/ProjectCard.jsx
src/components/ProjectShowcase.jsx
src/components/ProjectPreview.jsx
src/layouts/ProjectLayout.jsx
src/pages/ProjectPage.jsx
```

Animation style is lightweight for normal project cards:

```txt
src/animations/pageTransitions.js
```

## Files To Change In CV Website

To add BookSharing manually:

1. Open `src/data/projects.js`.
2. Add the object from `portfolio-block/booksharing-project-data.js` into the exported `projects` array.
3. Replace the placeholder GitHub URL:

```txt
https://github.com/your-username/booksharing
```

with the real repository URL after publishing.

No route changes are needed because the CV website already uses:

```txt
/project/:slug
```

## Preview Compatibility

The BookSharing project data uses:

```js
preview: {
  kind: "wave",
  label: "CLI -> REST API -> Services -> Repositories -> MySQL",
}
```

This is intentional. The current CV website `diagram` preview is hardcoded for the FVE project labels, so using `wave` avoids showing incorrect architecture text.

The real architecture visual is prepared separately in:

```txt
portfolio-block/booksharing-preview.html
portfolio-block/booksharing-description.md
```

## Optional Future Improvement

Later, `ProjectPreview.jsx` can be extended to support data-driven diagram nodes:

```js
preview: {
  kind: "diagram",
  nodes: ["Client / CLI", "REST API", "Services", "Repository", "MySQL"]
}
```

That is optional and should be done as a separate small CV website change, not inside this repository cleanup.
