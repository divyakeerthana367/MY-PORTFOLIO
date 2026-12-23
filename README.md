# Divya Keerthana — Portfolio

A single-page personal portfolio made with HTML, CSS, and vanilla JavaScript. It uses no frameworks, build tools, external libraries, or backend services.

The Library Lounge design includes a short book-opening intro on each page load, floating ambient details, a reading-progress bookmark, a pointer-following reading-nook glow on desktop, and the existing project and lamp interactions. The intro is skippable and is skipped when reduced motion is enabled.

## Project structure

```text
.
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    └── images/
```

The images folder contains the original SVG library scene used in the hero. The remaining illustrations use CSS; no external images or fonts are required.

## Run locally

Open `index.html` in a modern browser. For local preview, you can also use VS Code's Live Server extension if you already have it installed; no build or installation step is required.

## Publish with GitHub Pages

1. Push this project to a GitHub repository.
2. Open the repository's **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. GitHub Pages branch publishing supports the repository root or `/docs`. These project files are already at the workspace root, so choose `/(root)` if you push this folder's contents to your repository root. If you prefer `/docs`, copy the project files and `assets` folder there and choose `/docs`.
5. Save and wait for GitHub Pages to publish the site.

All page resources use relative paths, so the site is compatible with GitHub Pages.
